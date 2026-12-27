"""Validate the static export before CI passes or a release is activated."""

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
from hashlib import sha256
from struct import unpack
import json
import re
import sys
import xml.etree.ElementTree as ET


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.alternates = {}
        self.language = None
        self.canonical = None
        self.resources = []
        self.icons = []
        self.robots = []
        self.meta = {}
        self.ids = set()
        self.brief_buttons = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        if tag == 'button' and attrs.get('aria-controls') == 'brief':
            self.brief_buttons.append(attrs)
        if tag == 'link' and attrs.get('hreflang'):
            self.alternates[attrs['hreflang']] = attrs.get('href')
        if tag == 'html':
            self.language = attrs.get('lang')
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical = attrs.get('href')
        if tag == 'link' and attrs.get('rel') == 'icon':
            self.icons.append(attrs.get('href'))
        if tag == 'meta' and attrs.get('name', '').lower() == 'robots':
            self.robots.extend(value.strip().lower() for value in attrs.get('content', '').split(','))
        if tag == 'meta':
            key = attrs.get('property') or attrs.get('name')
            self.meta.setdefault(key, []).append(attrs.get('content', ''))
        for name in ('src', 'href', 'poster'):
            if name in attrs:
                self.resources.append(attrs[name])


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def check_preview(base, page, language, suffix, url):
    images = page.meta.get('og:image', [])
    require(len(images) == 1 and images == page.meta.get('twitter:image'), f'Wrong social images: {url}')
    require(page.meta.get('og:image:width') == ['1200'] and page.meta.get('og:image:height') == ['630'],
            f'Wrong preview metadata: {url}')
    require(any(page.meta.get('og:image:alt', [])), f'Missing preview alt: {url}')
    route = suffix.rstrip('/').replace('/', '-') or 'home'
    name = 'article-' + suffix.split('/')[1] if suffix.startswith('blog/') and suffix != 'blog/' else f'{language}-{route}'
    match = re.fullmatch(r'https://rootforce\.dev/og/' + re.escape(name) + r'-([0-9a-f]{12})\.png', images[0])
    require(match, f'Wrong localized preview: {url}: {images}')
    data = (base / 'og' / f'{name}-{match[1]}.png').read_bytes()
    require(sha256(data).hexdigest()[:12] == match[1], f'Stale preview hash: {url}')
    require(data.startswith(b'\x89PNG\r\n\x1a\n') and unpack('>II', data[16:24]) == (1200, 630),
            f'Invalid preview image: {url}')


def validate(directory):
    base = Path(directory).resolve()
    require(base.is_dir(), f'Missing export: {base}')
    for path in base.rglob('*'):
        require(not path.is_symlink(), f'Symlink in export: {path}')
        require(path.is_file() or path.is_dir(), f'Non-regular export entry: {path}')

    expected = set()
    posts = sorted(p.parent.name for p in (base / 'blog').glob('*/index.html'))
    require(len(posts) >= 12, 'Missing blog articles')
    services = ('redesign', 'design', 'development', 'ai-code-repair', 'ai-automation', 'consulting')
    for language, prefix in [('en', ''), ('de', 'de/'), ('ru', 'ru/')]:
        for suffix in ('', 'blog/', *(f'blog/{slug}/' for slug in posts), 'impressum/', 'datenschutz/', 'work/', 'work/albina-beauty-concept/', *(f'services/{s}/' for s in services)):
            path = base / prefix / suffix / 'index.html'
            html = path.read_text()
            page = Page()
            page.feed(html)
            url = f'https://rootforce.dev/{prefix}{suffix}'
            require(page.language == language, f'Wrong lang: {path}')
            require(page.canonical == url, f'Wrong canonical: {path}: {page.canonical}')
            check_preview(base, page, language, suffix, url)
            require('rootforce' in html.lower(), f'Invalid page: {path}')
            require(not {'noindex', 'none'}.intersection(page.robots), f'Page blocked from indexing: {path}')
            require(page.icons == ['/favicon.ico', '/icon.svg'], f'Unexpected favicon URLs: {path}: {page.icons}')
            if suffix.startswith('services/'):
                require(any(button.get('id') == 'service-discuss' for button in page.brief_buttons), f'Missing direct enquiry button: {path}')
                require(any('nav-cta' in button.get('class', '').split() for button in page.brief_buttons),
                        f'Missing header enquiry button: {path}')
            if suffix == 'services/ai-code-repair/':
                for article in ('ai-website-fix', 'vibe-coding-repair-cost'):
                    require(f'/{prefix}blog/{article}/' in page.resources, f'Missing repair guide {article}: {path}')
            if suffix == 'services/development/':
                require('backend-agencies' in page.ids, f'Missing agency section: {path}')
            if suffix == 'blog/backend-outsourcing-agencies/':
                require(f'/{prefix}services/development/#backend-agencies' in page.resources,
                        f'Missing agency pilot link: {path}')
            if suffix.startswith('blog/'):
                for lang, directory in [('en', ''), ('de', 'de/'), ('ru', 'ru/'), ('x-default', '')]:
                    require(page.alternates.get(lang) == f'https://rootforce.dev/{directory}{suffix}', f'Wrong alternate {lang}: {path}')
                schema = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
                require(schema, f'Missing blog schema: {path}')
                graph = json.loads(schema.group(1))['@graph']
                kind = 'Blog' if suffix == 'blog/' else 'BlogPosting'
                require(any(node['@type'] == kind and node['url'] == url and node['inLanguage'] == language for node in graph), f'Wrong blog data: {path}')
            expected.add(url)

    references = 0
    for path in base.rglob('*.html'):
        page = Page()
        page.feed(path.read_text())
        for resource in page.resources:
            parts = urlsplit(resource)
            if parts.scheme or parts.netloc or not parts.path:
                continue
            target = (base / unquote(parts.path).lstrip('/') if parts.path.startswith('/')
                      else path.parent / unquote(parts.path)).resolve()
            require(target.is_relative_to(base), f'Escaping reference: {resource}')
            require(target.is_file() or (target / 'index.html').is_file(),
                    f'Missing reference in {path}: {resource}')
            references += 1

    for path in base.rglob('*.css'):
        for groups in re.findall(r'''url\(\s*(?:"([^"]*)"|'([^']*)'|([^\)\s]*))\s*\)''', path.read_text()):
            resource = next((value for value in groups if value), '')
            parts = urlsplit(resource)
            if parts.scheme or parts.netloc or not parts.path:
                continue
            target = (base / unquote(parts.path).lstrip('/') if parts.path.startswith('/')
                      else path.parent / unquote(parts.path)).resolve()
            require(target.is_relative_to(base) and target.is_file(), f'Missing CSS asset: {resource}')

    sitemap = ET.parse(base / 'sitemap.xml')
    urls = {node.text for node in sitemap.findall('.//{*}loc')}
    require(expected == urls, f'Unexpected sitemap URLs: missing={expected - urls}, extra={urls - expected}')
    for name in ('404.html', 'robots.txt', 'llms.txt', 'favicon.ico', 'icon.svg'):
        require((base / name).is_file(), f'Missing {name}')
    error_page = Page()
    error_page.feed((base / '404.html').read_text())
    require('noindex' in error_page.robots, '404 page must stay excluded from indexing')
    print(f'PASS: {len(expected)} indexable localized pages with social previews, {references} references, CSS assets, stable favicons, sitemap and noindex 404')
    return sorted(urlsplit(url).path for url in expected)


if __name__ == '__main__':
    validate(sys.argv[1] if len(sys.argv) > 1 else 'out')
