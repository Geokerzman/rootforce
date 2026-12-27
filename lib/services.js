import { serviceSeo, socialMetadata, localizedAlternates } from '@/lib/seo';
import { localePath } from '@/lib/i18n';

export const serviceSlugs = ['redesign', 'design', 'development', 'ai-code-repair', 'ai-automation', 'consulting'];
export const serviceGlyphs = { redesign: 'redesign', design: 'design', development: '</>', 'ai-code-repair': 'repair', 'ai-automation': 'automation', consulting: 'consulting' };

export function servicePath(locale, slug) {
  return `${localePath(locale)}services/${slug}/`;
}

export const serviceUi = {
  en: {
    back: 'All services', section: 'ROOTFORCE / SERVICES', discuss: 'Discuss your project', explore: 'See what’s included',
    scope: 'WHAT WE DO', scopeTitle: 'The right work. In the right places.', outcome: 'WHAT YOU TAKE AWAY',
    process: 'HOW WE GET THERE', processTitle: 'A clear path forward.', faq: 'A FEW USEFUL ANSWERS', faqTitle: 'Before we begin.',
    related: 'OTHER WAYS WE CAN HELP', relatedTitle: 'Good work connects.',
    contactTitle: 'Let’s find your next step.', contactText: 'Tell us where you are and what you want to change. We’ll work out the scope together.',
    principles: ['A scope we agree together', 'You stay part of the process', 'A clear handover'], briefTitle: 'Your next chapter starts here.',
  },
  de: {
    back: 'Alle Leistungen', section: 'ROOTFORCE / LEISTUNGEN', discuss: 'Projekt besprechen', explore: 'Leistungsumfang ansehen',
    scope: 'WAS WIR TUN', scopeTitle: 'Die richtige Arbeit. An den richtigen Stellen.', outcome: 'DAS NIMMST DU MIT',
    process: 'UNSER GEMEINSAMER WEG', processTitle: 'Ein klarer Weg nach vorn.', faq: 'GUT ZU WISSEN', faqTitle: 'Bevor wir anfangen.',
    related: 'WEITERE LEISTUNGEN', relatedTitle: 'Gute Arbeit verbindet.',
    contactTitle: 'Finden wir deinen nächsten Schritt.', contactText: 'Erzähl uns, wo du stehst und was du verändern möchtest. Den Umfang klären wir gemeinsam.',
    principles: ['Gemeinsam vereinbarter Umfang', 'Du bleibst im Prozess dabei', 'Eine verständliche Übergabe'], briefTitle: 'Hier beginnt dein nächstes Kapitel.',
  },
  ru: {
    back: 'Все услуги', section: 'ROOTFORCE / УСЛУГИ', discuss: 'Обсудить проект', explore: 'Что входит в работу',
    scope: 'ЧТО МЫ ДЕЛАЕМ', scopeTitle: 'Работаем над тем, что действительно нужно.', outcome: 'ЧТО ВЫ ПОЛУЧИТЕ',
    process: 'КАК ПРИДЁМ К РЕЗУЛЬТАТУ', processTitle: 'Понятный путь вперёд.', faq: 'ПОЛЕЗНО ЗНАТЬ', faqTitle: 'Прежде чем начать.',
    related: 'ЧЕМ ЕЩЁ МОЖЕМ ПОМОЧЬ', relatedTitle: 'Хорошая работа объединяет.',
    contactTitle: 'Найдём ваш следующий шаг.', contactText: 'Расскажите, на каком этапе проект и что хочется изменить. Вместе определим объём работы.',
    principles: ['Согласованный объём работы', 'Вы участвуете в процессе', 'Понятная передача результата'], briefTitle: 'Здесь начинается новая глава.',
  },
};

export const servicePages = {
  en: {
    redesign: {
      name: 'Website & product redesign', tag: 'AUDIT / UX / REDESIGN', title: ['A fresh start.', 'With strong roots.'],
      intro: 'Your website or digital product has grown. Its design should keep up. We rethink the structure, user journeys and interface around what your business needs today.',
      problemTitle: 'Keep what works. Rethink what gets in the way.',
      problem: 'A confusing navigation, inconsistent screens or an outdated visual direction can make a good product harder to use. We start by understanding the friction, then redesign the parts that need attention.',
      scope: [
        ['Experience audit', 'We review the current interface, key journeys and available feedback to identify what needs to change.'],
        ['Structure & interaction', 'We simplify navigation, organise content and prototype the important paths before polishing individual screens.'],
        ['A coherent visual system', 'We redesign the agreed screens and define reusable components, responsive states and implementation notes.'],
      ],
      outcomes: ['Prioritised findings and an agreed redesign scope', 'Designs for the agreed screens and responsive layouts', 'Reusable components and a handover for development'],
      steps: [['Understand the starting point', 'You share the current product, business goals and known problems. We review the experience together.'], ['Explore a better direction', 'We agree on structure and visual direction, then refine the key screens with your feedback.'], ['Prepare the next version', 'We complete the agreed designs and organise the files for implementation. Development can be scoped separately.']],
      faqs: [['Do we have to change everything?', 'No. A redesign can focus on a landing page, a key product flow or a wider interface. We define the useful changes before starting.'], ['Can you also build the redesign?', 'Yes. We can scope implementation alongside the design or hand the files to your development team.']],
    },
    design: {
      name: 'Website & product design from scratch', tag: 'ART DIRECTION / UX / UI', title: ['Your first idea.', 'Its own visual language.'],
      intro: 'A new website or digital product needs more than a collection of screens. We give your idea a clear structure, a distinctive direction and an interface people can understand.',
      problemTitle: 'Make the idea clear before you build it.',
      problem: 'When a product is still taking shape, design helps turn assumptions into something you can discuss and test. We connect your audience, content and goals in one considered experience.',
      scope: [
        ['Direction & references', 'We explore your audience, positioning and visual references to agree on a direction that fits the project.'],
        ['User journeys & wireframes', 'We map the key tasks, define page structure and work through the experience before adding visual detail.'],
        ['Interface & design system', 'We create the agreed screens, responsive layouts and reusable components so the design can grow consistently.'],
      ],
      outcomes: ['A shared visual direction for your website or product', 'Wireframes and designs for the agreed journeys', 'An organised design file ready for development'],
      steps: [['Define the idea', 'We discuss the audience, the purpose of the product and what the first version needs to do.'], ['Give it a direction', 'We move from references and wireframes to a visual concept, with feedback at the important decisions.'], ['Bring the screens together', 'We finish the agreed interface and document the components and states your developers need.']],
      faqs: [['Can we start with only an idea?', 'Yes. A brief, a conversation and a few references are enough to begin defining the direction and scope.'], ['Does this include development or a full brand identity?', 'This service focuses on website and product interface design. Development and broader brand work are discussed and scoped separately.']],
    },
    development: {
      name: 'App & web product development', tag: 'FRONTEND / BACKEND / INTEGRATIONS', title: ['Beyond the prototype.', 'Built to work.'],
      intro: 'We develop applications and web products that connect the interface, business logic and the services behind them. From an early MVP to the next stage of an existing product.',
      problemTitle: 'The useful part starts when everything works together.',
      problem: 'A promising interface is only one piece of a product. User accounts, data, integrations and everyday edge cases need the same attention. We define a realistic first release and build towards it.',
      scope: [
        ['Product & technical scope', 'We turn the requirements into a practical feature list, choose an approach and agree on the boundaries of the release.'],
        ['Interface, logic & integrations', 'We build the agreed frontend and backend, connect external services and handle the states users encounter along the way.'],
        ['Verification & launch preparation', 'We check the core journeys, review responsive behaviour and prepare deployment and handover for the agreed environment.'],
      ],
      outcomes: ['Working functionality within an agreed release scope', 'Source code and relevant setup documentation', 'An agreed deployment and handover plan'],
      steps: [['Make the release concrete', 'We agree on the users, core tasks, requirements and what can wait until a later version.'], ['Build in reviewable stages', 'We implement the product in manageable steps, so you can review progress and make informed decisions.'], ['Check & hand over', 'We verify the agreed flows, prepare the release and explain how to run and maintain the delivered work.']],
      faqs: [['Can you build an MVP for a startup?', 'Yes. We help identify the smallest useful release and scope it around the main problem your product needs to solve.'], ['Can you work with our existing product?', 'Yes, after reviewing the codebase and infrastructure. We first establish which changes are practical and what dependencies need attention.']],
    },
    'ai-code-repair': {
      name: 'AI website repair & code cleanup', tag: 'VIBE CODING / DEBUGGING / REFACTORING', headline: 'Fix Broken AI-Generated Websites & Applications',
      intro: 'Tell us about one broken step on your site or app. A public link helps if you have one. We agree on a price for focused diagnostics or a fixed quote for a clearly defined fix before work starts.',
      problemTitle: 'What we fix',
      problem: 'We agree on what should happen, reproduce the failure and test the same steps after the fix. Here are three examples.',
      scope: [
        ['The form says “sent” but no lead arrives', 'We trace a test enquiry from the submit button to the inbox or CRM. We fix the handoff and check that one submission creates exactly one record.'],
        ['An AI edit broke a working feature', 'We keep a copy of the last working version, compare the changes and repair the agreed flow. You can repeat the same test on the patched version.'],
        ['A customer paid but still has no access', 'We follow a sandbox payment through to the account. We check that a confirmed payment unlocks access once and a failed payment leaves it locked.'],
      ],
      outcomes: ['A short explanation of the cause', 'The agreed code changes for a repair', 'Test steps and results you can reproduce', 'Remaining risks and options for follow-up work'],
      steps: [
        ['Describe one failure', 'Tell us what you did, what you expected and what actually happened. Leave passwords and personal data out of your message.'],
        ['Agree on the scope', 'We set the scope, cost and timing together. If the cause is unclear, the first paid step is a diagnostic review with an agreed spending limit.'],
        ['Check the result', 'Once you approve the repair, we make the change, demonstrate the test and document anything still open.'],
      ],
      faqs: [
        ['How much will the repair cost?', 'The estimate depends on how easy the issue is to reproduce, which systems are involved and how we can test it. We quote a defined fix or agree on a limit for paid diagnostics first.'],
        ['Can I start without sharing passwords?', 'Yes. Start with a description and an optional public URL. If we need code or a test account later, we agree on limited access separately.'],
        ['What does the first paid step include?', 'For diagnostics, we reproduce one failure, trace its cause as far as the agreed limit allows and report findings, uncertainties and repair options. A fix is included only if the quote covers it.'],
        ['What if the site needs a rebuild?', 'We explain why a local fix would be unreliable, what can be reused and what a rebuild involves. You decide whether to approve a separate scope and budget.'],
        ['Does the AI tool matter?', 'The key question is whether we can run, inspect and test the project. Mention the tool and any export or hosting limits in your request.'],
      ],
    },
    'ai-automation': {
      name: 'AI integration & automation', tag: 'ASSISTANTS / DATA / WORKFLOWS', headline: 'AI assistants and automation for everyday work',
      intro: 'We connect AI to the tools your team already uses. Start with one task, such as drafting replies from your knowledge base or turning customer feedback into a weekly report.',
      problemTitle: 'What takes up your team’s time?',
      problem: 'Choose a recurring task and show us a good result. We define what the assistant can do on its own and when it should ask a person to decide.',
      scope: [
        ['AI assistant setup', 'We configure an assistant to answer common questions using approved documents, cite its sources and flag missing information.'],
        ['AI data analysis', 'We group support requests by topic, highlight recurring issues and link the summary back to the original records for review.'],
        ['Workflow automation', 'We connect forms, email and CRM tools. A new enquiry can be classified, assigned to a colleague and turned into a draft reply for approval.'],
      ],
      outcomes: ['A working integration for the agreed task', 'Test cases and examples of where human review is needed', 'Setup instructions and an overview of ongoing usage costs'],
      steps: [
        ['Pick one task', 'Describe your current process, the tools involved and how you measure a good result. Use anonymised examples.'],
        ['Test a pilot', 'We agree on access, budget and acceptance criteria. We test typical inputs, exceptions and ambiguous requests against your examples.'],
        ['Connect and hand over', 'After approval, we connect the workflow, show your team how to review results and explain how to pause it.'],
      ],
      faqs: [
        ['Do we need to move to a new system?', 'We first check what your existing tools support. If an integration requires an API, an export or a different plan, we explain that before you commit.'],
        ['What data will the AI see?', 'We agree on the provider, permitted sources and access rights before connecting anything. Start with anonymised examples and keep credentials out of the form.'],
        ['What happens if the AI is wrong?', 'We agree on checks and escalation rules. For example, an assistant can prepare a reply while a colleague reviews it and decides whether to send it.'],
        ['How is the price calculated?', 'The estimate depends on data preparation, integrations and testing. We separate implementation costs from recurring model usage and software fees.'],
      ],
    },
    consulting: {
      name: 'Consulting for businesses & startups', tag: 'DESIGN / DEVELOPMENT / PRODUCT DIRECTION', title: ['A second perspective.', 'A clearer next step.'],
      intro: 'For businesses, founders and teams deciding what to build, redesign or improve. We help you work through design, development and advertising questions with your actual project in view.',
      problemTitle: 'Progress starts with a decision you understand.',
      problem: 'You may have several possible directions, an uncertain brief or a product that is not moving forward. We examine the context, explain the trade-offs and turn the discussion into practical next steps.',
      scope: [
        ['Project & goal review', 'We look at the relevant materials, your audience, constraints and the decision you need to make.'],
        ['Focused working session', 'We discuss options for design, development or advertising, challenge assumptions and clarify dependencies.'],
        ['Recommendations & priorities', 'We summarise the findings, explain the reasoning and outline a realistic sequence of next actions.'],
      ],
      outcomes: ['An outside perspective on your specific project', 'A summary of recommendations and trade-offs', 'Prioritised next steps you can use with your own team'],
      steps: [['Bring the question', 'Tell us what you need to decide and share any useful materials before the session.'], ['Work through the options', 'We examine the situation together and make the important assumptions and trade-offs explicit.'], ['Leave with a direction', 'We capture the conclusions and next steps. If implementation is useful, we can discuss it separately.']],
      faqs: [['Is this useful before we have a finished brief?', 'Yes. Consulting can help define the problem, first release or redesign priorities before you commit to implementation.'], ['Do we have to commission further work?', 'No. The recommendations are yours to use with your team or another partner. Any implementation is a separate decision.']],
    },
  },
  de: {
    redesign: {
      name: 'Website- & Produkt-Redesign', tag: 'ANALYSE / UX / REDESIGN', title: ['Ein neuer Anfang.', 'Mit starken Wurzeln.'],
      intro: 'Deine Website oder dein digitales Produkt hat sich weiterentwickelt. Das Design sollte mithalten. Wir überdenken Struktur, Nutzerwege und Interface mit Blick auf deine heutigen Geschäftsziele.',
      problemTitle: 'Bewahren, was funktioniert. Verbessern, was im Weg steht.',
      problem: 'Unklare Navigation, uneinheitliche Ansichten oder eine veraltete Gestaltung erschweren die Nutzung. Wir verstehen zuerst die Reibungspunkte und gestalten dann gezielt die Bereiche neu, die Aufmerksamkeit brauchen.',
      scope: [['Analyse der Nutzung', 'Wir prüfen das bestehende Interface, wichtige Nutzerwege und verfügbares Feedback, um den Änderungsbedarf zu erkennen.'], ['Struktur & Interaktion', 'Wir vereinfachen Navigation, ordnen Inhalte und entwickeln Prototypen für die wichtigen Abläufe.'], ['Ein stimmiges Designsystem', 'Wir gestalten die vereinbarten Ansichten und definieren wiederverwendbare Komponenten, responsive Zustände und Hinweise zur Umsetzung.']],
      outcomes: ['Priorisierte Erkenntnisse und ein vereinbarter Umfang', 'Designs für die vereinbarten Ansichten und Bildschirmgrößen', 'Wiederverwendbare Komponenten und eine Übergabe an die Entwicklung'],
      steps: [['Ausgangspunkt verstehen', 'Du teilst das aktuelle Produkt, deine Ziele und bekannte Probleme. Gemeinsam betrachten wir die Nutzung.'], ['Eine bessere Richtung finden', 'Wir stimmen Struktur und Gestaltung ab und verfeinern die wichtigen Ansichten mit deinem Feedback.'], ['Die nächste Version vorbereiten', 'Wir vervollständigen die vereinbarten Designs und ordnen die Dateien für die Umsetzung. Entwicklung kann separat vereinbart werden.']],
      faqs: [['Muss alles neu gestaltet werden?', 'Nein. Das Redesign kann eine Landingpage, einen wichtigen Produktablauf oder ein größeres Interface umfassen. Den sinnvollen Umfang klären wir vorab.'], ['Könnt ihr das Redesign auch entwickeln?', 'Ja. Wir können die technische Umsetzung gemeinsam mit dem Design planen oder die Dateien an dein Entwicklungsteam übergeben.']],
    },
    design: {
      name: 'Webdesign & Produktdesign von Grund auf', tag: 'ART DIRECTION / UX / UI', title: ['Deine erste Idee.', 'Eine eigene visuelle Sprache.'],
      intro: 'Eine neue Website oder ein digitales Produkt braucht mehr als einzelne Ansichten. Wir geben deiner Idee eine klare Struktur, eine passende Richtung und ein verständliches Interface.',
      problemTitle: 'Die Idee klären, bevor sie entwickelt wird.',
      problem: 'Wenn ein Produkt erst entsteht, macht Design Annahmen sichtbar und besprechbar. Wir verbinden Zielgruppe, Inhalte und Ziele zu einer durchdachten Nutzungserfahrung.',
      scope: [['Richtung & Referenzen', 'Wir betrachten Zielgruppe, Positionierung und visuelle Referenzen, um eine passende gestalterische Richtung abzustimmen.'], ['Nutzerwege & Wireframes', 'Wir definieren wichtige Aufgaben, Seitenstruktur und Abläufe, bevor wir visuelle Details ausarbeiten.'], ['Interface & Designsystem', 'Wir gestalten die vereinbarten Ansichten, responsiven Layouts und wiederverwendbaren Komponenten für eine konsistente Weiterentwicklung.']],
      outcomes: ['Eine abgestimmte visuelle Richtung für Website oder Produkt', 'Wireframes und Designs für die vereinbarten Nutzerwege', 'Eine organisierte Designdatei für die Entwicklung'],
      steps: [['Die Idee definieren', 'Wir besprechen Zielgruppe, Zweck des Produkts und die Aufgaben der ersten Version.'], ['Eine Richtung entwickeln', 'Von Referenzen und Wireframes gelangen wir zum visuellen Konzept. An wichtigen Punkten holen wir dein Feedback ein.'], ['Das Interface zusammenführen', 'Wir vervollständigen die vereinbarten Ansichten und dokumentieren die benötigten Komponenten und Zustände.']],
      faqs: [['Reicht eine erste Idee für den Start?', 'Ja. Ein Gespräch, ein kurzer Überblick und einige Referenzen genügen, um Richtung und Umfang gemeinsam zu entwickeln.'], ['Sind Entwicklung und ein vollständiges Branding enthalten?', 'Diese Leistung konzentriert sich auf Website- und Produktinterfaces. Entwicklung und umfassendere Markenarbeit werden separat besprochen und vereinbart.']],
    },
    development: {
      name: 'App- & Webprodukt-Entwicklung', tag: 'FRONTEND / BACKEND / INTEGRATIONEN', title: ['Mehr als ein Prototyp.', 'Gebaut, um zu funktionieren.'],
      intro: 'Wir entwickeln Anwendungen und Webprodukte, in denen Interface, Geschäftslogik und angebundene Dienste zusammenpassen. Vom ersten MVP bis zum nächsten Schritt eines bestehenden Produkts.',
      problemTitle: 'Der Nutzen entsteht, wenn alles zusammenarbeitet.',
      problem: 'Ein überzeugendes Interface ist nur ein Teil des Produkts. Nutzerkonten, Daten, Integrationen und Sonderfälle im Alltag brauchen genauso viel Aufmerksamkeit. Wir definieren eine realistische erste Veröffentlichung und arbeiten darauf hin.',
      scope: [['Produkt & technischer Umfang', 'Wir übersetzen Anforderungen in eine konkrete Funktionsliste, wählen den Ansatz und grenzen die Veröffentlichung ab.'], ['Interface, Logik & Integrationen', 'Wir entwickeln das vereinbarte Frontend und Backend, verbinden externe Dienste und berücksichtigen die verschiedenen Nutzungszustände.'], ['Prüfung & Startvorbereitung', 'Wir prüfen zentrale Abläufe und responsive Ansichten und bereiten Bereitstellung und Übergabe für die vereinbarte Umgebung vor.']],
      outcomes: ['Funktionierende Umsetzung im vereinbarten Umfang', 'Quellcode und relevante Einrichtungsdokumentation', 'Ein abgestimmter Plan für Bereitstellung und Übergabe'],
      steps: [['Die erste Version konkret machen', 'Wir klären Nutzer, Kernaufgaben und Anforderungen sowie Funktionen, die später folgen können.'], ['In überschaubaren Etappen entwickeln', 'Wir setzen das Produkt schrittweise um, damit du Fortschritte prüfen und fundierte Entscheidungen treffen kannst.'], ['Prüfen & übergeben', 'Wir verifizieren die vereinbarten Abläufe, bereiten den Start vor und erklären Betrieb und Pflege der übergebenen Arbeit.']],
      faqs: [['Entwickelt ihr MVPs für Startups?', 'Ja. Wir helfen, eine möglichst kleine, sinnvolle erste Version zu definieren, die das zentrale Problem des Produkts löst.'], ['Arbeitet ihr an bestehenden Produkten?', 'Ja, nach einer Prüfung von Code und Infrastruktur. Zuerst klären wir, welche Änderungen sinnvoll sind und welche Abhängigkeiten berücksichtigt werden müssen.']],
    },
    'ai-code-repair': {
      name: 'KI-Websites & Code reparieren', tag: 'VIBE CODING / FEHLERBEHEBUNG / REFACTORING', headline: 'Fehlerhafte KI-generierte Websites und Anwendungen reparieren',
      intro: 'Beschreib einen konkreten Fehler auf deiner Website oder in deiner App. Wenn du möchtest, schick den öffentlichen Link mit. Vor dem Start vereinbaren wir den Preis für die Diagnose oder einen Festpreis für eine klar abgegrenzte Reparatur.',
      problemTitle: 'Was wir konkret reparieren',
      problem: 'Wir vereinbaren mit dir, was funktionieren soll, stellen den Fehler nach und wiederholen den Test nach der Reparatur. Drei typische Beispiele zeigen, wie das aussieht.',
      scope: [
        ['Das Formular meldet „Gesendet“, aber die Anfrage fehlt', 'Wir verfolgen eine Testanfrage bis zum Postfach oder CRM, korrigieren die Übergabe und prüfen, dass genau eine Anfrage ankommt.'],
        ['Nach einer KI-Änderung funktioniert etwas nicht mehr', 'Wir sichern die letzte funktionierende Version, vergleichen die Änderungen und reparieren den vereinbarten Ablauf. Anschließend zeigen wir dir, wie du ihn selbst testen kannst.'],
        ['Bezahlt, aber der Zugang bleibt gesperrt', 'Wir verfolgen eine Testzahlung bis zur Freischaltung im Konto. Eine bestätigte Zahlung muss den Zugang genau einmal freigeben, eine fehlgeschlagene darf ihn nicht öffnen.'],
      ],
      outcomes: ['Eine kurze Erklärung der Ursache', 'Die vereinbarten Codeänderungen bei einer Reparatur', 'Prüfschritte und nachvollziehbare Ergebnisse', 'Eine Übersicht über offene Risiken und mögliche nächste Schritte'],
      steps: [
        ['Einen Fehler beschreiben', 'Was hast du gemacht, was hast du erwartet und was ist passiert? Lass Passwörter und persönliche Daten bitte weg.'],
        ['Den Umfang festlegen', 'Wir vereinbaren Kosten, Umfang und Zeitplan. Ist die Ursache noch unklar, beginnen wir mit einer kostenpflichtigen Diagnose mit vereinbarter Kostenobergrenze.'],
        ['Das Ergebnis prüfen', 'Nach deiner Freigabe setzen wir die Reparatur um, zeigen dir den Test und dokumentieren, welche Fragen offenbleiben.'],
      ],
      faqs: [
        ['Wie viel kostet eine Reparatur?', 'Der Aufwand hängt davon ab, wie gut sich der Fehler nachstellen lässt, welche Systeme beteiligt sind und wie wir testen können. Für eine klar umrissene Reparatur bieten wir einen Festpreis an. Sonst vereinbaren wir zuerst ein Budget für die Diagnose.'],
        ['Kann ich ohne Passwörter anfragen?', 'Ja. Eine Beschreibung reicht für die Anfrage. Ein öffentlicher Link ist optional. Falls wir später Zugriff auf Code oder ein Testkonto brauchen, vereinbaren wir dafür gesondert eingeschränkte Rechte.'],
        ['Was umfasst der erste bezahlte Schritt?', 'Bei der Diagnose stellen wir einen Fehler nach und grenzen die Ursache im vereinbarten Rahmen ein. Du erhältst Befunde, offene Fragen und Optionen zur Reparatur. Die Umsetzung ist nur enthalten, wenn sie im Angebot steht.'],
        ['Was passiert, wenn ein Neuaufbau nötig ist?', 'Wir erklären, wo eine einzelne Korrektur an Grenzen stößt und welche Teile weiter nutzbar sind. Für einen Neuaufbau erhältst du ein separates Angebot. Du entscheidest, ob du es annimmst.'],
        ['Spielt das verwendete KI-Tool eine Rolle?', 'Entscheidend ist, ob wir das Projekt ausführen, prüfen und testen können. Nenne uns das Tool und mögliche Einschränkungen beim Export oder Hosting.'],
      ],
    },
    'ai-automation': {
      name: 'KI-Integration & Automatisierung', tag: 'ASSISTENTEN / DATEN / ABLÄUFE', headline: 'KI-Assistenten und Automatisierung für deinen Arbeitsalltag',
      intro: 'Wir verbinden KI mit den Werkzeugen deines Teams. Starte mit einer Aufgabe, etwa Antwortentwürfen auf Basis eurer Wissensdatenbank oder einem Wochenbericht aus Kundenfeedback.',
      problemTitle: 'Was kostet dein Team jeden Tag Zeit?',
      problem: 'Zeig uns einen wiederkehrenden Ablauf und ein gutes Ergebnis. Gemeinsam legen wir fest, welche Schritte die KI übernehmen darf und wann ein Mensch entscheidet.',
      scope: [
        ['KI-Assistenten einrichten', 'Wir richten einen Assistenten ein, der häufige Fragen anhand freigegebener Dokumente beantwortet, Quellen nennt und auf fehlende Informationen hinweist.'],
        ['Daten mit KI auswerten', 'Wir gruppieren Supportanfragen nach Themen und zeigen wiederkehrende Probleme. Dein Team kann die Zusammenfassung anhand der Originaleinträge prüfen.'],
        ['Abläufe automatisieren', 'Wir verbinden Formulare, E-Mail und CRM. Eine neue Anfrage kann so eingeordnet, einer Person zugewiesen und mit einem Antwortentwurf zur Freigabe vorgelegt werden.'],
      ],
      outcomes: ['Eine funktionierende Integration für den vereinbarten Ablauf', 'Testfälle und Beispiele für notwendige menschliche Prüfungen', 'Eine Anleitung und eine Übersicht der laufenden Nutzungskosten'],
      steps: [
        ['Aufgabe auswählen', 'Beschreib den Ablauf, die beteiligten Systeme und woran du ein gutes Ergebnis erkennst. Nutze anonymisierte Beispiele.'],
        ['Pilot testen', 'Wir vereinbaren Zugriffsrechte, Budget und Abnahmekriterien. Dann testen wir typische Eingaben, Ausnahmen und unklare Anfragen.'],
        ['Anbinden und übergeben', 'Nach deiner Freigabe verbinden wir die Systeme und zeigen deinem Team, wie es Ergebnisse prüft und die Automatisierung pausiert.'],
      ],
      faqs: [
        ['Brauchen wir neue Software?', 'Wir prüfen zuerst die Möglichkeiten deiner vorhandenen Systeme. Falls eine API, ein Datenexport oder ein anderer Tarif nötig ist, erfährst du das vor der Beauftragung.'],
        ['Auf welche Daten greift die KI zu?', 'Wir legen Anbieter, erlaubte Quellen und Zugriffsrechte vor der Anbindung fest. Nutze für die Anfrage anonymisierte Beispiele ohne Zugangsdaten.'],
        ['Was passiert bei falschen Antworten?', 'Wir vereinbaren Prüfregeln und Übergaben an dein Team. Zum Beispiel erstellt die KI einen Entwurf und ein Mensch entscheidet nach der Prüfung über den Versand.'],
        ['Wie setzen sich die Kosten zusammen?', 'Datenaufbereitung, Schnittstellen und Tests bestimmen den Aufwand. Wir weisen die Einrichtung getrennt von laufenden Modell- und Softwarekosten aus.'],
      ],
    },
    consulting: {
      name: 'Beratung für Unternehmen & Startups', tag: 'DESIGN / ENTWICKLUNG / PRODUKTRICHTUNG', title: ['Ein zweiter Blick.', 'Ein klarer nächster Schritt.'],
      intro: 'Für Unternehmen, Gründer und Teams, die entscheiden, was sie entwickeln, neu gestalten oder verbessern möchten. Wir klären Fragen zu Design, Entwicklung und Werbung anhand deines konkreten Projekts.',
      problemTitle: 'Fortschritt beginnt mit einer verständlichen Entscheidung.',
      problem: 'Vielleicht gibt es mehrere Richtungen, ein unscharfes Briefing oder ein Produkt, das nicht vorankommt. Wir betrachten den Kontext, erklären Abwägungen und machen aus dem Gespräch konkrete nächste Schritte.',
      scope: [['Projekt & Ziele betrachten', 'Wir prüfen relevante Unterlagen, Zielgruppe, Rahmenbedingungen und die Entscheidung, die du treffen möchtest.'], ['Gemeinsam Optionen erarbeiten', 'Wir diskutieren Ansätze für Design, Entwicklung oder Werbung, hinterfragen Annahmen und klären Abhängigkeiten.'], ['Empfehlungen & Prioritäten', 'Wir fassen Erkenntnisse zusammen, erläutern die Gründe und skizzieren eine realistische Reihenfolge der nächsten Aufgaben.']],
      outcomes: ['Eine unabhängige Perspektive auf dein Projekt', 'Eine Zusammenfassung der Empfehlungen und Abwägungen', 'Priorisierte nächste Schritte für dein eigenes Team'],
      steps: [['Die Frage mitbringen', 'Erzähl uns, was du entscheiden möchtest, und teile vor dem Gespräch hilfreiche Unterlagen.'], ['Optionen durchgehen', 'Wir analysieren die Situation gemeinsam und machen wichtige Annahmen und Abwägungen deutlich.'], ['Mit einer Richtung weitergehen', 'Wir halten Ergebnisse und nächste Schritte fest. Eine mögliche Umsetzung besprechen wir separat.']],
      faqs: [['Ist Beratung ohne fertiges Briefing sinnvoll?', 'Ja. Sie kann helfen, das Problem, die erste Version oder Redesign-Prioritäten zu klären, bevor du die Umsetzung beauftragst.'], ['Müssen wir anschließend weitere Leistungen buchen?', 'Nein. Du kannst die Empfehlungen mit deinem Team oder einem anderen Partner umsetzen. Weitere Arbeit ist eine separate Entscheidung.']],
    },
  },
  ru: {
    redesign: {
      name: 'Редизайн сайтов и продуктов', tag: 'АУДИТ / UX / РЕДИЗАЙН', title: ['Новый этап.', 'С крепкими корнями.'],
      intro: 'Сайт или цифровой продукт вырос, а дизайн остался прежним? Переосмыслим структуру, пользовательские сценарии и интерфейс под сегодняшние задачи вашего бизнеса.',
      problemTitle: 'Сохраним полезное. Изменим то, что мешает.',
      problem: 'Запутанная навигация, разрозненные экраны и устаревшее оформление усложняют использование даже хорошего продукта. Сначала найдём точки трения, затем обновим те части, которым действительно нужно внимание.',
      scope: [['Аудит пользовательского опыта', 'Изучим текущий интерфейс, основные сценарии и доступную обратную связь, чтобы определить, что стоит изменить.'], ['Структура и взаимодействие', 'Упростим навигацию, организуем контент и соберём прототипы важных сценариев до детальной отрисовки экранов.'], ['Цельная визуальная система', 'Обновим согласованные экраны и опишем переиспользуемые компоненты, адаптивные состояния и детали для разработки.']],
      outcomes: ['Приоритеты изменений и согласованный объём редизайна', 'Макеты согласованных экранов и адаптивных версий', 'Переиспользуемые компоненты и материалы для разработки'],
      steps: [['Разберём исходную точку', 'Вы покажете текущий продукт, расскажете о целях и известных проблемах. Вместе разберём пользовательский опыт.'], ['Найдём новое направление', 'Согласуем структуру и визуальный подход, затем доработаем ключевые экраны с учётом вашей обратной связи.'], ['Подготовим следующую версию', 'Завершим согласованные макеты и организуем файлы для реализации. Разработку можно обсудить отдельно.']],
      faqs: [['Обязательно менять всё?', 'Нет. Можно обновить лендинг, важный сценарий внутри продукта или интерфейс целиком. Полезный объём изменений определим до начала работы.'], ['Вы можете реализовать новый дизайн?', 'Да. Можем согласовать разработку вместе с дизайном или передать макеты вашей команде.']],
    },
    design: {
      name: 'Дизайн сайтов и продуктов с нуля', tag: 'АРТ-ДИРЕКШН / UX / UI', title: ['Первая идея.', 'Свой визуальный язык.'],
      intro: 'Новому сайту или цифровому продукту нужен не просто набор экранов. Поможем найти понятную структуру, выразительное направление и интерфейс, в котором легко разобраться.',
      problemTitle: 'Проясним идею до начала разработки.',
      problem: 'Пока продукт только формируется, дизайн помогает превратить предположения в то, что можно обсудить и проверить. Свяжем аудиторию, контент и цели в продуманный пользовательский опыт.',
      scope: [['Направление и референсы', 'Изучим аудиторию, позиционирование и визуальные ориентиры, чтобы согласовать подходящее проекту направление.'], ['Сценарии и прототипы', 'Определим ключевые задачи пользователя, структуру страниц и логику взаимодействия до работы над визуальными деталями.'], ['Интерфейс и дизайн-система', 'Создадим согласованные экраны, адаптивные макеты и переиспользуемые компоненты для последовательного развития продукта.']],
      outcomes: ['Согласованное визуальное направление сайта или продукта', 'Прототипы и дизайн основных пользовательских сценариев', 'Организованный файл с макетами для разработки'],
      steps: [['Сформулируем идею', 'Обсудим аудиторию, назначение продукта и задачи, которые должна решать первая версия.'], ['Зададим направление', 'От референсов и прототипов перейдём к визуальной концепции, сверяясь с вами в ключевых точках.'], ['Соберём цельный интерфейс', 'Завершим согласованные экраны и опишем компоненты и состояния, которые понадобятся разработчикам.']],
      faqs: [['Можно прийти только с идеей?', 'Да. Разговора, короткого описания и нескольких ориентиров достаточно, чтобы начать определять направление и объём работы.'], ['Включены ли разработка и полноценный брендинг?', 'Эта услуга посвящена дизайну интерфейса сайта или продукта. Разработку и расширенную работу над брендом обсуждаем и согласуем отдельно.']],
    },
    development: {
      name: 'Разработка приложений и веб-продуктов', tag: 'FRONTEND / BACKEND / ИНТЕГРАЦИИ', title: ['Больше, чем прототип.', 'Продукт, который работает.'],
      intro: 'Разрабатываем приложения и веб-продукты, в которых интерфейс, бизнес-логика и внешние сервисы работают вместе. От первого MVP до нового этапа существующего продукта.',
      problemTitle: 'Польза появляется, когда всё связано.',
      problem: 'Хороший интерфейс — только часть продукта. Аккаунты, данные, интеграции и повседневные нестандартные ситуации требуют не меньшего внимания. Определим реалистичный первый релиз и будем двигаться к нему.',
      scope: [['Продукт и технический план', 'Превратим требования в конкретный список функций, выберем подход и согласуем границы релиза.'], ['Интерфейс, логика и интеграции', 'Разработаем согласованные клиентскую и серверную части, подключим внешние сервисы и обработаем состояния, с которыми сталкиваются пользователи.'], ['Проверка и подготовка к запуску', 'Проверим основные сценарии, адаптивность и подготовим развёртывание и передачу проекта для согласованного окружения.']],
      outcomes: ['Работающие функции в рамках согласованного релиза', 'Исходный код и необходимые инструкции по настройке', 'Понятный план развёртывания и передачи проекта'],
      steps: [['Определим первую версию', 'Согласуем пользователей, основные задачи, требования и функции, которые можно отложить.'], ['Разработаем по этапам', 'Будем показывать результат небольшими частями, чтобы вы могли оценивать прогресс и принимать решения.'], ['Проверим и передадим', 'Проверим согласованные сценарии, подготовим релиз и объясним, как запускать и поддерживать результат работы.']],
      faqs: [['Вы разрабатываете MVP для стартапов?', 'Да. Поможем определить минимальную полезную версию, которая решает основную задачу вашего продукта.'], ['Можете работать с существующим продуктом?', 'Да, после изучения кода и инфраструктуры. Сначала определим, какие изменения целесообразны и какие зависимости нужно учесть.']],
    },
    'ai-code-repair': {
      name: 'Исправление AI-сайтов и кода', tag: 'VIBE CODING / ОТЛАДКА / РЕФАКТОРИНГ', headline: 'Исправляем неработающие сайты и приложения, созданные с AI',
      intro: 'Опишите одну ошибку на сайте или в приложении. Если удобно, приложите публичную ссылку. До начала работы согласуем стоимость диагностики или фиксированную цену за исправление конкретного сбоя.',
      problemTitle: 'Что именно мы исправляем',
      problem: 'Сначала договоримся, как должен работать нужный вам сценарий. Воспроизведём сбой, а после исправления повторим те же действия. Вот три примера.',
      scope: [
        ['Форма пишет «Отправлено», но заявки нет', 'Проследим путь тестовой заявки от кнопки до почты или CRM. Исправим передачу данных и проверим, что за одну отправку приходит ровно одна заявка.'],
        ['После правки с ИИ перестала работать функция', 'Сохраним последнюю рабочую версию, сравним изменения и восстановим согласованный сценарий. Покажем, как повторить проверку самостоятельно.'],
        ['Клиент заплатил, но доступ не появился', 'На тестовых данных пройдём путь от оплаты до выдачи доступа. Проверим, что подтверждённый платёж открывает доступ один раз, а отклонённый оставляет его закрытым.'],
      ],
      outcomes: ['Краткое объяснение причины сбоя', 'Согласованные изменения в коде при заказе ремонта', 'Шаги проверки и результат, который можно повторить', 'Список оставшихся рисков и варианты дальнейших действий'],
      steps: [
        ['Опишите один сбой', 'Что вы сделали, чего ожидали и что произошло? Не присылайте пароли и личные данные.'],
        ['Согласуем объём', 'Определим стоимость, сроки и границы работы. Если причина неясна, начнём с платной диагностики с согласованным лимитом расходов.'],
        ['Проверим результат', 'После согласования ремонта внесём изменения, покажем проверку и запишем, какие вопросы остались открытыми.'],
      ],
      faqs: [
        ['Сколько стоит исправление?', 'Оценка зависит от того, как воспроизводится ошибка, какие системы задействованы и как проверить результат. Для понятной задачи предложим фиксированную цену. В остальных случаях сначала согласуем бюджет диагностики.'],
        ['Можно начать без передачи паролей?', 'Да. Для заявки достаточно описания. Ссылку на открытый сайт можно добавить по желанию. Если позже понадобится код или тестовая учётная запись, отдельно согласуем доступ с ограниченными правами.'],
        ['Что входит в первый платный этап?', 'При диагностике воспроизводим один сбой и ищем причину в пределах согласованного бюджета. Вы получите выводы, список открытых вопросов и варианты ремонта. Исправление входит в стоимость, только если оно указано в смете.'],
        ['Что будет, если проект нужно переделать целиком?', 'Объясним, почему точечная правка ненадёжна, какие части можно сохранить и что придётся переписать. На переработку подготовим отдельную смету. Решение остаётся за вами.'],
        ['Важно, каким инструментом создан сайт?', 'Главное, можно ли запустить проект, изучить код и проверить изменения. Укажите инструмент и известные ограничения экспорта или хостинга.'],
      ],
    },
    'ai-automation': {
      name: 'Интеграция ИИ и автоматизация', tag: 'АССИСТЕНТЫ / ДАННЫЕ / ПРОЦЕССЫ', headline: 'ИИ-ассистенты и автоматизация рабочих процессов',
      intro: 'Подключаем ИИ к инструментам вашей команды. Можно начать с одной задачи, например с подготовки ответов по базе знаний или еженедельного отчёта по отзывам клиентов.',
      problemTitle: 'На что у команды каждый день уходит время?',
      problem: 'Покажите повторяющуюся задачу и пример хорошего результата. Вместе определим, какие действия поручить ИИ и где решение должен принять человек.',
      scope: [
        ['Настройка ИИ-ассистентов', 'Настроим помощника, который отвечает на частые вопросы по утверждённым документам, указывает источники и сообщает, когда информации недостаточно.'],
        ['Анализ данных с помощью ИИ', 'Сгруппируем обращения в поддержку по темам и выделим повторяющиеся проблемы. Из сводки можно будет перейти к исходным записям и проверить выводы.'],
        ['Автоматизация процессов', 'Свяжем формы, почту и CRM. Например, система определит тему заявки, назначит ответственного и подготовит черновик ответа для проверки.'],
      ],
      outcomes: ['Рабочая интеграция для согласованной задачи', 'Тестовые сценарии и примеры ситуаций, где нужен контроль человека', 'Инструкция по настройке и расчёт регулярных расходов'],
      steps: [
        ['Выбираем задачу', 'Опишите текущий процесс, задействованные системы и критерии хорошего результата. Для примеров подойдут обезличенные данные.'],
        ['Проверяем пилот', 'Согласуем доступы, бюджет и условия приёмки. Проверим решение на типовых примерах, исключениях и неоднозначных запросах.'],
        ['Подключаем и передаём', 'После согласования подключим интеграцию и покажем команде, как проверять результаты и приостанавливать автоматизацию.'],
      ],
      faqs: [
        ['Нужно ли менять привычные инструменты?', 'Сначала проверим возможности ваших систем. Если потребуется API, выгрузка данных или другой тариф, сообщим об этом до заказа работ.'],
        ['Какие данные получит ИИ?', 'До подключения согласуем провайдера, разрешённые источники и права доступа. Для заявки используйте обезличенные примеры без паролей.'],
        ['Что делать, если ИИ ошибается?', 'Заранее определим правила проверки и передачи задачи человеку. Например, ассистент готовит черновик, а сотрудник проверяет его и решает, отправлять ли ответ.'],
        ['Как рассчитывается стоимость?', 'Она зависит от подготовки данных, количества интеграций и сложности тестирования. Отдельно укажем стоимость внедрения и регулярные расходы на модели и сервисы.'],
      ],
    },
    consulting: {
      name: 'Консультации для бизнеса и стартапов', tag: 'ДИЗАЙН / РАЗРАБОТКА / ПРОДУКТОВЫЕ РЕШЕНИЯ', title: ['Взгляд со стороны.', 'Понятный следующий шаг.'],
      intro: 'Для бизнеса, основателей и команд, которые решают, что создавать, обновлять или улучшать. Разберём вопросы дизайна, разработки и рекламы на примере вашего проекта.',
      problemTitle: 'Движение начинается с понятного решения.',
      problem: 'Несколько возможных направлений, размытая задача или продукт, который перестал развиваться? Изучим контекст, объясним компромиссы и превратим обсуждение в конкретные следующие шаги.',
      scope: [['Разбор проекта и целей', 'Изучим нужные материалы, аудиторию, ограничения и решение, которое вам предстоит принять.'], ['Совместная рабочая сессия', 'Обсудим варианты по дизайну, разработке или рекламе, проверим предположения и проясним зависимости.'], ['Рекомендации и приоритеты', 'Соберём выводы, объясним логику рекомендаций и наметим реалистичную последовательность действий.']],
      outcomes: ['Независимый взгляд на конкретную задачу проекта', 'Итоги с рекомендациями и объяснением компромиссов', 'Приоритетные шаги для работы с вашей командой'],
      steps: [['Сформулируйте вопрос', 'Расскажите, какое решение нужно принять, и заранее поделитесь полезными материалами.'], ['Разберём варианты', 'Вместе изучим ситуацию и явно обозначим важные предположения и компромиссы.'], ['Зафиксируем направление', 'Соберём выводы и следующие шаги. Если нужна реализация, обсудим её отдельно.']],
      faqs: [['Есть смысл обращаться без готового ТЗ?', 'Да. Консультация поможет определить задачу, первую версию или приоритеты редизайна до начала реализации.'], ['Обязательно заказывать дальнейшую работу?', 'Нет. Рекомендации можно использовать со своей командой или другим подрядчиком. Реализация — отдельное решение.']],
    },
  },
};

export function serviceMetadata(locale, slug) {
  const path = servicePath(locale, slug);
  const { title, description } = serviceSeo[locale][slug];
  return {
    metadataBase: new URL('https://rootforce.dev'), title, description,
    alternates: localizedAlternates(locale, language => servicePath(language, slug)),
    ...socialMetadata(locale, path, title, description),
  };
}
