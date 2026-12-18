import ArrowUpRight from '@/components/ArrowUpRight';
import './globals.css';
import './type.css';
import Brand from '@/components/Brand';

export default function NotFound() {
  return <html lang="en"><body className="missing-page">
    <Brand href="/" label="rootforce.dev — home" />
    <main><p className="mono">HTTP / 404</p><h1>Page not found</h1>
      <nav aria-label="Home"><a href="/">Home <ArrowUpRight /></a><a href="/de/">Startseite <ArrowUpRight /></a><a href="/ru/">Главная <ArrowUpRight /></a></nav>
    </main>
  </body></html>;
}
