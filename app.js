function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* KTB Media — main React app */
const {
  useState,
  useEffect,
  useRef
} = React;
function ArrowIcon({
  size = 16
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M13 5l7 7-7 7"
  }));
}
function ArrowBackIcon({
  size = 16
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 12H5M11 19l-7-7 7-7"
  }));
}
function IconFacebook({
  size = 18
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M13.5 21v-7.5h2.5l.5-3h-3V8.5c0-.9.3-1.5 1.5-1.5H17V4.2c-.3 0-1.2-.2-2.3-.2-2.3 0-3.7 1.4-3.7 3.9v2.6H8.5v3H11V21h2.5z"
  }));
}
function IconInstagram({
  size = 18
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "18",
    height: "18",
    rx: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "6.5",
    r: "1",
    fill: "currentColor"
  }));
}
function IconLinkedIn({
  size = 18
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 9h2.5v11H6zM7.25 4.5A1.5 1.5 0 1 1 7.25 7.5 1.5 1.5 0 0 1 7.25 4.5zM11 9h2.4v1.5h.04c.33-.6 1.15-1.25 2.36-1.25 2.53 0 3 1.66 3 3.83V20H16.2v-5.3c0-1.27-.03-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V20H10V9z"
  }));
}
function sectionEnabled(lang, key) {
  const sections = COPY[lang] && COPY[lang].sections;
  return !sections || sections[key] !== false;
}
function getLandingConfig(lang, path) {
  const slug = normalizePath(path).replace(/^\//, '');
  const fromCms = COPY[lang] && COPY[lang].landings && COPY[lang].landings[slug];
  return fromCms || window.LANDINGS && window.LANDINGS[slug] || null;
}
function useReveal(deps = []) {
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });
    const attach = () => {
      document.querySelectorAll('.reveal:not(.in), .split-line:not(.in)').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('in');else io.observe(el);
      });
    };
    const t1 = setTimeout(attach, 50);
    const t2 = setTimeout(attach, 300);
    const t3 = setTimeout(attach, 800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      io.disconnect();
    };
  }, deps);
}
function useCursor() {
  useEffect(() => {
    if (window.matchMedia('(max-width: 860px)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const ring = document.querySelector('.ktb-cursor');
    if (!ring) return;

    ring.style.willChange = 'transform';

    let lastDark = false;
    let lastDarkCheck = 0;
    const DARK_SEL = '.about, .showcase-section, .footer, .marquee, .case-results, .editorial-stats, .editorial-comparison, .nav.scrolled, .mini-cta-pre-footer, .about-page-main, .blog-dark, .process-steps, .pricing-grid, .price-card.featured, .case-page-dark, .marine-dark, .marine-hero-figure';

    const onMove = e => {
      const x = e.clientX;
      const y = e.clientY;
      ring.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;

      const now = performance.now();
      if (now - lastDarkCheck > 100) {
        lastDarkCheck = now;
        const el = document.elementFromPoint(x, y);
        const isDark = !!(el && el.closest && el.closest(DARK_SEL));
        if (isDark !== lastDark) {
          lastDark = isDark;
          document.body.classList.toggle('on-dark', isDark);
        }
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    const hoverables = 'a, button, .service-row, .port-item, .blog-card, .team-card, .founder-card, .step, .price-card, .feature, .sketch-card, .showcase-block, .contact-email-cta, .sketch-paper, .case-image-card, input, textarea, select, label.checkbox-tile, .mini-cta-pre-footer';
    const inputSel = '.contact-form input, .contact-form textarea, .contact-form select';
    const onOver = e => {
      if (e.target.closest && e.target.closest(hoverables)) ring.classList.add('hover');
      // Gdy wchodzi na pole formularza - dodaj klasę do body (gwarantowana widoczność kursora)
      if (e.target.closest && e.target.closest(inputSel)) {
        document.body.classList.add('cursor-over-input');
      }
    };
    const onOut = e => {
      if (e.target.closest && e.target.closest(hoverables)) {
        const rel = e.relatedTarget;
        if (!rel || !rel.closest || !rel.closest(hoverables)) ring.classList.remove('hover');
      }
      if (e.target.closest && e.target.closest(inputSel)) {
        const rel = e.relatedTarget;
        if (!rel || !rel.closest || !rel.closest(inputSel)) {
          document.body.classList.remove('cursor-over-input');
        }
      }
    };
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseout', onOut, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      document.body.classList.remove('on-dark');
      document.body.classList.remove('cursor-over-input');
    };
  }, []);
}
function normalizePath(path) {
  const clean = String(path || '/').split('?')[0].split('#')[0].replace(/\/{2,}/g, '/') || '/';
  if (clean === '/') return '/';
  return clean.replace(/\/+$/, '') || '/';
}
function prettyPath(path) {
  const clean = normalizePath(path);
  if (clean === '/' || /\.[a-z0-9]+$/i.test(clean)) return clean;
  return `${clean}/`;
}
function usePageLocation() {
  const current = () => window.location.pathname + window.location.search;
  const [location, setLocation] = useState(current);
  useEffect(() => {
    const onPop = () => setLocation(current());
    window.addEventListener('popstate', onPop);
    window.addEventListener('ktb-navigate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('ktb-navigate', onPop);
    };
  }, []);
  return location;
}
function navigate(path) {
  const lang = KTBRoutes.language(window.location);
  const targetPath = KTBRoutes.href(path, lang);
  // These pages have their own rendered document and language-specific schema.
  const hasArticleDocument = pathname => KTBRoutes.english[KTBRoutes.polishPath(pathname)]?.startsWith('/en/blog/');
  if (normalizePath(path) === '/proces' || hasArticleDocument(window.location.pathname) || hasArticleDocument(new URL(targetPath, window.location.origin).pathname) || (lang === 'en' &&
      (window.location.pathname.startsWith('/en/') || targetPath.startsWith('/en/')))) {
    window.location.assign(targetPath);
    return;
  }
  if (window.location.pathname + window.location.search === targetPath) {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    return;
  }
  window.history.pushState({}, '', targetPath);
  window.scrollTo(0, 0);
  window.dispatchEvent(new Event('ktb-navigate'));
}
function SmartLink({
  to,
  children,
  className,
  onNav,
  innerRef,
  ...rest
}) {
  const internal = to.startsWith('#') || (to.startsWith('/') && !to.startsWith('//'));
  const href = internal ? KTBRoutes.href(to.startsWith('#') ? '/' + to : to, KTBRoutes.language(window.location)) : to;
  const onClick = e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    const isExternal = /^(?:https?:)?\/\//i.test(to) || /^(?:mailto|tel):/i.test(to);
    if (isExternal) return;
    if (to.startsWith('/') && !to.startsWith('/#')) {
      e.preventDefault();
      navigate(to);
      if (onNav) onNav();
      return;
    }
    if (window.location.pathname.startsWith('/en/')) return; // Follow the full home URL, including its anchor.
    const hash = to.startsWith('#') ? to : to.slice(1);
    if (window.location.pathname !== '/') {
      e.preventDefault();
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({
          behavior: 'smooth'
        });
      }, 50);
      if (onNav) onNav();
    } else {
      if (onNav) onNav();
    }
  };
  return /*#__PURE__*/React.createElement("a", _extends({
    ref: innerRef,
    href: href,
    className: className,
    onClick: onClick
  }, rest), children);
}

// Nav: Usługi · Realizacje · Proces · O nas · Blog · Kontakt
const NAV_TARGETS = ["#services", "/realizacje", "/proces", "/o-nas", "/blog", "/kontakt"];
const DIGITAL_CASES = [{
  slug: 'ktbtask',
  group: 'apps',
  year: '2026',
  images: ['/assets/digital-ktbtask-dashboard.webp', '/assets/digital-ktbtask-tabela.webp', '/assets/digital-ktbtask-kalendarz.webp', '/assets/digital-ktbtask-raporty.webp'],
  pl: {
    title: 'KTBtask',
    subtitle: 'Twój system pracy. Twoje zasady.',
    type: 'Aplikacja / SaaS',
    brief: 'Personalizowana platforma do zarządzania zadaniami, klientami, publikacjami i rozliczeniem pracy, zaprojektowana pod realny workflow agencji.',
    scope: ['Strategia produktu', 'UX/UI', 'Frontend', 'Backend', 'CRM', 'Raportowanie'],
    problem: 'Zadania, terminy, dane klientów i rozliczenia żyły w kilku narzędziach. Zespół tracił kontekst, a przygotowanie raportów wymagało ręcznego łączenia danych.',
    solution: 'Zbudowaliśmy jedno centrum operacyjne: od zadania i kalendarza publikacji, przez CRM, aż po raport czasu pracy i eksport danych.',
    features: ['Dashboard i kolejki pracy', 'Tabela zadań z filtrami', 'Kalendarz publikacji', 'CRM klientów', 'Raporty CSV i PDF', 'Role, aktywność i powiadomienia']
  },
  en: {
    title: 'KTBtask', subtitle: 'Your workflow. Your rules.', type: 'Application / SaaS', brief: 'A tailored platform for tasks, clients, publishing and work reporting, designed around a real agency workflow.',
    scope: ['Product strategy', 'UX/UI', 'Frontend', 'Backend', 'CRM', 'Reporting'], problem: 'Tasks, deadlines, client data and settlements lived in separate tools, making context and reporting unnecessarily slow.', solution: 'We built one operational hub connecting tasks, publishing, CRM and work reports.', features: ['Work dashboard', 'Filtered task table', 'Publishing calendar', 'Client CRM', 'CSV and PDF reports', 'Roles and notifications']
  }
}, {
  slug: 'mojeakcje', group: 'apps', year: '2026',
  images: ['/assets/digital-mojeakcje-pulpit.webp', '/assets/digital-mojeakcje-portfel.webp', '/assets/digital-mojeakcje-research.webp', '/assets/digital-mojeakcje-screener.webp'],
  pl: { title: 'MojeAkcje.pl', subtitle: 'Portfel i research w jednym miejscu.', type: 'Aplikacja / Fintech', brief: 'Aplikacja webowa łącząca portfel, dane rynkowe, research i analitykę dla GPW oraz rynku USA.', scope: ['Product design', 'UX/UI', 'Frontend', 'Integracje danych', 'Analityka', 'Mobile'], problem: 'Inwestor musiał przełączać się między rachunkami maklerskimi, arkuszami i serwisami z danymi, żeby zobaczyć pełny obraz portfela.', solution: 'Połączyliśmy wiele rachunków, importy brokerskie, wyniki portfela, research i screener spółek w jednym czytelnym środowisku.', features: ['Pulpit inwestora', 'Wiele portfeli i walut', 'Importy brokerskie', 'Research spółek', 'Screener', 'Widoki mobilne'] },
  en: { title: 'MojeAkcje.pl', subtitle: 'Portfolio and research in one place.', type: 'Application / Fintech', brief: 'A web application combining portfolios, market data, research and analytics for Polish and US markets.', scope: ['Product design', 'UX/UI', 'Frontend', 'Data integrations', 'Analytics', 'Mobile'], problem: 'Investors had to switch between brokers, spreadsheets and data services to understand their portfolio.', solution: 'We connected accounts, broker imports, portfolio performance, research and screening in one clear product.', features: ['Investor dashboard', 'Multiple portfolios', 'Broker imports', 'Company research', 'Stock screener', 'Mobile views'] }
}, {
  slug: 'mojteam', group: 'apps', year: '2026',
  device: 'phone',
  images: ['/assets/digital-mt-pulpit-v2.png', '/assets/digital-mt-urlopy-v2.png', '/assets/digital-mt-wyzwania-v2.png', '/assets/digital-mt-flota-v2.png'],
  pl: { title: 'MójTeam', subtitle: 'Pracownik ma wszystko pod ręką.', type: 'Aplikacja / HR', brief: 'Pulpit pracownika łączący premie, urlopy, flotę, sprzęt, szkolenia i bazę wiedzy w jednej responsywnej aplikacji.', scope: ['Analiza procesów', 'UX/UI', 'Frontend', 'Backend', 'HR', 'Mobile'], problem: 'Sprawy pracownicze były rozproszone między arkuszami, wiadomościami i papierowymi wnioskami, przez co obsługa prostych spraw zajmowała zbyt dużo czasu.', solution: 'Powstał jeden samoobsługowy pulpit pracownika z jasnym statusem wniosków, premii, sprzętu, floty i obowiązkowych materiałów.', features: ['Pulpit pracownika', 'Premie na żywo', 'Wnioski urlopowe', 'Flota i sprzęt', 'Baza wiedzy', 'Szkolenia i wyzwania'] },
  en: { title: 'MyTeam', subtitle: 'Everything an employee needs.', type: 'Application / HR', brief: 'An employee hub for bonuses, leave, fleet, equipment, training and knowledge.', scope: ['Process analysis', 'UX/UI', 'Frontend', 'Backend', 'HR', 'Mobile'], problem: 'Employee processes were scattered across spreadsheets, messages and paper forms.', solution: 'We created one self-service employee hub with clear status for every request and resource.', features: ['Employee dashboard', 'Live bonuses', 'Leave requests', 'Fleet and equipment', 'Knowledge base', 'Training'] }
}, {
  slug: 'serwisplus', group: 'apps', year: '2026',
  images: ['/assets/digital-serwisplus-panel.webp', '/assets/digital-serwisplus-wycena.webp', '/assets/digital-serwisplus-zlecenia.webp', '/assets/digital-serwisplus-m2.webp'],
  pl: { title: 'Serwis+', subtitle: 'Warsztat i klient w jednym procesie.', type: 'Aplikacja / Automotive', brief: 'System łączący panel operacyjny warsztatu z mobilną aplikacją klienta: wizyty, komunikacja i akceptacja wycen.', scope: ['Warsztaty procesowe', 'UX/UI', 'Frontend', 'Backend', 'Powiadomienia', 'Mobile'], problem: 'Telefoniczne ustalenia, papierowe zlecenia i brak bieżącego statusu naprawy generowały niepotrzebne telefony i opóźniały decyzje klienta.', solution: 'Połączyliśmy zlecenie warsztatu z prostą ścieżką klienta: powiadomienie, podgląd zakresu, akceptacja wyceny i historia napraw.', features: ['Panel warsztatu', 'Zlecenia serwisowe', 'Wycena i akceptacja', 'Status naprawy', 'Komunikacja z klientem', 'Aplikacja mobilna'] },
  en: { title: 'Service+', subtitle: 'Workshop and customer in one process.', type: 'Application / Automotive', brief: 'A system connecting workshop operations with a mobile customer app for visits, communication and quote approval.', scope: ['Process workshops', 'UX/UI', 'Frontend', 'Backend', 'Notifications', 'Mobile'], problem: 'Phone calls, paper orders and no live repair status created friction and delayed decisions.', solution: 'We connected the workshop order with a simple customer approval and status path.', features: ['Workshop panel', 'Service orders', 'Quote approval', 'Repair status', 'Customer communication', 'Mobile app'] }
}, {
  slug: 'ktbmatic', group: 'apps', year: '2026',
  images: ['/assets/digital-ktbmatic-plan.webp', '/assets/digital-ktbmatic-opinie.webp', '/assets/digital-ktbmatic-audyt.webp', '/assets/digital-ktbmatic-raport.webp'],
  pl: { title: 'KTBmatic', subtitle: 'Lokalny marketing bez chaosu.', type: 'Aplikacja / Marketing', brief: 'Autorskie narzędzie porządkujące pracę z wizytówkami Google, opiniami klientów i lokalną widocznością wielu punktów.', scope: ['Strategia produktu', 'UX/UI', 'Frontend', 'Automatyzacje', 'Google Business Profile', 'Raportowanie'], problem: 'Obsługa wielu wizytówek, wpisów, opinii i audytów była ręczna, trudna do skalowania i pozbawiona jednego widoku postępu.', solution: 'Stworzyliśmy panel do planowania publikacji, obsługi opinii, audytów lokalnych i raportowania pracy dla wielu lokalizacji.', features: ['Plan publikacji', 'Obsługa opinii', 'Audyt wizytówki', 'Raport widoczności', 'Wiele lokalizacji', 'Automatyzacje'] },
  en: { title: 'KTBmatic', subtitle: 'Local marketing without chaos.', type: 'Application / Marketing', brief: 'A proprietary tool for Google listings, customer reviews and local visibility across multiple locations.', scope: ['Product strategy', 'UX/UI', 'Frontend', 'Automation', 'Google Business Profile', 'Reporting'], problem: 'Managing listings, posts, reviews and audits manually did not scale.', solution: 'We built one panel for publishing, reviews, local audits and multi-location reporting.', features: ['Publishing plan', 'Review management', 'Listing audit', 'Visibility reporting', 'Multiple locations', 'Automation'] }
}, {
  slug: 'grupa-janisz-www', group: 'web', year: '2026',
  coverImage: '/assets/web-grupa-janisz-long.webp',
  scrollShowcase: true,
  images: ['/assets/web-grupa-janisz-long.webp', '/assets/digital-janisz-dongfeng-long.jpg', '/assets/digital-janisz-bosch-long.jpg', '/assets/digital-janisz-contact-long.jpg'],
  pl: { title: 'Grupa Janisz', subtitle: 'Jedna marka. Wiele ścieżek klienta.', type: 'Strona WWW / Automotive', brief: 'Cyfrowa platforma dla grupy serwisowo-sprzedażowej z Trójmiasta: mocna identyfikacja, wygodne konwersje i uporządkowane marki.', scope: ['Strategia treści', 'UX/UI', 'Frontend', 'CMS', 'SEO lokalne', 'Analityka'], problem: 'Wiele usług, lokalizacji i marek utrudniało użytkownikowi wybór właściwego serwisu i kontaktu.', solution: 'Zbudowaliśmy wspólny serwis, który porządkuje ofertę i prowadzi do zapytania, rezerwacji albo właściwej wizytówki Google.', features: ['Architektura wielu marek', 'Dedykowane podstrony usług', 'Cenniki i formularze', 'Widget kontaktowy', 'CMS', 'Mobile first i SEO'] },
  en: { title: 'Grupa Janisz', subtitle: 'One brand. Many customer paths.', type: 'Website / Automotive', brief: 'A digital platform for a Tri-City service and sales group, organising brands and conversion paths.', scope: ['Content strategy', 'UX/UI', 'Frontend', 'CMS', 'Local SEO', 'Analytics'], problem: 'Multiple services, locations and brands made it hard to choose the right path.', solution: 'We built one service that directs users to the right enquiry, booking or Google listing.', features: ['Multi-brand architecture', 'Service pages', 'Pricing and forms', 'Contact widget', 'CMS', 'Mobile-first SEO'] }
}, {
  slug: 'gt-serwis-www', group: 'web', year: '2026',
  coverImage: '/assets/web-gt-serwis-long.webp',
  scrollShowcase: true,
  images: ['/assets/web-gt-serwis-long.webp', '/assets/web-gt-serwis-demo.m4v', '/assets/digital-gt-cennik.webp', '/assets/digital-gt-galeria.webp', '/assets/digital-gt-artykul.webp'],
  pl: { title: 'GT Serwis Barniewice', subtitle: 'Lokalny serwis, jasna droga do kontaktu.', type: 'Strona WWW / Automotive', brief: 'Responsywna strona warsztatu samochodowego: usługi, marki, cennik, galeria zaplecza, blog i formularz zgłoszeniowy.', scope: ['Strategia treści', 'UX/UI', 'Frontend', 'CMS', 'SEO lokalne', 'Analityka'], problem: 'Klient przed telefonem potrzebuje szybko sprawdzić zakres usług, cennik, lokalizację i wiarygodność zaplecza.', solution: 'Zaprojektowaliśmy szybką stronę prowadzącą z wyszukiwarki do konkretnej usługi i kontaktu, z pełnym widokiem warsztatu zamiast stockowych obietnic.', features: ['Strony usług i marek', 'Czytelny cennik', 'Galeria warsztatu', 'Blog ekspercki', 'Formularz kontaktowy', 'SEO lokalne'] },
  en: { title: 'GT Serwis Barniewice', subtitle: 'A local workshop with a clear contact path.', type: 'Website / Automotive', brief: 'A responsive workshop website with services, brands, pricing, gallery, blog and enquiry form.', scope: ['Content strategy', 'UX/UI', 'Frontend', 'CMS', 'Local SEO', 'Analytics'], problem: 'Customers need services, pricing, location and proof before making a call.', solution: 'We designed a fast local-search path from a specific service to contact, using real workshop imagery.', features: ['Service and brand pages', 'Clear pricing', 'Workshop gallery', 'Expert blog', 'Contact form', 'Local SEO'] }
}, {
  slug: 'sergiej-auto-www', group: 'web', externalUrl: 'https://sergiejauto.pl/',
  coverImage: '/assets/web-sergiej-auto-long.webp', scrollShowcase: true,
  images: ['/assets/web-sergiej-auto-long.webp'],
  pl: { title: 'Sergiej Auto Serwis', subtitle: 'Serwis samochodowy i pomoc drogowa.', type: 'Strona WWW / Automotive', brief: 'Wyrazisty serwis internetowy porządkujący szeroką ofertę warsztatu, geometrię 3D, pomoc drogową, cennik i szybkie umawianie wizyt.', scope: ['Architektura treści', 'UX/UI', 'RWD', 'Oferta usług'], problem: '', solution: '', features: [] },
  en: { title: 'Sergiej Auto Service', subtitle: 'Workshop and roadside assistance.', type: 'Website / Automotive', brief: 'A distinctive website organising workshop services, 3D alignment, roadside assistance, pricing and booking.', scope: ['Content architecture', 'UX/UI', 'Responsive design', 'Service offer'], problem: '', solution: '', features: [] }
}, {
  slug: 'serwis-dworaczek-www', group: 'web', externalUrl: 'https://serwisdworaczek.pl/',
  coverImage: '/assets/web-serwis-dworaczek-long.webp', scrollShowcase: true,
  images: ['/assets/web-serwis-dworaczek-long.webp'],
  pl: { title: 'Auto Serwis Dworaczek', subtitle: 'Mechanika, diagnostyka i regeneracja silników.', type: 'Strona WWW / Automotive', brief: 'Strona warsztatu z mocnym podziałem usług, czytelnym kontaktem i bezpośrednim prowadzeniem klienta od problemu technicznego do umówienia wizyty.', scope: ['UX/UI', 'RWD', 'Struktura usług', 'Kontakt'], problem: '', solution: '', features: [] },
  en: { title: 'Dworaczek Auto Service', subtitle: 'Mechanics, diagnostics and engine rebuilding.', type: 'Website / Automotive', brief: 'A workshop website with clear service areas and a direct path from a technical problem to booking.', scope: ['UX/UI', 'Responsive design', 'Service structure', 'Contact'], problem: '', solution: '', features: [] }
}, {
  slug: 'dejcomp-www', group: 'web', externalUrl: 'https://dejcomp.send.pl/',
  coverImage: '/assets/web-dejcomp-long.webp', scrollShowcase: true,
  images: ['/assets/web-dejcomp-long.webp'],
  pl: { title: 'Dejcomp Laminaty', subtitle: 'Techniczna oferta B2B w uporządkowanej formie.', type: 'Strona WWW / Przemysł', brief: 'Serwis firmowy producenta laminatów prezentujący ofertę, technologię, certyfikaty i kompetencje w spokojnym, technicznym układzie.', scope: ['B2B', 'Architektura informacji', 'UX/UI', 'RWD'], problem: '', solution: '', features: [] },
  en: { title: 'Dejcomp Laminates', subtitle: 'A technical B2B offer in a clear structure.', type: 'Website / Industry', brief: 'A corporate website presenting laminate products, technology, certificates and production expertise.', scope: ['B2B', 'Information architecture', 'UX/UI', 'Responsive design'], problem: '', solution: '', features: [] }
}, {
  slug: 'autocentrum-lodz-www', group: 'web', externalUrl: 'https://autocentrumlodz.pl/',
  images: ['/assets/web-autocentrum-lodz.jpg'],
  pl: { title: 'AutoCentrum Elektronowa 18', subtitle: 'Serwis samochodowy w Łodzi.', type: 'Strona WWW / Automotive', brief: 'Konwersyjna strona serwisu samochodowego łącząca mechanikę, blacharstwo, lakiernictwo i Bosch Service z prostą ścieżką kontaktu.', scope: ['Strategia treści', 'UX/UI', 'RWD', 'Konwersja'], problem: '', solution: '', features: [] },
  en: { title: 'AutoCentrum Elektronowa 18', subtitle: 'Car service in Lodz.', type: 'Website / Automotive', brief: 'A conversion-focused workshop site combining mechanics, bodywork, paint and Bosch Service with a clear contact path.', scope: ['Content strategy', 'UX/UI', 'Responsive design', 'Conversion'], problem: '', solution: '', features: [] }
}, {
  slug: 'nagare-studio-www', group: 'web', externalUrl: 'https://nagarestudio.netlify.app/',
  coverImage: '/assets/web-nagare-studio-long.webp', scrollShowcase: true,
  previewVideo: '/assets/web-nagare-studio-demo.m4v',
  images: ['/assets/web-nagare-studio-long.webp'],
  pl: { title: 'Nagare Studio', subtitle: 'Minimalizm, ruch i precyzyjne portfolio.', type: 'Strona WWW / Studio kreatywne', brief: 'Minimalistyczny serwis studia z wyrazistym systemem typografii, subtelnym motion designem i kompaktową prezentacją usług oraz projektów.', scope: ['Kierunek kreatywny', 'UX/UI', 'Frontend', 'Motion'], problem: '', solution: '', features: [] },
  en: { title: 'Nagare Studio', subtitle: 'Minimalism, motion and a precise portfolio.', type: 'Website / Creative studio', brief: 'A minimalist studio website with a strong typographic system, subtle motion and a compact presentation of services and projects.', scope: ['Creative direction', 'UX/UI', 'Frontend', 'Motion'], problem: '', solution: '', features: [] }
}];
function portfolioGroupEnabled(group) {
  const config = window.KTB_VISIBILITY || {};
  return config[group] !== false;
}
function portfolioItemVisible(slug, group = 'marketing') {
  const config = window.KTB_VISIBILITY || {};
  const entry = (config.items || []).find(item => item.slug === slug);
  return portfolioGroupEnabled(group) && (!entry || entry.visible !== false);
}
function portfolioLinkVisible(href) {
  const origin = window.location?.origin || 'https://ktbmedia.eu';
  let target;
  try { target = new URL(href, origin); } catch { return true; }
  if (target.origin !== origin && target.origin !== 'https://ktbmedia.eu') return true;
  const match = KTBRoutes.polishPath(target.pathname).match(/^\/realizacje\/(?:(digital)\/)?([^/]+)\/?$/);
  if (!match) return true;
  const group = match[1] ? DIGITAL_CASES.find(item => item.slug === match[2])?.group : 'marketing';
  return portfolioItemVisible(match[2], group);
}
function getMarketingCases(lang) {
  return (COPY[lang].portfolio.items || []).filter(item => portfolioItemVisible(item.slug));
}
function getDigitalCases(lang) {
  return DIGITAL_CASES.filter(item => portfolioItemVisible(item.slug, item.group)).map(item => ({
    ...item,
    ...(item[lang] || item.pl)
  }));
}
function getDigitalCase(lang, slug) {
  return getDigitalCases(lang).find(item => item.slug === slug);
}
const DIGITAL_SEO = {
  ktbtask: {
    title: 'KTBtask — dedykowana aplikacja SaaS dla agencji',
    desc: 'KTBtask to dedykowana aplikacja SaaS do zarządzania zadaniami, klientami, publikacjami, czasem pracy i raportami. Zobacz projekt UX/UI i wdrożenie KTB Media.'
  },
  mojeakcje: {
    title: 'MojeAkcje.pl — aplikacja fintech i analityka portfela',
    desc: 'MojeAkcje.pl łączy portfel inwestycyjny, dane GPW i USA, importy brokerskie, research oraz screener. Zobacz projekt aplikacji webowej i mobilnego UX.'
  },
  mojteam: {
    title: 'MójTeam — aplikacja HR i pulpit pracownika',
    desc: 'MójTeam to aplikacja HR łącząca premie, urlopy, flotę, sprzęt, szkolenia i bazę wiedzy. Zobacz proces, UX/UI i responsywne wdrożenie systemu dla firmy.'
  },
  serwisplus: {
    title: 'Serwis+ — aplikacja dla warsztatu i klienta',
    desc: 'Serwis+ łączy panel warsztatu z aplikacją klienta: zlecenia, status naprawy, komunikację i akceptację wycen. Zobacz dedykowany system automotive KTB Media.'
  },
  ktbmatic: {
    title: 'KTBmatic — narzędzie do Google Business Profile',
    desc: 'KTBmatic porządkuje publikacje, opinie, audyty i raportowanie lokalnej widoczności wielu punktów. Zobacz autorskie narzędzie marketingowe KTB Media.'
  },
  'grupa-janisz-www': {
    title: 'Grupa Janisz — strona WWW automotive z CMS',
    desc: 'Strona WWW Grupy Janisz porządkuje wiele usług, lokalizacji i marek automotive. Zobacz strategię treści, UX/UI, CMS, formularze i lokalne SEO.'
  },
  'gt-serwis-www': {
    title: 'GT Serwis — strona warsztatu i SEO lokalne',
    desc: 'Responsywna strona WWW GT Serwis Barniewice: usługi, marki, cennik, galeria warsztatu, blog i formularz. Zobacz projekt UX/UI, CMS i lokalne SEO.'
  }
};
function getSEOMetadata(lang, path) {
    const base = lang === 'pl' ? 'KTB Media – marketing dla motoryzacji i branży morskiej | Trójmiasto' : 'KTB Media – automotive and maritime marketing in Gdańsk';
    let meta;
    if (path.startsWith('/realizacje/digital/')) {
      const slug = path.slice('/realizacje/digital/'.length).replace(/\/$/, '');
      const item = getDigitalCase(lang, slug);
      if (item) meta = {
        title: `${DIGITAL_SEO[slug] ? DIGITAL_SEO[slug].title : item.title} · KTB Media`,
        desc: DIGITAL_SEO[slug] ? DIGITAL_SEO[slug].desc : item.brief
      };
    } else if (path.startsWith('/realizacje/')) {
      const slug = path.slice('/realizacje/'.length).replace(/\/$/, '');
      const item = getMarketingCases(lang).find(x => x.slug === slug);
      if (item) meta = {
        title: `${item.title1} ${item.titleIt} — ${lang === 'en' && item.scope?.[0] ? item.scope[0] : 'case study'} · KTB Media`,
        desc: item.brief
      };
    } else if (path.startsWith('/blog/')) {
      const slug = path.slice('/blog/'.length).replace(/\/$/, '');
      const item = (COPY[lang].blog.items || []).find(x => x.slug === slug);
      if (item) meta = {
        title: `${item.seoTitle || `${item.title1} ${item.titleIt}`} · KTB Media`,
        desc: item.seoDescription || item.lede || ''
      };
    } else if (getLandingConfig(lang, path)) {
      const item = getLandingConfig(lang, path);
      meta = {
        title: item.title,
        desc: item.description
      };
    } else if (path === '/realizacje') {
      meta = {
        title: (lang === 'pl' ? 'Realizacje — marketing, strony WWW i aplikacje' : 'Selected work — marketing, websites and applications') + ' · KTB Media',
        desc: lang === 'pl' ? 'Realizacje KTB Media: rozwój marek, kampanie, strony WWW, systemy i aplikacje dla automotive, marine oraz firm technicznych.' : 'KTB Media work: brand growth, campaigns, websites, systems and applications for automotive, marine and technical businesses.'
      };
    } else if (path === '/blog') {
      meta = {
        title: (lang === 'pl' ? 'Blog o marketingu, SEO, AI i aplikacjach dla firm' : 'Journal on marketing, SEO, AI and business software') + ' · KTB Media',
        desc: lang === 'pl' ? 'Poradniki KTB Media o widoczności w Google i odpowiedziach AI, marketingu dla motoryzacji i branży morskiej oraz aplikacjach, które usprawniają pracę firmy.' : 'Practical guides from KTB Media on Google and AI search, automotive and maritime marketing, and software that improves everyday business operations.'
      };
    } else if (path === '/o-nas') {
      meta = {
        title: (lang === 'pl' ? 'O nas — agencja marketingowa Pruszcz Gdański / Gdańsk' : 'About — marketing agency Pruszcz Gdański / Gdańsk') + ' · KTB Media',
        desc: lang === 'pl' ? 'Poznaj podejście KTB Media do strategii, kreacji i współpracy z firmami z Trójmiasta, motoryzacji i branży morskiej.' : 'See how KTB Media approaches strategy, creative work and partnerships with automotive and maritime businesses in the Gdańsk area.'
      };
    } else if (path === '/kontakt') {
      meta = {
        title: (lang === 'pl' ? 'Kontakt — darmowa wycena marketingu Gdańsk' : 'Contact — free marketing quote Gdańsk') + ' · KTB Media',
        desc: lang === 'pl' ? 'Skontaktuj się z KTB Media w Gdańsku lub Pruszczu Gdańskim. Opisz projekt i poproś o wycenę marketingu, strony WWW lub aplikacji.' : 'Contact KTB Media in Gdańsk or Pruszcz Gdański. Tell us about your project and request a quote for marketing, a website or an application.'
      };
    } else if (path === '/polityka-prywatnosci' || path === '/privacy-policy') {
      meta = {
        title: (lang === 'pl' ? 'Polityka prywatności' : 'Privacy policy') + ' · KTB Media',
        desc: lang === 'pl' ? 'Polityka prywatności KTB Media.' : 'KTB Media privacy policy.'
      };
    } else if (path !== '/') {
      meta = {
        title: (lang === 'pl' ? '404 — strona w warsztacie' : '404 — page in the workshop') + ' · KTB Media',
        desc: lang === 'pl' ? 'Ta strona KTB Media nie istnieje. Wróć do realizacji, bloga albo formularza kontaktowego.' : 'This KTB Media page does not exist. Go back to work, journal or contact.'
      };
    } else {
      meta = {
        title: base,
        desc: lang === 'pl' ? 'Zewnętrzny dział marketingu dla firm z branży motoryzacyjnej i morskiej. Zobacz, jak KTB Media z Trójmiasta prowadzi kampanie, tworzy strony i wspiera sprzedaż B2B.' : 'An external marketing team for automotive and maritime businesses. Explore campaigns, websites and B2B communications by KTB Media in the Gdańsk area.'
      };
    }
  return meta;
}
function useSEO(lang, path) {
  useEffect(() => {
    const meta = getSEOMetadata(lang, path);
    document.title = meta.title;
    let md = document.querySelector('meta[name="description"]');
    if (!md) {
      md = document.createElement('meta');
      md.setAttribute('name', 'description');
      document.head.appendChild(md);
    }
    md.setAttribute('content', meta.desc);
    const setOG = (prop, val) => {
      let el = document.querySelector(`meta[property="og:${prop}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', `og:${prop}`);
        document.head.appendChild(el);
      }
      el.setAttribute('content', val);
    };
    setOG('title', meta.title);
    setOG('description', meta.desc);
    setOG('type', path.startsWith('/realizacje/') || path.startsWith('/blog/') ? 'article' : 'website');
    const polishPath = prettyPath(path);
    const englishPath = KTBRoutes.english[polishPath];
    const domain = 'https://ktbmedia.eu';
    const canonicalUrl = domain + (lang === 'en' && englishPath ? englishPath : polishPath);
    setOG('url', canonicalUrl);
    setOG('locale', lang === 'pl' ? 'pl_PL' : 'en_GB');
    let can = document.querySelector('link[rel="canonical"]');
    if (!can) {
      can = document.createElement('link');
      can.setAttribute('rel', 'canonical');
      document.head.appendChild(can);
    }
    can.setAttribute('href', canonicalUrl);
    document.documentElement.setAttribute('lang', lang);
    document.head.querySelectorAll('link[hreflang]').forEach(node => node.remove());
    if (portfolioLinkVisible(polishPath)) {
      const alternates = [['pl', polishPath], ['x-default', polishPath]];
      if (englishPath) alternates.push(['en', englishPath]);
      for (const [code, href] of alternates) {
        const link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = code;
        link.href = domain + href;
        document.head.appendChild(link);
      }
    }
  }, [lang, path]);
}
function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function parseCountValue(value) {
  const raw = String(value ?? '').trim();
  if (!raw) return null;
  if (/^od\s+\d/i.test(raw)) return null;
  if (/^(19|20)\d{2}$/.test(raw)) return null;
  let match = raw.match(/^([+-]?)(\d+(?:[.,]\d+)?)(\s?)([KkMm])?([+%×x])?$/);
  if (match) {
    const sign = match[1] || '';
    const num = parseFloat(match[2].replace(',', '.'));
    const space = match[3] || '';
    const scale = match[4] ? match[4].toUpperCase() : '';
    const suffixSymbol = match[5] || '';
    const multiplier = scale === 'M' ? 1000000 : scale === 'K' ? 1000 : 1;
    const target = num * multiplier;
    return {
      target,
      start: suffixSymbol === '×' || suffixSymbol === 'x' ? 1 : 0,
      prefix: sign,
      suffix: `${space}${scale}${suffixSymbol}`.replace('x', '×'),
      compact: !!scale,
      decimals: match[2].includes('.') || match[2].includes(',') ? 1 : 0,
      separator: false
    };
  }
  match = raw.match(/^([×x])(\d+(?:[.,]\d+)?)$/);
  if (match) {
    return {
      target: parseFloat(match[2].replace(',', '.')),
      start: 1,
      prefix: '',
      suffix: '×',
      compact: false,
      decimals: match[2].includes('.') || match[2].includes(',') ? 1 : 0,
      separator: false
    };
  }
  if (/^\d{1,3}(?:[ \u00a0]\d{3})+$/.test(raw)) {
    return {
      target: Number(raw.replace(/[ \u00a0]/g, '')),
      start: 0,
      prefix: '',
      suffix: '',
      compact: false,
      decimals: 0,
      separator: true
    };
  }
  return null;
}
function formatCountValue(value, parsed, done) {
  if (!parsed) return String(value ?? '');
  if (parsed.compact) {
    const divisor = parsed.suffix.includes('M') ? 1000000 : 1000;
    const unit = parsed.suffix.includes('M') ? 'M' : 'K';
    const symbol = parsed.suffix.replace(/[KkMm]/, '');
    const scaled = value / divisor;
    const decimals = scaled < 10 && parsed.target % divisor !== 0 ? 1 : 0;
    return `${parsed.prefix}${scaled.toFixed(decimals).replace('.', ',')}${unit}${done ? symbol : symbol.replace('+', '')}`;
  }
  const fixed = value.toFixed(parsed.decimals);
  const normalized = parsed.decimals ? fixed.replace('.', ',') : String(Math.round(value));
  const body = parsed.separator ? normalized.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : normalized;
  return `${parsed.prefix}${body}${parsed.suffix}`;
}
function useCountUp(targetValue, options = {}) {
  const {
    duration = 1800,
    startOnView = true,
    animateFrom
  } = options;
  const ref = useRef(null);
  const parsed = parseCountValue(targetValue);
  const [display, setDisplay] = useState(() => parsed ? formatCountValue(animateFrom ?? parsed.start, {
    ...parsed,
    start: animateFrom ?? parsed.start
  }, false) : String(targetValue ?? ''));
  const hasRun = useRef(false);
  const lastValue = useRef(targetValue);
  useEffect(() => {
    if (lastValue.current !== targetValue) {
      lastValue.current = targetValue;
      hasRun.current = false;
    }
    const nextParsed = parseCountValue(targetValue);
    if (!nextParsed) {
      setDisplay(String(targetValue ?? ''));
      return;
    }
    const from = animateFrom ?? nextParsed.start;
    const to = nextParsed.target;
    const final = () => setDisplay(formatCountValue(to, nextParsed, true));
    if (prefersReducedMotion()) {
      final();
      return;
    }
    let raf = 0;
    let observer = null;
    let start = 0;
    const run = () => {
      if (hasRun.current) return;
      hasRun.current = true;
      const tick = now => {
        if (!start) start = now;
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(formatCountValue(from + (to - from) * eased, nextParsed, t === 1));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (!startOnView) {
      run();
    } else if (ref.current) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          if (observer) observer.disconnect();
          run();
        }
      }, {
        threshold: 0.3
      });
      observer.observe(ref.current);
    }
    return () => {
      cancelAnimationFrame(raf);
      if (observer) observer.disconnect();
    };
  }, [targetValue, duration, startOnView, animateFrom]);
  return {
    ref,
    display,
    isStatic: !parsed
  };
}
function AnimatedValue({
  value,
  className,
  duration,
  startOnView,
  animateFrom
}) {
  const count = useCountUp(value, {
    duration,
    startOnView,
    animateFrom
  });
  return /*#__PURE__*/React.createElement("span", {
    ref: count.ref,
    className: className
  }, count.display);
}
function useStickyQuote(path) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (path === '/kontakt' || path === '/contact' || path === '/polityka-prywatnosci' || path === '/privacy-policy') {
      setVisible(false);
      return;
    }
    if (sessionStorage.getItem('ktbStickyQuoteClosed') === '1') {
      setVisible(false);
      return;
    }
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
      const y = window.scrollY || window.pageYOffset || 0;
      setVisible(y > max * 0.3 && y < max * 0.9);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        setTimeout(update, 100);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    window.addEventListener('resize', onScroll, {
      passive: true
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [path]);
  const close = () => {
    sessionStorage.setItem('ktbStickyQuoteClosed', '1');
    setVisible(false);
  };
  return {
    visible,
    close
  };
}
function StickyQuoteChip({
  lang,
  path
}) {
  const {
    visible,
    close
  } = useStickyQuote(path);
  if (path === '/kontakt' || path === '/contact' || path === '/polityka-prywatnosci' || path === '/privacy-policy') return null;
  const label = lang === 'pl' ? 'Darmowa wycena' : 'Free quote';
  const short = lang === 'pl' ? 'Wycena' : 'Quote';
  const go = e => {
    e.preventDefault();
    navigate('/kontakt');
    setTimeout(() => {
      const form = document.querySelector('.contact-form');
      if (form) form.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      });
    }, 80);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: `sticky-quote ${visible ? 'is-visible' : ''}`,
    "aria-hidden": visible ? "false" : "true"
  }, /*#__PURE__*/React.createElement("a", {
    href: KTBRoutes.href('/kontakt/', lang),
    onClick: go,
    className: "sticky-quote-link"
  }, /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 15
  }), /*#__PURE__*/React.createElement("span", {
    className: "sticky-quote-full"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "sticky-quote-short"
  }, short)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "sticky-quote-close",
    onClick: close,
    "aria-label": lang === 'pl' ? 'Ukryj darmową wycenę' : 'Hide free quote'
  }, "\xD7"));
}
function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY || window.pageYOffset || 0;
      setProgress(Math.max(0, Math.min(1, y / max)));
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', request, {
      passive: true
    });
    window.addEventListener('resize', request, {
      passive: true
    });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);
  return progress;
}
function ScrollProgressBar() {
  const progress = useScrollProgress();
  return /*#__PURE__*/React.createElement("div", {
    className: `scroll-progress ${progress > 0.02 ? 'is-visible' : ''}`,
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "scroll-progress-bar",
    style: {
      width: `${progress * 100}%`
    }
  }));
}
function useTilt(ref, options = {}) {
  const {
    max = 6
  } = options;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    let next = null;
    const apply = () => {
      raf = 0;
      if (!next) return;
      const rect = el.getBoundingClientRect();
      const x = (next.clientX - rect.left) / rect.width - 0.5;
      const y = (next.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--tilt-y', `${x * max}deg`);
      el.style.setProperty('--tilt-x', `${y * -max}deg`);
    };
    const onMove = e => {
      next = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      next = null;
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    };
    el.addEventListener('mousemove', onMove, {
      passive: true
    });
    el.addEventListener('mouseleave', onLeave, {
      passive: true
    });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [ref, max]);
}
function TiltLink({
  to,
  className,
  children,
  max = 6
}) {
  const ref = useRef(null);
  useTilt(ref, {
    max
  });
  return /*#__PURE__*/React.createElement(SmartLink, {
    to: to,
    className: `${className || ''} tilt-card`,
    innerRef: ref
  }, children);
}
function TiltBox({
  className,
  children,
  max = 6
}) {
  const ref = useRef(null);
  useTilt(ref, {
    max
  });
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: `${className || ''} tilt-card`
  }, children);
}
function useVisitedPages(path) {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const key = 'ktbVisitedPaths';
    let paths = [];
    try {
      paths = JSON.parse(sessionStorage.getItem(key) || '[]');
      if (!Array.isArray(paths)) paths = [];
    } catch (e) {
      paths = [];
    }
    const clean = path || '/';
    if (!paths.includes(clean)) {
      paths.push(clean);
      sessionStorage.setItem(key, JSON.stringify(paths));
    }
    setCount(Math.max(1, paths.length));
  }, [path]);
  return count;
}
function useImageLoadingDefaults(deps = []) {
  useEffect(() => {
    document.querySelectorAll('img').forEach(img => {
      const isHero = !!img.closest('.hero');
      if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
      if (!img.hasAttribute('loading')) img.setAttribute('loading', isHero ? 'eager' : 'lazy');
      if (isHero && !img.hasAttribute('fetchpriority')) img.setAttribute('fetchpriority', 'high');
    });
  }, deps);
}
function CompassIcon({
  size = 14
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14.8 8.4l-1.7 5-4.9 2.2 1.7-5 4.9-2.2z"
  }));
}
function visitedPagesLabel(lang, count) {
  if (lang !== 'pl') return `${count} pages visited this session`;
  const mod10 = count % 10;
  const mod100 = count % 100;
  const noun = count === 1 ? 'stronę' : mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14) ? 'strony' : 'stron';
  return `Odwiedziłeś ${count} ${noun} w tej sesji`;
}
function PageHeader({
  label,
  title,
  titleIt,
  lede
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label reveal"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", label), /*#__PURE__*/React.createElement("h1", {
    className: "display page-title reveal"
  }, title, " ", titleIt && /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, titleIt)), lede && /*#__PURE__*/React.createElement("p", {
    className: "page-lede reveal"
  }, lede)));
}
function Nav({
  lang,
  path
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const languageLink = (next, label) => {
    const active = lang === next;
    const destination = KTBRoutes.href(window.location.pathname + window.location.search + window.location.hash, next);
    const paired = KTBRoutes.english[prettyPath(path)] && portfolioLinkVisible(path);
    if (paired) return React.createElement('a', {
      href: destination, hrefLang: next, lang: next, className: active ? 'on' : '', 'aria-current': active ? 'page' : undefined
    }, label);
    return React.createElement('button', {
      type: 'button', className: active ? 'on' : '', onClick: () => {
        if (!active) {
          window.history.replaceState(window.history.state, '', destination);
          window.dispatchEvent(new Event('ktb-navigate'));
        }
      }
    }, label);
  };
  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onS);
    return () => window.removeEventListener('scroll', onS);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);
  const closeMenu = () => setMenuOpen(false);
  const t = COPY[lang];
  const isActive = target => {
    if (path === target) return true;
    if (target === '/realizacje' && path.startsWith('/realizacje/')) return true;
    if (target === '/blog' && path.startsWith('/blog/')) return true;
    return false;
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("nav", {
    className: `nav ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`
  }, /*#__PURE__*/React.createElement(SmartLink, {
    to: "/",
    className: "nav-logo",
    onNav: closeMenu
  }, /*#__PURE__*/React.createElement("img", {
    src: "/assets/logo.png",
    alt: "KTB Media",
    decoding: "async"
  })), /*#__PURE__*/React.createElement("div", {
    className: "nav-links"
  }, t.nav.map((n, i) => /*#__PURE__*/React.createElement(SmartLink, {
    key: i,
    to: NAV_TARGETS[i],
    className: isActive(NAV_TARGETS[i]) ? 'active' : ''
  }, n))), /*#__PURE__*/React.createElement("div", {
    className: "nav-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lang-toggle"
  }, languageLink('pl', 'PL'), languageLink('en', 'EN')), /*#__PURE__*/React.createElement(SmartLink, {
    to: "/kontakt",
    className: "nav-cta",
    onNav: closeMenu
  }, t.cta, " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 12
  })), /*#__PURE__*/React.createElement("button", {
    className: `nav-burger ${menuOpen ? 'open' : ''}`,
    "aria-label": "Menu",
    onClick: () => setMenuOpen(!menuOpen)
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null)))), /*#__PURE__*/React.createElement("div", {
    className: `mobile-menu ${menuOpen ? 'open' : ''}`,
    onClick: closeMenu
  }, /*#__PURE__*/React.createElement("div", {
    className: "mobile-menu-inner",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "mobile-menu-links"
  }, t.nav.map((n, i) => /*#__PURE__*/React.createElement(SmartLink, {
    key: i,
    to: NAV_TARGETS[i],
    onNav: closeMenu,
    className: isActive(NAV_TARGETS[i]) ? 'active' : ''
  }, /*#__PURE__*/React.createElement("span", {
    className: "num mono"
  }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
    className: "label"
  }, n), /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 14
  })))), /*#__PURE__*/React.createElement("div", {
    className: "mobile-menu-foot"
  }, /*#__PURE__*/React.createElement(SmartLink, {
    to: "/kontakt",
    className: "btn",
    onNav: closeMenu
  }, t.cta, " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 12
  })), /*#__PURE__*/React.createElement("div", {
    className: "mobile-menu-lang"
  }, languageLink('pl', 'Polski'), languageLink('en', 'English'))))));
}
function Hero({
  lang
}) {
  if (!sectionEnabled(lang, 'hero')) return null;
  const h = COPY[lang].hero;
  return /*#__PURE__*/React.createElement("section", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-statue"
  }, /*#__PURE__*/React.createElement("img", {
    src: h.image || "/assets/statue-greek.webp",
    alt: h.imageAlt || "",
    loading: "eager",
    decoding: "async",
    fetchPriority: "high"
  })), /*#__PURE__*/React.createElement("div", {
    className: "container hero-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-left"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-eyebrow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "line"
  }), /*#__PURE__*/React.createElement("div", {
    className: "mono"
  }, h.eyebrow)), /*#__PURE__*/React.createElement("h1", {
    className: "display hero-title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "split-line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "split-inner"
  }, h.title1)), /*#__PURE__*/React.createElement("span", {
    className: "split-line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "split-inner"
  }, h.title2, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, h.titleIt))), h.title3 && /*#__PURE__*/React.createElement("span", {
    className: "split-line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "split-inner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "amber"
  }, h.title3)))), /*#__PURE__*/React.createElement("div", {
    className: "hero-sub-row reveal"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hero-lede"
  }, h.lede)), /*#__PURE__*/React.createElement("div", {
    className: "reveal hero-cta-row"
  }, /*#__PURE__*/React.createElement(SmartLink, {
    to: "/kontakt",
    className: "btn"
  }, h.cta1, " ", /*#__PURE__*/React.createElement("span", {
    className: "arrow"
  }, /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 12
  }))), /*#__PURE__*/React.createElement(SmartLink, {
    to: "/realizacje",
    className: "btn-ghost hero-secondary"
  }, h.cta2, " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 12
  })))), h.metrics && h.metrics.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "hero-meta reveal"
  }, h.metrics.map((m, i) => /*#__PURE__*/React.createElement("div", {
    className: "item",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, m.k), /*#__PURE__*/React.createElement(AnimatedValue, {
    value: m.v,
    className: m.big ? 'big' : 'v',
    duration: m.big ? 2400 : 1800,
    startOnView: false,
    animateFrom: m.animateFrom
  })))), /*#__PURE__*/React.createElement("div", {
    className: "hero-right",
    "aria-hidden": "true"
  }))));
}
function Marquee({
  lang
}) {
  if (!sectionEnabled(lang, 'marquee')) return null;
  const items = COPY[lang].marquee;
  const row = [];
  items.forEach((it, i) => {
    row.push(/*#__PURE__*/React.createElement("span", {
      key: `${i}-a`,
      className: i % 2 === 0 ? '' : 'it'
    }, it));
    row.push(/*#__PURE__*/React.createElement("span", {
      key: `${i}-b`,
      className: "star"
    }, "\u2726"));
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "marquee"
  }, /*#__PURE__*/React.createElement("div", {
    className: "marquee-track"
  }, row, row.map((r, i) => React.cloneElement(r, {
    key: `d-${i}`
  }))));
}
function Services({
  lang
}) {
  if (!sectionEnabled(lang, 'services')) return null;
  const s = COPY[lang].services;
  return /*#__PURE__*/React.createElement("section", {
    id: "services",
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", s.label), /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, s.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, s.titleIt))), /*#__PURE__*/React.createElement("div", {
    className: "services-list"
  }, s.items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    className: "service-row reveal",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, it.n), /*#__PURE__*/React.createElement("div", {
    className: "title"
  }, it.t, " ", it.tIt && /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, it.tIt)), /*#__PURE__*/React.createElement("div", {
    className: "desc"
  }, it.d), /*#__PURE__*/React.createElement("div", {
    className: "arrow-wrap"
  }, /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 18
  })))))));
}
function About({
  lang
}) {
  if (!sectionEnabled(lang, 'about')) return null;
  const a = COPY[lang].about;
  return /*#__PURE__*/React.createElement("section", {
    id: "about",
    className: "about section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", a.label), /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, a.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, a.titleIt), " ", /*#__PURE__*/React.createElement("span", {
    className: "outline"
  }, a.title2))), /*#__PURE__*/React.createElement("div", {
    className: "about-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "about-lede reveal"
  }, a.lede.split(a.ledeAccent).map((part, i, arr) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, part, i < arr.length - 1 && /*#__PURE__*/React.createElement("span", {
    className: "accent"
  }, a.ledeAccent)))), /*#__PURE__*/React.createElement("div", {
    className: "features reveal"
  }, a.features.map((f, i) => /*#__PURE__*/React.createElement("div", {
    className: "feature",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, f.k), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, f.t), /*#__PURE__*/React.createElement("div", {
    className: "d"
  }, f.d)))))), /*#__PURE__*/React.createElement("div", {
  className: "about-samurai reveal"
  }, /*#__PURE__*/React.createElement("img", {
    src: a.image || "/assets/statue-samurai.webp",
    alt: a.imageAlt || "",
    loading: "lazy",
    decoding: "async"
  }), /*#__PURE__*/React.createElement("div", {
    className: "quote"
  }, "\"", a.quote.split(a.quoteAccent).map((part, i, arr) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, part, i < arr.length - 1 && /*#__PURE__*/React.createElement("span", {
    className: "accent"
  }, a.quoteAccent))), "\""), /*#__PURE__*/React.createElement("div", {
    className: "cap"
  }, a.cap)))));
}
function AudienceBlocks({
  lang,
  extended = false
}) {
  if (!sectionEnabled(lang, 'audience')) return null;
  const a = COPY[lang].audience;
  if (!a) return null;
  const forItems = extended && a.forItemsExt ? a.forItemsExt : (a.forItems || []).map(k => ({
    k
  }));
  const notForItems = extended && a.notForItemsExt ? a.notForItemsExt : (a.notForItems || []).map(k => ({
    k
  }));
  const renderList = (items, mode) => /*#__PURE__*/React.createElement("ul", {
    className: "audience-list"
  }, items.map((item, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    className: extended ? 'is-extended' : ''
  }, /*#__PURE__*/React.createElement("span", {
    className: "audience-mark",
    "aria-hidden": "true"
  }, mode === 'for' ? "\u2713" : "\u2717"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, item.k), extended && item.d && /*#__PURE__*/React.createElement("em", null, item.d)))));
  return /*#__PURE__*/React.createElement("section", {
    className: `section audience-section ${extended ? 'audience-section-extended' : ''}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", a.label), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, a.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, a.titleIt)), extended && a.intro && /*#__PURE__*/React.createElement("p", {
    className: "audience-intro"
  }, a.intro))), /*#__PURE__*/React.createElement("div", {
    className: "audience-grid reveal"
  }, /*#__PURE__*/React.createElement("article", {
    className: "audience-panel audience-panel-for"
  }, /*#__PURE__*/React.createElement("div", {
    className: "audience-panel-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "audience-icon",
    "aria-hidden": "true"
  }, "\u2713"), /*#__PURE__*/React.createElement("h3", null, a.forLabel)), renderList(forItems, 'for')), /*#__PURE__*/React.createElement("article", {
    className: "audience-panel audience-panel-not"
  }, /*#__PURE__*/React.createElement("div", {
    className: "audience-panel-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "audience-icon",
    "aria-hidden": "true"
  }, "\u2717"), /*#__PURE__*/React.createElement("h3", null, a.notForLabel)), renderList(notForItems, 'not')))));
}
function Showcase({
  lang
}) {
  if (!sectionEnabled(lang, 'showcase')) return null;
  const s = COPY[lang].showcase;
  if (!s) return null;
  const h = React.createElement;
  return h("section", {
    className: "showcase-section",
    "aria-label": s.label
  }, s.blocks.map((b, i) => h("div", {
    className: `showcase-block ${i % 2 === 1 ? 'reverse' : ''}`,
    key: i
  }, h("div", {
    className: "showcase-text reveal"
  }, h("div", {
    className: "showcase-eyebrow mono"
  }, b.eyebrow), h("h3", {
    className: "display showcase-heading"
  }, b.title1, " ", h("span", {
    className: "accent"
  }, b.titleAccent), " ", b.title2), h("p", {
    className: "showcase-body"
  }, b.body)), h("div", {
    className: "showcase-image reveal"
  }, h("img", {
    src: b.image,
    alt: b.imageAlt,
    onError: e => {
      e.target.style.display = 'none';
      const ph = e.target.parentNode.querySelector('.showcase-placeholder');
      if (ph) ph.style.display = 'flex';
    }
  }), h("div", {
    className: "showcase-placeholder"
  }, h("div", {
    className: "showcase-placeholder-label mono"
  }, b.placeholderLabel))))));
}
function Process({
  lang
}) {
  if (!sectionEnabled(lang, 'process')) return null;
  const p = COPY[lang].process;
  return /*#__PURE__*/React.createElement("section", {
    id: "process",
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", p.label), /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, p.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, p.titleIt), " ", p.title2)), /*#__PURE__*/React.createElement("div", {
    className: "process-steps reveal"
  }, p.steps.map((st, i) => /*#__PURE__*/React.createElement("div", {
    className: "step",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "n"
  }, st.n.split('').map((c, j) => j === 0 ? c : /*#__PURE__*/React.createElement("span", {
    key: j,
    className: "it"
  }, c))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, st.t), /*#__PURE__*/React.createElement("div", {
    className: "d"
  }, st.d)))))));
}
function Portfolio({
  lang,
  hideHead
}) {
  if (!sectionEnabled(lang, 'portfolio') || !getMarketingCases(lang).length) return null;
  const p = COPY[lang].portfolio;
  const caseCta = lang === 'pl' ? 'Zobacz case study' : 'View case study';
  const shorten = text => {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (clean.length <= 165) return clean;
    return `${clean.slice(0, 162).replace(/\s+\S*$/, '')}...`;
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "work",
    className: "section portfolio"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, !hideHead && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", p.label), /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, p.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, p.titleIt))), /*#__PURE__*/React.createElement("p", {
    className: "serif-italic section-lede reveal"
  }, p.lede)), hideHead && /*#__PURE__*/React.createElement("header", {
    className: "portfolio-stream-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", lang === 'pl' ? 'Case studies' : 'Case studies'), /*#__PURE__*/React.createElement("h2", {
    className: "display"
  }, lang === 'pl' ? 'Marketing i ' : 'Marketing and ', /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, lang === 'pl' ? 'rozwój marek.' : 'brand growth.')), /*#__PURE__*/React.createElement("p", null, lang === 'pl' ? 'Strategia, kampanie, social media, branding i produkcja pokazane przez problem, zakres pracy i konkretny efekt.' : 'Strategy, campaigns, social media, branding and production shown through the problem, scope and outcome.')), /*#__PURE__*/React.createElement("div", {
    className: "sketchbook-grid"
  }, getMarketingCases(lang).map((it, i) => {
    const images = it.images || [];
    const primaryImage = it.coverImage || images[1] || images[0];
    const scope = (it.scope || []).slice(0, 4);
    const results = (it.results || []).filter(r => r && r.v && r.k).slice(0, 1);
    const accent = (it.palette || [])[0] || '#E8A838';
    const challenge = shorten(it.challenge);
    const solution = shorten(it.solution);
    return /*#__PURE__*/React.createElement(SmartLink, {
      to: `/realizacje/${it.slug}`,
      className: "sketch-card portfolio-case-card reveal",
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      className: "sketch-media",
      style: {
        '--case-accent': accent
      }
    }, primaryImage ? /*#__PURE__*/React.createElement("img", {
      src: primaryImage,
      alt: `${it.title1} ${it.titleIt} - realizacja KTB Media`,
      loading: "lazy",
      decoding: "async"
    }) : /*#__PURE__*/React.createElement("div", {
      className: `sketch-media-fallback ${it.ph || ''}`
    }), /*#__PURE__*/React.createElement("span", {
      className: "sketch-media-label mono"
    }, it.num)), /*#__PURE__*/React.createElement("div", {
      className: "sketch-card-top"
    }, /*#__PURE__*/React.createElement("div", {
      className: "sketch-num mono"
    }, it.num), /*#__PURE__*/React.createElement("div", {
      className: "sketch-year mono"
    }, it.year)), /*#__PURE__*/React.createElement("div", {
      className: "sketch-palette",
      "aria-hidden": "true"
    }, (it.palette || []).map((c, j) => /*#__PURE__*/React.createElement("span", {
      key: j,
      style: {
        background: c
      }
    }))), /*#__PURE__*/React.createElement("div", {
      className: "sketch-title"
    }, it.title1, " ", /*#__PURE__*/React.createElement("span", {
      className: "it"
    }, it.titleIt)), /*#__PURE__*/React.createElement("div", {
      className: "sketch-tag mono"
    }, it.tag), /*#__PURE__*/React.createElement("div", {
      className: "sketch-brief"
    }, it.brief), /*#__PURE__*/React.createElement("div", {
      className: "sketch-insights"
    }, challenge && /*#__PURE__*/React.createElement("div", {
      className: "sketch-insight"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, lang === 'pl' ? 'Problem' : 'Problem'), /*#__PURE__*/React.createElement("p", null, challenge)), solution && /*#__PURE__*/React.createElement("div", {
      className: "sketch-insight"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, lang === 'pl' ? 'Podejście' : 'Approach'), /*#__PURE__*/React.createElement("p", null, solution))), scope.length > 0 && /*#__PURE__*/React.createElement("div", {
      className: "sketch-scope",
      "aria-label": lang === 'pl' ? 'Zakres projektu' : 'Project scope'
    }, scope.map((tag, j) => /*#__PURE__*/React.createElement("span", {
      key: j
    }, tag))), /*#__PURE__*/React.createElement("div", {
      className: "sketch-proof"
    }, it.duration && /*#__PURE__*/React.createElement("div", {
      className: "sketch-proof-item"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, lang === 'pl' ? 'Czas' : 'Time'), /*#__PURE__*/React.createElement("strong", null, it.duration)), results.map((r, j) => /*#__PURE__*/React.createElement("div", {
      className: "sketch-proof-item",
      key: j
    }, /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, r.k), /*#__PURE__*/React.createElement("strong", null, r.v)))), /*#__PURE__*/React.createElement("div", {
      className: "sketch-cta mono"
    }, caseCta, " ", /*#__PURE__*/React.createElement(ArrowIcon, {
      size: 12
    })), /*#__PURE__*/React.createElement("span", {
      className: "sketch-reveal",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("span", null, caseCta), /*#__PURE__*/React.createElement(ArrowIcon, {
      size: 14
    })), /*#__PURE__*/React.createElement("span", {
      className: "sketch-mobile-cue",
      "aria-hidden": "true"
    }, "\u2197"));
  }))));
}
function DigitalPortfolioSections({
  lang
}) {
  const items = getDigitalCases(lang);
  const groups = [{
    id: 'web',
    num: '02',
    title: lang === 'pl' ? 'Strony WWW i wdrożenia' : 'Websites and implementations',
    lede: lang === 'pl' ? 'Serwisy, które porządkują złożoną ofertę, prowadzą użytkownika do działania i dają zespołowi wygodną edycję treści.' : 'Websites that organise complex offers, guide users to action and give teams comfortable content management.'
  }, {
    id: 'apps',
    num: '03',
    title: lang === 'pl' ? 'Aplikacje i narzędzia cyfrowe' : 'Applications and digital tools',
    lede: lang === 'pl' ? 'Produkty szyte pod realny proces firmy: od warsztatów automotive i HR po analitykę inwestycyjną i lokalny marketing.' : 'Products designed around real business processes, from automotive and HR to investment analytics and local marketing.'
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, groups.map(group => {
    const groupItems = items.filter(item => item.group === group.id);
    if (!groupItems.length) return null;
    return /*#__PURE__*/React.createElement("section", {
      className: `section digital-portfolio digital-portfolio-${group.id}`,
      id: `realizacje-${group.id}`,
      key: group.id
    }, /*#__PURE__*/React.createElement("div", {
      className: "container"
    }, /*#__PURE__*/React.createElement("header", {
      className: "digital-section-head reveal"
    }, /*#__PURE__*/React.createElement("span", {
      className: "digital-section-num mono"
    }, group.num), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "sec-label"
    }, /*#__PURE__*/React.createElement("span", {
      className: "dot"
    }), " ", lang === 'pl' ? 'Realizacje cyfrowe' : 'Digital work'), /*#__PURE__*/React.createElement("h2", {
      className: "display"
    }, group.title), /*#__PURE__*/React.createElement("p", null, group.lede))), /*#__PURE__*/React.createElement("div", {
      className: "digital-case-grid"
    }, groupItems.map((item, index) => /*#__PURE__*/React.createElement(SmartLink, {
      to: `/realizacje/digital/${item.slug}`,
      className: "digital-case-card reveal",
      key: item.slug
    }, /*#__PURE__*/React.createElement("figure", {
      className: "digital-case-media"
    }, /*#__PURE__*/React.createElement("img", {
      src: item.images[0],
      alt: `${item.title} - ${item.type}, ekran realizacji KTB Media`,
      loading: "lazy",
      decoding: "async"
    }), /*#__PURE__*/React.createElement("span", {
      className: "digital-case-index mono"
    }, String(index + 1).padStart(2, '0'))), /*#__PURE__*/React.createElement("div", {
      className: "digital-case-copy"
    }, /*#__PURE__*/React.createElement("div", {
      className: "digital-case-type mono"
    }, item.type), /*#__PURE__*/React.createElement("h3", {
      className: "display"
    }, item.title), /*#__PURE__*/React.createElement("p", {
      className: "digital-case-subtitle serif-italic"
    }, item.subtitle), /*#__PURE__*/React.createElement("p", {
      className: "digital-case-brief"
    }, item.brief), /*#__PURE__*/React.createElement("div", {
      className: "digital-case-tags"
    }, item.scope.slice(0, 4).map(tag => /*#__PURE__*/React.createElement("span", {
      key: tag
    }, tag))), /*#__PURE__*/React.createElement("span", {
      className: "digital-case-link mono"
    }, lang === 'pl' ? 'Zobacz projekt' : 'View project', " ", /*#__PURE__*/React.createElement(ArrowIcon, {
      size: 12
    }))))))));
  }));
}
function PortfolioCatalog({
  lang
}) {
  const [activeCategory, setActiveCategory] = useState('marketing');
  const p = COPY[lang].portfolio;
  const marketingItems = getMarketingCases(lang).map((item, index) => {
    const images = item.images || [];
    return {
      slug: item.slug,
      href: `/realizacje/${item.slug}`,
      title: [item.title1, item.titleIt].filter(Boolean).join(' '),
      subtitle: item.tag,
      description: item.brief,
      image: item.coverImage || images[1] || images[0],
      imageAlt: (item.imageAlts || [])[0],
      editorial: Boolean(item.editorial),
      coverFit: item.editorial?.coverFit === 'contain' ? 'contain' : 'cover',
      scope: item.scope || [],
      year: item.year,
      index
    };
  });
  const digitalItems = getDigitalCases(lang);
  const categories = [{
    id: 'marketing',
    label: lang === 'pl' ? 'Obsługa marketingowa 360' : '360 marketing',
    shortLabel: lang === 'pl' ? 'Marketing 360' : '360 marketing',
    description: lang === 'pl' ? 'Strategia, kampanie, social media, branding i produkcja prowadzone jako jeden spójny proces.' : 'Strategy, campaigns, social media, branding and production managed as one coherent process.',
    items: marketingItems
  }, {
    id: 'apps',
    label: lang === 'pl' ? 'Aplikacje' : 'Applications',
    shortLabel: lang === 'pl' ? 'Aplikacje' : 'Applications',
    description: lang === 'pl' ? 'Dedykowane narzędzia, które upraszczają codzienną pracę zespołów i klientów.' : 'Tailored tools that simplify the daily work of teams and customers.',
    items: digitalItems.filter(item => item.group === 'apps').map((item, index) => ({
      ...item,
      href: `/realizacje/digital/${item.slug}`,
      description: item.brief,
      image: item.coverImage || item.images[0],
      index
    }))
  }, {
    id: 'web',
    label: lang === 'pl' ? 'Strony WWW' : 'Websites',
    shortLabel: lang === 'pl' ? 'Strony WWW' : 'Websites',
    description: lang === 'pl' ? 'Szybkie, uporządkowane serwisy zbudowane wokół treści, konwersji i lokalnego SEO.' : 'Fast, structured websites built around content, conversion and local SEO.',
    items: digitalItems.filter(item => item.group === 'web').map((item, index) => ({
      ...item,
      href: item.externalUrl || `/realizacje/digital/${item.slug}`,
      external: Boolean(item.externalUrl),
      description: item.brief,
      image: item.coverImage || item.images[0],
      index
    }))
  }];
  const availableCategories = categories.filter(category => portfolioGroupEnabled(category.id) && category.items.length);
  const active = availableCategories.find(category => category.id === activeCategory) || availableCategories[0] || { id: 'empty', label: lang === 'pl' ? 'Wkrótce nowe realizacje' : 'New projects coming soon', description: '', items: [] };
  return /*#__PURE__*/React.createElement("main", {
    className: "work-catalog"
  }, /*#__PURE__*/React.createElement("header", {
    className: "work-catalog-hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label reveal"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", p.label), /*#__PURE__*/React.createElement("h1", {
    className: "display reveal"
  }, p.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, p.titleIt)), /*#__PURE__*/React.createElement("p", {
    className: "work-catalog-lede reveal"
  }, lang === 'pl' ? 'Marketing, produkty cyfrowe i strony internetowe. Wybierz obszar, żeby zobaczyć projekty bez przekopywania się przez długą prezentację.' : 'Marketing, digital products and websites. Choose an area to browse projects without scrolling through a long presentation.'))), /*#__PURE__*/React.createElement("section", {
    className: "work-catalog-body",
    "aria-labelledby": "work-catalog-title"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "work-tabs",
    role: "tablist",
    "aria-label": lang === 'pl' ? 'Kategorie realizacji' : 'Work categories'
  }, availableCategories.map(category => /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "tab",
    id: `work-tab-${category.id}`,
    className: `work-tab ${active.id === category.id ? 'is-active' : ''}`,
    "aria-selected": active.id === category.id,
    "aria-controls": `work-panel-${category.id}`,
    onClick: () => setActiveCategory(category.id),
    key: category.id
  }, /*#__PURE__*/React.createElement("span", {
    className: "work-tab-label-full"
  }, category.label), /*#__PURE__*/React.createElement("span", {
    className: "work-tab-label-short"
  }, category.shortLabel), /*#__PURE__*/React.createElement("sup", null, String(category.items.length).padStart(2, '0'))))), /*#__PURE__*/React.createElement("div", {
    className: "work-category-head"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "display",
    id: "work-catalog-title"
  }, active.label), /*#__PURE__*/React.createElement("p", null, active.description)), availableCategories.map(category => /*#__PURE__*/React.createElement("div", {
    className: "work-grid",
    hidden: category.id !== active.id,
    id: `work-panel-${category.id}`,
    role: "tabpanel",
    "aria-labelledby": `work-tab-${category.id}`,
    key: category.id
  }, React.createElement("h3", {className: "work-panel-title"}, category.label), category.items.map(item => /*#__PURE__*/React.createElement(SmartLink, {
    to: item.href,
    className: `work-card${item.editorial ? ' work-card-editorial' : ''}`,
    style: {'--case-cover-fit': item.coverFit},
    target: item.external ? "_blank" : undefined,
    rel: item.external ? "noopener noreferrer" : undefined,
    key: item.slug
  }, /*#__PURE__*/React.createElement("figure", {
    className: "work-card-media"
  }, item.image ? item.scrollShowcase || item.previewVideo ? /*#__PURE__*/React.createElement(ProjectScreen, {
    item: item,
    image: item.previewVideo || item.image,
    active: category.id === active.id,
    alt: `${item.title} - podgląd strony internetowej w mockupie MacBooka`
  }) : /*#__PURE__*/React.createElement("img", {
    src: item.image,
    alt: item.imageAlt || `${item.title} - podgląd realizacji KTB Media`,
    loading: "lazy",
    decoding: "async"
  }) : /*#__PURE__*/React.createElement("span", {
    className: "work-card-placeholder",
    "aria-hidden": "true"
  })), /*#__PURE__*/React.createElement("div", {
    className: "work-card-copy"
  }, /*#__PURE__*/React.createElement("div", {
    className: "work-card-meta mono"
  }, /*#__PURE__*/React.createElement("span", null, item.subtitle || category.label), item.year && /*#__PURE__*/React.createElement("span", null, item.year)), /*#__PURE__*/React.createElement("h3", null, item.title), /*#__PURE__*/React.createElement("p", null, item.description), /*#__PURE__*/React.createElement("div", {
    className: "work-card-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "work-card-tags"
  }, (item.scope || []).slice(0, 3).map(tag => /*#__PURE__*/React.createElement("span", {
    key: tag
  }, tag))), /*#__PURE__*/React.createElement("span", {
    className: "work-card-link",
    "aria-hidden": "true"
  }, lang === 'pl' ? 'Zobacz' : 'View', " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 12
  })))))))))));
}
function CaseChart({
  data,
  lang
}) {
  const [hover, setHover] = useState(null);
  if (!data || !Array.isArray(data.before) || !Array.isArray(data.after)) return null;
  const before = data.before.map((v, i) => ({
    v,
    series: lang === 'pl' ? 'Przed' : 'Before',
    i
  }));
  const after = data.after.map((v, i) => ({
    v,
    series: lang === 'pl' ? 'Po' : 'After',
    i
  }));
  const values = before.concat(after).map(p => p.v);
  const max = Math.max(...values);
  const min = Math.min(0, ...values);
  const width = 720;
  const height = 320;
  const pad = {
    l: 58,
    r: 28,
    t: 32,
    b: 46
  };
  const x = (i, len) => pad.l + i * ((width - pad.l - pad.r) / Math.max(1, len - 1));
  const y = v => height - pad.b - (v - min) * ((height - pad.t - pad.b) / Math.max(1, max - min));
  const pathFor = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.i, pts.length).toFixed(1)} ${y(p.v).toFixed(1)}`).join(' ');
  const firstBefore = before[0] ? before[0].v : 0;
  const bestAfter = Math.max(...after.map(p => p.v));
  const growth = firstBefore ? Math.round((bestAfter - firstBefore) / firstBefore * 100) : 0;
  const ticks = [0, .25, .5, .75, 1].map(t => Math.round(min + (max - min) * t));
  return /*#__PURE__*/React.createElement("div", {
    className: "case-chart-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-chart-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-chart-label mono"
  }, data.label), /*#__PURE__*/React.createElement("div", {
    className: "case-chart-legend mono"
  }, /*#__PURE__*/React.createElement("span", {
    className: "before"
  }, lang === 'pl' ? 'Przed' : 'Before'), /*#__PURE__*/React.createElement("span", {
    className: "after"
  }, lang === 'pl' ? 'Po' : 'After'))), /*#__PURE__*/React.createElement("svg", {
    className: "case-chart-svg",
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
    "aria-label": `${data.label}: ${lang === 'pl' ? 'porównanie przed i po' : 'before and after comparison'}`
  }, ticks.map((tick, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("line", {
    x1: pad.l,
    x2: width - pad.r,
    y1: y(tick),
    y2: y(tick),
    className: "case-chart-grid"
  }), /*#__PURE__*/React.createElement("text", {
    x: 10,
    y: y(tick) + 4,
    className: "case-chart-axis"
  }, tick))), /*#__PURE__*/React.createElement("path", {
    d: pathFor(before),
    className: "case-chart-line case-chart-line-before"
  }), /*#__PURE__*/React.createElement("path", {
    d: pathFor(after),
    className: "case-chart-line case-chart-line-after"
  }), before.concat(after).map((p, idx) => /*#__PURE__*/React.createElement("circle", {
    key: idx,
    cx: x(p.i, p.series === (lang === 'pl' ? 'Przed' : 'Before') ? before.length : after.length),
    cy: y(p.v),
    r: hover === idx ? 7 : 4,
    className: p.series === (lang === 'pl' ? 'Przed' : 'Before') ? 'case-chart-dot before' : 'case-chart-dot after',
    onMouseEnter: () => setHover(idx),
    onMouseLeave: () => setHover(null)
  })), hover != null && (() => {
    const all = before.concat(after);
    const p = all[hover];
    const len = p.series === (lang === 'pl' ? 'Przed' : 'Before') ? before.length : after.length;
    const hx = x(p.i, len);
    const hy = y(p.v);
    return /*#__PURE__*/React.createElement("g", {
      className: "case-chart-tip"
    }, /*#__PURE__*/React.createElement("rect", {
      x: Math.min(width - 170, Math.max(70, hx - 70)),
      y: Math.max(12, hy - 54),
      width: "150",
      height: "38",
      rx: "4"
    }), /*#__PURE__*/React.createElement("text", {
      x: Math.min(width - 158, Math.max(82, hx - 58)),
      y: Math.max(36, hy - 31)
    }, `${p.series}: ${p.v} ${data.unit || ''}`));
  })()), /*#__PURE__*/React.createElement("div", {
    className: "case-chart-mobile"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, lang === 'pl' ? 'Przed' : 'Before'), /*#__PURE__*/React.createElement("strong", null, firstBefore, " ", data.unit || '')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, lang === 'pl' ? 'Najlepszy wynik po' : 'Best after'), /*#__PURE__*/React.createElement("strong", null, bestAfter, " ", data.unit || '')), /*#__PURE__*/React.createElement("div", {
    className: "case-chart-growth"
  }, "+", growth, "%")));
}
function LandingPage({ lang, config }) {
  if (config.marine && window.KTBMarine) {
    const cases = (config.cases || []).map(slug => getMarketingCases(lang).find(item => item.slug === slug)).filter(Boolean);
    return React.createElement('div', { dangerouslySetInnerHTML: { __html: window.KTBMarine.render(config, lang, cases) } });
  }
  const portfolio = COPY[lang].portfolio || {};
  const cases = (config.cases || []).map(slug => getMarketingCases(lang).find(item => item.slug === slug)).filter(Boolean);
  const faqs = (config.faq || []).map(item => Array.isArray(item) ? {
    q: item[0],
    a: item[1]
  } : item).filter(item => item && item.q && item.a);
  return /*#__PURE__*/React.createElement("article", {
    className: "landing-page"
  }, /*#__PURE__*/React.createElement("header", {
    className: "landing-hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container landing-hero-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label reveal"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), lang === 'pl' ? ' Usługi marketingowe' : ' Marketing services'), /*#__PURE__*/React.createElement("h1", {
    className: `display landing-title reveal ${config.hero.h1.length > 36 ? 'is-long' : ''}`
  }, config.hero.h1), /*#__PURE__*/React.createElement("p", {
    className: "landing-lede reveal"
  }, config.hero.lead), /*#__PURE__*/React.createElement("div", {
    className: "landing-cta-row reveal"
  }, /*#__PURE__*/React.createElement(SmartLink, {
    to: "/kontakt",
    className: "btn"
  }, lang === 'pl' ? 'Darmowa wycena' : 'Free quote', " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 12
  })), /*#__PURE__*/React.createElement(SmartLink, {
    to: "/realizacje",
    className: "btn-ghost"
  }, lang === 'pl' ? 'Zobacz realizacje' : 'See work', " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 12
  }))))), (config.context || []).length > 0 && /*#__PURE__*/React.createElement("section", {
    className: "section landing-context"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container landing-context-inner reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", lang === 'pl' ? 'Podejście' : 'Approach'), (config.context || []).map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i
  }, p)))), /*#__PURE__*/React.createElement("section", {
    className: "section landing-why"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", lang === 'pl' ? 'Dlaczego my' : 'Why us'), /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, lang === 'pl' ? 'Marketing, który ma ' : 'Marketing with ', /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, lang === 'pl' ? 'sens.' : 'substance.'))), /*#__PURE__*/React.createElement("div", {
    className: "landing-feature-grid"
  }, (config.why || []).map((item, i) => /*#__PURE__*/React.createElement("div", {
    className: "landing-feature reveal",
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("p", null, item)))))), /*#__PURE__*/React.createElement("section", {
    className: "section landing-services"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", lang === 'pl' ? 'Zakres' : 'Scope'), /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, config.servicesHeading || /*#__PURE__*/React.createElement(React.Fragment, null, lang === 'pl' ? 'Jak możemy wesprzeć ' : 'How we can support ', /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, lang === 'pl' ? 'Twoją firmę?' : 'your business')))), /*#__PURE__*/React.createElement("ul", {
    className: "landing-service-list reveal"
  }, (config.services || []).map((item, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, String(i + 1).padStart(2, '0')), item))))), cases.length > 0 && /*#__PURE__*/React.createElement("section", {
    className: "section landing-cases"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " Case study"), /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, lang === 'pl' ? 'Podobne ' : 'Related ', /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, lang === 'pl' ? 'realizacje.' : 'work.'))), /*#__PURE__*/React.createElement("div", {
    className: "landing-case-grid"
  }, cases.map(item => /*#__PURE__*/React.createElement(SmartLink, {
    to: `/realizacje/${item.slug}`,
    className: "landing-case reveal",
    key: item.slug
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, item.tag), /*#__PURE__*/React.createElement("strong", null, item.title1, " ", item.titleIt), /*#__PURE__*/React.createElement("p", null, item.brief)))))), /*#__PURE__*/React.createElement("section", {
    className: "section landing-faq"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " FAQ"), /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, lang === 'pl' ? 'Pytania przed ' : 'Questions before ', /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, lang === 'pl' ? 'startem.' : 'starting.'))), /*#__PURE__*/React.createElement("div", {
    className: "landing-faq-list"
  }, faqs.map((item, i) => /*#__PURE__*/React.createElement("details", {
    className: "landing-faq-item reveal",
    key: i
  }, /*#__PURE__*/React.createElement("summary", null, item.q), /*#__PURE__*/React.createElement("p", null, item.a)))))), (config.related || []).length > 0 && /*#__PURE__*/React.createElement("section", {
    className: "section landing-related"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label reveal"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", lang === 'pl' ? 'Powiązane strony' : 'Related pages'), /*#__PURE__*/React.createElement("nav", {
    className: "landing-related-links reveal",
    "aria-label": lang === 'pl' ? 'Powiązane usługi i lokalizacje' : 'Related services and locations'
  }, config.related.map(relatedItem => /*#__PURE__*/React.createElement(SmartLink, {
    to: relatedItem.href,
    key: relatedItem.href
  }, relatedItem.label, " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 11
  })))))), /*#__PURE__*/React.createElement("section", {
    className: "landing-final-cta"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container landing-final-inner"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "display"
  }, lang === 'pl' ? 'Sprawdźmy, co ' : 'Let us check what ', /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, lang === 'pl' ? 'ma sens.' : 'makes sense.')), /*#__PURE__*/React.createElement(SmartLink, {
    to: "/kontakt",
    className: "btn"
  }, lang === 'pl' ? 'Darmowa wycena' : 'Free quote', " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 12
  })))));
}
function CaseRelatedLinks({ lang, links = [] }) {
  const visible = links.filter(link => portfolioLinkVisible(link.href));
  if (!visible.length) return null;
  return React.createElement('section', {className: 'case-notes reveal'},
    React.createElement('h2', {className: 'case-block-label mono'}, lang === 'pl' ? 'Powiązane usługi i poradniki' : 'Related services and guides'),
    React.createElement('ul', {className: 'case-notes-list'}, visible.map(link =>
      React.createElement('li', {key: link.href}, React.createElement(SmartLink, {to: link.href}, link.label)))));
}
function editorialCountFormat(raw, lang) {
  const match = String(raw).match(/^([+-]?)(\d(?:[\d\s\u00a0\u202f.,]*\d)?)(\s*(?:mln|[kKmM])?[%×x]?)$/);
  if (!match) return null;
  const decimal = lang === 'pl' ? ',' : '.';
  const number = match[2].replace(/[\s\u00a0\u202f]/g, '');
  const normalized = lang === 'pl' ? number.replace(',', '.') : number.replace(/,/g, '');
  if (!/^\d+(?:\.\d+)?$/.test(normalized)) return null;
  const target = Number(normalized);
  if (!Number.isFinite(target)) return null;
  const decimals = number.includes(decimal) ? number.split(decimal)[1].length : 0;
  const grouped = lang === 'pl' ? /\s/.test(match[2]) : match[2].includes(',');
  const formatter = new Intl.NumberFormat(lang === 'pl' ? 'pl-PL' : 'en-GB', {
    useGrouping: grouped, minimumFractionDigits: decimals, maximumFractionDigits: decimals
  });
  return {target, start: /[×x]$/.test(match[3]) ? Math.min(1, target) : 0,
    format: value => match[1] + formatter.format(value) + match[3]};
}
function EditorialValue({value, className = ''}) {
  // The exact CMS value stays readable in HTML and by assistive technology.
  return React.createElement('strong', {className: `case-value ${className}`.trim(), 'data-case-count': String(value)},
    React.createElement('span', {className: 'case-value-final'}, value),
    React.createElement('span', {className: 'case-value-visual', 'aria-hidden': 'true'}));
}
function useEditorialMotion(ref, slug, lang) {
  React.useLayoutEffect(() => {
    const root = ref.current;
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!root || motion?.matches || !window.IntersectionObserver || !window.requestAnimationFrame) return;
    const targets = [...root.querySelectorAll('[data-case-motion]')];
    const frames = new Set();
    const activeValues = new Set();
    let stopped = false;
    const count = (element, delay) => {
      const parsed = editorialCountFormat(element.dataset.caseCount, lang);
      if (!parsed || activeValues.has(element)) return;
      activeValues.add(element);
      const visual = element.querySelector('.case-value-visual');
      element.classList.add('is-counting');
      element.dataset.caseCountState = 'running';
      visual.textContent = parsed.format(parsed.start);
      const start = performance.now() + delay;
      const duration = element.closest('.editorial-primary') ? 1500 : 1250;
      const tick = now => {
        if (stopped) return;
        const progress = Math.max(0, Math.min(1, (now - start) / duration));
        if (progress < 1) {
          visual.textContent = parsed.format(parsed.start + (parsed.target - parsed.start) * (1 - Math.pow(1 - progress, 3)));
          queue(tick);
        } else {
          visual.textContent = '';
          element.classList.remove('is-counting');
          element.dataset.caseCountState = 'done';
        }
      };
      queue(tick);
    };
    const queue = callback => {
      const frame = requestAnimationFrame(now => { frames.delete(frame); callback(now); });
      frames.add(frame);
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || stopped) return;
        const element = entry.target;
        observer.unobserve(element);
        element.classList.add('is-visible');
        const delay = parseFloat(element.style.getPropertyValue('--case-delay')) || 0;
        element.querySelectorAll('[data-case-count]').forEach(value => count(value, delay));
      });
    }, {threshold: 0.12, rootMargin: '0px 0px -24px 0px'});
    const finish = () => {
      stopped = true;
      observer.disconnect();
      frames.forEach(frame => cancelAnimationFrame(frame));
      frames.clear();
      activeValues.forEach(element => {
        element.classList.remove('is-counting');
        element.dataset.caseCountState = 'done';
        element.querySelector('.case-value-visual').textContent = '';
      });
      root.classList.remove('case-motion-ready');
      targets.forEach(element => element.classList.add('is-visible'));
    };
    const onMotion = event => { if (event.matches) finish(); };
    targets.forEach(element => element.classList.remove('is-visible'));
    root.classList.add('case-motion-ready');
    targets.forEach(element => observer.observe(element));
    motion?.addEventListener?.('change', onMotion);
    return () => { finish(); motion?.removeEventListener?.('change', onMotion); };
  }, [slug, lang]);
}
function EditorialCasePage({lang, item}) {
  const h = React.createElement;
  const motionRef = useRef(null);
  useEditorialMotion(motionRef, item.slug, lang);
  const story = item.editorial;
  const metric = story.heroMetric;
  const comparison = story.comparison;
  const items = getMarketingCases(lang);
  const next = items[(items.findIndex(entry => entry.slug === item.slug) + 1) % items.length];
  const en = lang === 'en';
  const cover = item.coverImage || (item.images || [])[1] || (item.images || [])[0];
  const coverAlt = (item.imageAlts || [])[(item.images || []).indexOf(cover)] || `${item.title1} ${item.titleIt}`;
  const number = value => Number(value).toLocaleString(en ? 'en-GB' : 'pl-PL');
  const max = comparison ? Math.max(comparison.beforeValue, comparison.afterValue, 1) : 1;
  return h('article', {ref: motionRef, className: 'editorial-case', style: {'--case-cover-fit': story.coverFit === 'contain' ? 'contain' : 'cover'}}, h('div', {className: 'container'},
    h(SmartLink, {to: '/realizacje', className: 'case-back mono'}, h(ArrowBackIcon, {size: 14}), en ? 'All work' : 'Wszystkie realizacje'),
    h('header', {className: `editorial-hero${cover ? '' : ' is-text-only'}`},
      h('div', {className: 'editorial-hero-copy'},
        h('div', {className: 'editorial-meta mono'}, h('span', null, 'Case study / ' + item.num), h('span', null, item.year)),
        h('h1', {className: `display${item.title1.length > 10 ? ' editorial-title-long' : ''}`}, item.title1, ' ', h('span', {className: 'it'}, item.titleIt)),
        h('p', {className: 'editorial-headline serif-italic'}, story.headline),
        h('p', {className: 'editorial-brief'}, item.brief),
        h('div', {className: 'editorial-tags', 'aria-label': en ? 'Project scope' : 'Zakres projektu'},
          (item.scope || []).map((tag, index) => h('span', {key: tag, 'data-case-motion': '', style: {'--case-delay': `${Math.min(index * 55, 275)}ms`}}, tag)))),
      cover && h('figure', {className: 'editorial-hero-media', 'data-case-motion': 'media'},
        h('img', {src: cover, alt: coverAlt, width: 1600, height: 1200, fetchPriority: 'high', decoding: 'async'}),
        story.photoCredit && h('figcaption', null, story.photoCredit,
          /^https?:\/\//.test(story.photoSourceUrl || '') && h(React.Fragment, null, ' · ', h('a', {href: story.photoSourceUrl, target: '_blank', rel: 'noopener noreferrer'}, en ? 'Photo source' : 'Źródło zdjęcia')),
          /^https?:\/\//.test(story.photoLicenseUrl || '') && h(React.Fragment, null, ' · ', h('a', {href: story.photoLicenseUrl, target: '_blank', rel: 'noopener noreferrer'}, en ? 'Licence' : 'Licencja'))))),
    h('section', {className: 'editorial-outcomes', 'aria-label': en ? 'Selected results' : 'Wybrane wyniki'},
      h('div', {className: `editorial-primary${String(metric.value).length > 8 ? ' editorial-primary-long' : ''}`, 'data-case-motion': ''},
        h('span', {className: 'mono'}, story.outcomeLabel || (en ? 'The project in numbers' : 'Projekt w liczbach')),
        h(EditorialValue, {value: metric.value}), h('p', null, metric.label), h('small', null, metric.context)),
      h('div', {className: 'editorial-stats'}, (item.results || []).map((result, index) =>
        h('div', {className: 'editorial-stat', key: index, 'data-case-motion': '', style: {'--case-delay': `${index * 80}ms`}}, h(EditorialValue, {value: result.v}), h('p', null, result.k), result.context && h('small', null, result.context))))),
    h('section', {className: 'editorial-intro'},
      h('div', {'data-case-motion': ''}, h('h2', {className: 'mono'}, en ? '01 / The challenge' : '01 / Wyzwanie'), h('p', null, item.challenge)),
      h('div', {'data-case-motion': '', style: {'--case-delay': '90ms'}}, h('h2', {className: 'mono'}, en ? '02 / Our approach' : '02 / Podejście'), h('p', null, item.solution))),
    h('div', {className: 'editorial-chapters'}, (story.chapters || []).map((chapter, index) =>
      h('section', {className: `editorial-chapter${index % 2 ? ' is-reversed' : ''}${chapter.image ? '' : ' is-text-only'}`, key: index},
        chapter.image && h('figure', {'data-case-motion': 'media'}, h('a', {href: chapter.image, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${en ? 'Enlarge image' : 'Powiększ obraz'}: ${chapter.title}`},
          h('img', {src: chapter.image, alt: chapter.imageAlt || chapter.title, width: 1600, height: 1000, loading: 'lazy', decoding: 'async'}), h('span', {className: 'editorial-image-zoom mono'}, en ? 'Enlarge ↗' : 'Powiększ ↗')),
          chapter.caption && h('figcaption', null, chapter.caption)),
        h('div', {className: 'editorial-chapter-copy', 'data-case-motion': '', style: {'--case-delay': '90ms'}}, h('span', {className: 'mono'}, `${String(index + 3).padStart(2, '0')} / ${en ? 'In practice' : 'W praktyce'}`),
          h('h2', {className: 'display'}, chapter.title), h('p', null, chapter.text))))),
    comparison && h('section', {className: 'editorial-comparison'},
      h('div', {className: 'editorial-comparison-copy', 'data-case-motion': ''}, h('span', {className: 'mono'}, en ? 'A closer look at the data' : 'Bliżej danych'),
        h('h2', {className: 'display'}, comparison.title), h(EditorialValue, {className: 'editorial-change', value: comparison.change}), h('p', null, comparison.metric)),
      h('div', {className: 'editorial-bars'}, [{label: comparison.beforeLabel, value: comparison.beforeValue}, {label: comparison.afterLabel, value: comparison.afterValue}].map((entry, index) =>
        h('div', {className: `editorial-bar${index ? ' is-after' : ''}`, key: index, 'data-case-motion': '', style: {'--case-delay': `${index * 120}ms`}}, h('div', {className: 'editorial-bar-caption'}, h('span', null, entry.label), h(EditorialValue, {value: number(entry.value)})),
          h('div', {className: 'editorial-bar-track', 'aria-hidden': 'true'}, h('span', {style: {width: `${entry.value / max * 100}%`}})))))),
    (item.deliverables || []).length > 0 && h('section', {className: 'editorial-deliverables'},
      h('h2', {className: 'mono', 'data-case-motion': ''}, en ? 'What we made' : 'Co powstało'),
      h('ul', null, item.deliverables.map((text, index) => h('li', {key: index, 'data-case-motion': '', style: {'--case-delay': `${Math.min(index * 65, 325)}ms`}}, h('span', {className: 'mono'}, String(index + 1).padStart(2, '0')), text)))),
    h(CaseRelatedLinks, {lang, links: item.relatedLinks}),
    h('section', {className: 'editorial-cta', 'data-case-motion': ''}, h('div', null, h('span', {className: 'mono'}, en ? 'Your next chapter' : 'Kolejny rozdział?'),
      h('h2', {className: 'display'}, en ? 'Your brand.' : 'Twoja marka.', h('br'), h('span', {className: 'it'}, en ? 'Our next project.' : 'Nasz następny projekt.'))),
      h(SmartLink, {to: '/kontakt', className: 'btn'}, en ? 'Let’s talk' : 'Porozmawiajmy', h(ArrowIcon, {size: 18}))),
    next && h(SmartLink, {to: `/realizacje/${next.slug}`, className: 'case-next'},
      h('span', {className: 'case-next-label mono'}, en ? 'Next project' : 'Następny projekt'),
      h('div', {className: 'case-next-title'}, next.title1, ' ', h('span', {className: 'it'}, next.titleIt), ' ', h(ArrowIcon, {size: 28})))));
}
function CasePage({
  lang,
  slug
}) {
  const p = COPY[lang].portfolio;
  const item = getMarketingCases(lang).find(x => x.slug === slug);
  if (!item) {
    return /*#__PURE__*/React.createElement("section", {
      className: "section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "container",
      style: {
        textAlign: 'center',
        padding: '80px 0'
      }
    }, /*#__PURE__*/React.createElement("h2", {
      className: "display",
      style: {
        fontSize: '48px',
        marginBottom: 24
      }
    }, "404"), /*#__PURE__*/React.createElement("p", {
      style: {
        marginBottom: 32
      }
    }, lang === 'pl' ? 'Nie znaleziono projektu.' : 'Project not found.'), /*#__PURE__*/React.createElement(SmartLink, {
      to: "/realizacje",
      className: "btn"
    }, lang === 'pl' ? 'Wróć do realizacji' : 'Back to work')));
  }
  if (item.editorial?.heroMetric) return React.createElement(EditorialCasePage, {lang, item});
  const t = lang === 'pl' ? {
    back: 'Wszystkie realizacje',
    challenge: 'Wyzwanie',
    solution: 'Podejście',
    results: 'Rezultaty',
    scope: 'Zakres projektu',
    duration: 'Czas trwania',
    timeline: 'Przebieg projektu',
    notes: 'Notatki z procesu',
    deliverables: 'Co powstało',
    palette: 'Paleta',
    nextCase: 'Następny projekt'
  } : {
    back: 'All work',
    challenge: 'Challenge',
    solution: 'Approach',
    results: 'Results',
    scope: 'Project scope',
    duration: 'Duration',
    timeline: 'Project timeline',
    notes: 'Process notes',
    deliverables: 'What we made',
    palette: 'Palette',
    nextCase: 'Next project'
  };
  const visibleItems = getMarketingCases(lang);
  const idx = visibleItems.findIndex(x => x.slug === slug);
  const next = visibleItems[(idx + 1) % visibleItems.length];
  const sourceImages = item.images || [];
  const coverImage = item.coverImage || sourceImages[1] || sourceImages[0];
  const images = coverImage ? [coverImage].concat(sourceImages.filter(src => src !== coverImage)) : sourceImages;
  return /*#__PURE__*/React.createElement("article", {
    className: "case-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement(SmartLink, {
    to: "/realizacje",
    className: "case-back mono"
  }, /*#__PURE__*/React.createElement(ArrowBackIcon, {
    size: 14
  }), " ", t.back), /*#__PURE__*/React.createElement("header", {
    className: "case-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-meta mono"
  }, /*#__PURE__*/React.createElement("span", null, item.num), /*#__PURE__*/React.createElement("span", {
    className: "dot-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, item.tag), /*#__PURE__*/React.createElement("span", {
    className: "dot-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, item.year)), /*#__PURE__*/React.createElement("h1", {
    className: "display case-title"
  }, item.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, item.titleIt)), /*#__PURE__*/React.createElement("p", {
    className: "case-brief"
  }, item.brief), /*#__PURE__*/React.createElement("div", {
    className: "case-palette-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-palette-label mono"
  }, t.palette), /*#__PURE__*/React.createElement("div", {
    className: "case-palette"
  }, (item.palette || []).map((c, j) => /*#__PURE__*/React.createElement("div", {
    className: "swatch",
    key: j
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: c
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "hex mono"
  }, c)))))), images.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "case-images-grid reveal"
  }, images.map((src, j) => /*#__PURE__*/React.createElement("div", {
    className: `case-image-card case-image-${j}`,
    key: j,
    style: {
      '--accent-1': (item.palette || [])[0] || '#a8b89a'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: Array.isArray(item.imageAlts) && sourceImages.indexOf(src) >= 0 && item.imageAlts[sourceImages.indexOf(src)] ? item.imageAlts[sourceImages.indexOf(src)] : item.imageAlts && item.imageAlts[src] ? item.imageAlts[src] : `${item.title1} ${item.titleIt || ''} - materiał z realizacji ${j + 1}`,
    loading: j === 0 ? "eager" : "lazy",
    decoding: "async",
    fetchPriority: j === 0 ? "high" : "auto",
    onError: e => {
      e.target.style.display = 'none';
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "case-image-num"
  }, String(j + 1).padStart(2, '0'), " / ", String(images.length).padStart(2, '0'))))), (item.duration || item.scope) && /*#__PURE__*/React.createElement("section", {
    className: "case-scope-row reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-scope-duration"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, t.duration), /*#__PURE__*/React.createElement("strong", null, item.duration)), /*#__PURE__*/React.createElement("div", {
    className: "case-scope-tags",
    "aria-label": t.scope
  }, (item.scope || []).map((tag, j) => /*#__PURE__*/React.createElement("span", {
    className: "case-scope-tag mono",
    key: j
  }, tag)))), item.deliverables && item.deliverables.length > 0 && /*#__PURE__*/React.createElement("section", {
    className: "case-deliverables reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, t.deliverables), /*#__PURE__*/React.createElement("ul", {
    className: "case-deliverables-list"
  }, item.deliverables.map((deliverable, j) => /*#__PURE__*/React.createElement("li", {
    key: j
  }, /*#__PURE__*/React.createElement("span", {
    className: "case-deliverables-num mono"
  }, String(j + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", null, deliverable))))), /*#__PURE__*/React.createElement("div", {
    className: "case-grid"
  }, /*#__PURE__*/React.createElement("section", {
    className: "case-block reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, t.challenge), /*#__PURE__*/React.createElement("p", {
    className: "case-block-body"
  }, item.challenge)), /*#__PURE__*/React.createElement("section", {
    className: "case-block reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, t.solution), /*#__PURE__*/React.createElement("p", {
    className: "case-block-body"
  }, item.solution))), item.timeline && item.timeline.length > 0 && /*#__PURE__*/React.createElement("section", {
    className: "case-timeline-section reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, t.timeline), /*#__PURE__*/React.createElement("ol", {
    className: "case-timeline"
  }, item.timeline.map((phase, j) => /*#__PURE__*/React.createElement("li", {
    className: "case-timeline-item",
    key: j
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-timeline-num mono"
  }, String(j + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", null, phase.phase), /*#__PURE__*/React.createElement("div", {
    className: "case-timeline-duration mono"
  }, phase.duration), /*#__PURE__*/React.createElement("p", null, phase.description)))))), /*#__PURE__*/React.createElement("section", {
    className: "case-results reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, t.results), /*#__PURE__*/React.createElement("div", {
    className: "case-results-grid"
  }, (item.results || []).map((r, j) => /*#__PURE__*/React.createElement("div", {
    className: "case-result",
    key: j
  }, /*#__PURE__*/React.createElement(AnimatedValue, {
    value: r.v,
    className: "case-result-v",
    duration: 1800
  }), /*#__PURE__*/React.createElement("div", {
    className: "case-result-k mono"
  }, r.k))))), /*#__PURE__*/React.createElement(CaseChart, {
    data: item.chartData,
    lang: lang
  })), item.notes && item.notes.length > 0 && /*#__PURE__*/React.createElement("section", {
    className: "case-notes reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, t.notes), /*#__PURE__*/React.createElement("ul", {
    className: "case-notes-list"
  }, item.notes.map((n, j) => /*#__PURE__*/React.createElement("li", {
    key: j
  }, n)))), React.createElement(CaseRelatedLinks, {lang, links: item.relatedLinks}), /*#__PURE__*/React.createElement(SmartLink, {
    to: `/realizacje/${next.slug}`,
    className: "case-next reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-next-label mono"
  }, t.nextCase), /*#__PURE__*/React.createElement("div", {
    className: "case-next-title"
  }, next.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, next.titleIt), " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 28
  }))));
}
function getProjectDevice(item, image) {
  if (item.device) return item.device;
  if (/digital-(?:mt-|serwisplus-m2|gt-artykul)/.test(image)) return 'phone';
  return 'laptop';
}
function ProjectScreen({
  item,
  image,
  alt,
  eager,
  active = true
}) {
  const device = getProjectDevice(item, image);
  const isVideo = /\.(?:m4v|mp4|webm)(?:\?|$)/i.test(image);
  const scrolling = Boolean(item.scrollShowcase && device === 'laptop' && !isVideo);
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return /*#__PURE__*/React.createElement("div", {
    className: `project-device project-device-${device} ${scrolling ? 'is-scrolling' : ''}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "project-device-screen"
  }, isVideo ? /*#__PURE__*/React.createElement("video", {
    src: active ? image : undefined,
    poster: item.coverImage,
    autoPlay: active && !reduceMotion,
    controls: active && reduceMotion,
    muted: true,
    loop: true,
    playsInline: true,
    preload: eager ? "metadata" : "none",
    "aria-label": alt
  }) : /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: alt,
    loading: eager ? "eager" : "lazy",
    decoding: "async"
  })));
}
function DigitalCasePage({
  lang,
  slug
}) {
  const items = getDigitalCases(lang);
  const item = items.find(entry => entry.slug === slug);
  if (!item) return /*#__PURE__*/React.createElement(NotFoundPage, {
    lang: lang
  });
  const routableItems = items.filter(entry => !entry.externalUrl);
  const index = routableItems.findIndex(entry => entry.slug === slug);
  const next = routableItems[(index + 1) % routableItems.length];
  const heroDevice = getProjectDevice(item, item.images[0]);
  const labels = lang === 'pl' ? {
    back: 'Wszystkie realizacje',
    scope: 'Zakres projektu',
    problem: 'Punkt wyjścia',
    solution: 'Co zbudowaliśmy',
    features: 'Najważniejsze elementy',
    gallery: 'Projekt w praktyce',
    next: 'Następny projekt'
  } : {
    back: 'All work',
    scope: 'Project scope',
    problem: 'Starting point',
    solution: 'What we built',
    features: 'Core elements',
    gallery: 'The project in practice',
    next: 'Next project'
  };
  return /*#__PURE__*/React.createElement("article", {
    className: "digital-case-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement(SmartLink, {
    to: "/realizacje",
    className: "case-back mono"
  }, /*#__PURE__*/React.createElement(ArrowBackIcon, {
    size: 14
  }), " ", labels.back), /*#__PURE__*/React.createElement("header", {
    className: "digital-case-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-meta mono"
  }, /*#__PURE__*/React.createElement("span", null, item.type), /*#__PURE__*/React.createElement("span", {
    className: "dot-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, item.year)), /*#__PURE__*/React.createElement("h1", {
    className: "display"
  }, item.title), /*#__PURE__*/React.createElement("p", {
    className: "digital-case-lead serif-italic"
  }, item.subtitle), /*#__PURE__*/React.createElement("p", {
    className: "digital-case-intro"
  }, item.brief)), /*#__PURE__*/React.createElement("figure", {
    className: `digital-case-hero digital-case-hero-${heroDevice} reveal`
  }, /*#__PURE__*/React.createElement(ProjectScreen, {
    item: item,
    image: item.images[0],
    alt: `${item.title} - główny widok ${item.type}`,
    eager: true
  })), /*#__PURE__*/React.createElement("section", {
    className: "digital-case-scope reveal",
    "aria-label": labels.scope
  }, /*#__PURE__*/React.createElement("span", {
    className: "case-block-label mono"
  }, labels.scope), /*#__PURE__*/React.createElement("div", null, item.scope.map(tag => /*#__PURE__*/React.createElement("span", {
    key: tag
  }, tag)))), /*#__PURE__*/React.createElement("div", {
    className: "digital-case-story"
  }, /*#__PURE__*/React.createElement("section", {
    className: "reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, labels.problem), /*#__PURE__*/React.createElement("p", null, item.problem)), /*#__PURE__*/React.createElement("section", {
    className: "reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, labels.solution), /*#__PURE__*/React.createElement("p", null, item.solution))), /*#__PURE__*/React.createElement("section", {
    className: "digital-case-features reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, labels.features), /*#__PURE__*/React.createElement("ul", null, item.features.map((feature, featureIndex) => /*#__PURE__*/React.createElement("li", {
    key: feature
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, String(featureIndex + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("strong", null, feature))))), /*#__PURE__*/React.createElement("section", {
    className: "digital-case-gallery"
  }, /*#__PURE__*/React.createElement("header", {
    className: "digital-gallery-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, labels.gallery), /*#__PURE__*/React.createElement("h2", {
    className: "display"
  }, lang === 'pl' ? 'Pełne ekrany, ' : 'Full screens, ', /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, lang === 'pl' ? 'bez przypadkowych wycinków.' : 'without accidental crops.'))), /*#__PURE__*/React.createElement("div", {
    className: `digital-gallery-grid digital-gallery-grid-${heroDevice}`
  }, item.images.slice(1).map((image, imageIndex) => {
    const device = getProjectDevice(item, image);
    return /*#__PURE__*/React.createElement("figure", {
      className: `project-shot project-shot-${device} reveal`,
      key: image
    }, /*#__PURE__*/React.createElement(ProjectScreen, {
      item: item,
      image: image,
      alt: `${item.title} - widok projektu ${imageIndex + 2}`
    }), /*#__PURE__*/React.createElement("figcaption", {
      className: "mono"
    }, String(imageIndex + 2).padStart(2, '0'), " / ", String(item.images.length).padStart(2, '0')));
  })), /*#__PURE__*/React.createElement(SmartLink, {
    to: `/realizacje/digital/${next.slug}`,
    className: "case-next reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-next-label mono"
  }, labels.next), /*#__PURE__*/React.createElement("div", {
    className: "case-next-title"
  }, next.title, " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 28
  }))))));
}
function FounderCard({
  m
}) {
  const hasPhotos = m.photo1 && m.photo2;
  return /*#__PURE__*/React.createElement(TiltBox, {
    className: `founder-card reveal ${hasPhotos ? 'has-photos' : ''}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "founder-avatar"
  }, hasPhotos ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("img", {
    src: m.photo1,
    alt: m.name,
    className: "founder-photo founder-photo-1",
    loading: "lazy",
    decoding: "async"
  }), /*#__PURE__*/React.createElement("img", {
    src: m.photo2,
    alt: m.name,
    className: "founder-photo founder-photo-2",
    loading: "lazy",
    decoding: "async"
  })) : /*#__PURE__*/React.createElement("span", null, m.init)), /*#__PURE__*/React.createElement("div", {
    className: "founder-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "founder-name"
  }, m.name), /*#__PURE__*/React.createElement("div", {
    className: "founder-role mono"
  }, m.role, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, m.roleIt)), m.bio && /*#__PURE__*/React.createElement("p", {
    className: "founder-bio"
  }, m.bio)));
}
function AboutPage({
  lang
}) {
  const a = COPY[lang].about;
  const t = COPY[lang].team;
  return /*#__PURE__*/React.createElement("article", {
    className: "about-page"
  }, /*#__PURE__*/React.createElement(PageHeader, {
    label: a.label,
    title: a.title1,
    titleIt: a.titleIt + (a.title2 ? ' ' + a.title2 : ''),
    lede: a.lede
  }), sectionEnabled(lang, 'about') && /*#__PURE__*/React.createElement("section", {
    className: "about-page-main section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "about-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "features reveal"
  }, a.features.map((f, i) => /*#__PURE__*/React.createElement("div", {
    className: "feature",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, f.k), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, f.t), /*#__PURE__*/React.createElement("div", {
    className: "d"
  }, f.d)))))), /*#__PURE__*/React.createElement("div", {
  className: "about-samurai reveal"
  }, /*#__PURE__*/React.createElement("img", {
    src: a.image || "/assets/statue-samurai.webp",
    alt: a.imageAlt || "",
    loading: "lazy",
    decoding: "async"
  }), /*#__PURE__*/React.createElement("div", {
    className: "quote"
  }, "\"", a.quote.split(a.quoteAccent).map((part, i, arr) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, part, i < arr.length - 1 && /*#__PURE__*/React.createElement("span", {
    className: "accent"
  }, a.quoteAccent))), "\""), /*#__PURE__*/React.createElement("div", {
    className: "cap"
  }, a.cap))))), /*#__PURE__*/React.createElement(AudienceBlocks, {
    lang: lang,
    extended: true
  }), sectionEnabled(lang, 'founders') && /*#__PURE__*/React.createElement("section", {
    className: "section founders-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", t.label), /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, t.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, t.titleIt))), /*#__PURE__*/React.createElement("p", {
    className: "serif-italic section-lede reveal"
  }, t.lede), /*#__PURE__*/React.createElement("div", {
    className: "founders-grid"
  }, t.items.map((m, i) => /*#__PURE__*/React.createElement(FounderCard, {
    m: m,
    key: i
  }))))));
}
function Blog({
  lang,
  hideHead
}) {
  if (!sectionEnabled(lang, 'blog')) return null;
  const b = COPY[lang].blog;
  return /*#__PURE__*/React.createElement("section", {
    id: "journal",
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, !hideHead && /*#__PURE__*/React.createElement("div", {
    className: "section-head reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", b.label), /*#__PURE__*/React.createElement("h2", {
    className: "display section-title"
  }, b.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, b.titleIt))), /*#__PURE__*/React.createElement("div", {
    className: "blog-grid"
  }, b.items.map((it, i) => /*#__PURE__*/React.createElement(SmartLink, {
    to: `/blog/${it.slug}`,
    className: "blog-card reveal",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: it.coverFit === 'contain' ? "blog-thumb blog-cover-full" : "blog-thumb"
  }, it.image ? /*#__PURE__*/React.createElement("img", {
    src: it.image,
    alt: it.imageAlt || it.title1,
    loading: "lazy",
    decoding: "async"
  }) : /*#__PURE__*/React.createElement("div", {
    className: `ph ${it.ph}`
  })), /*#__PURE__*/React.createElement("div", {
    className: "meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cat"
  }, it.cat), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, it.date)), /*#__PURE__*/React.createElement("div", {
    className: "title"
  }, it.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, it.titleIt)), it.lede && /*#__PURE__*/React.createElement("div", {
    className: "blog-lede"
  }, it.lede))))));
}
function CopyExample({label, text, lang}) {
  const h = React.createElement;
  const [status, setStatus] = useState('');
  const [enabled, setEnabled] = useState(false);
  useEffect(() => { setEnabled(true); }, []);
  if (!enabled) return null;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(lang === 'pl' ? 'Skopiowano' : 'Copied');
    } catch {
      setStatus(lang === 'pl' ? 'Zaznacz i skopiuj tekst powyżej.' : 'Select and copy the text above.');
    }
  };
  return h('div', {className:'journal-copy'},
    h('button', {type:'button', onClick:copy}, label),
    h('span', {role:'status'}, status));
}

function HoursDemo({lang}) {
  const h = React.createElement;
  const pl = lang === 'pl';
  const [day, setDay] = useState(1);
  const [start, setStart] = useState('10:00');
  const [enabled, setEnabled] = useState(false);
  useEffect(() => { setEnabled(true); }, []);
  const days = pl ? ['Poniedziałek','Wtorek','Środa','Czwartek','Piątek'] : ['Monday','Tuesday','Wednesday','Thursday','Friday'];
  const date = i => (11+i) + (pl ? ' stycznia' : ' January');
  const closed = start === 'closed';
  const hours = closed ? (pl ? 'Nieczynne' : 'Closed') : start + '–17:00';
  const labels = pl ? ['Strona główna', 'Kontakt', 'Nowe rezerwacje'] : ['Homepage', 'Contact', 'New bookings'];
  const preview = [
    date(day) + (closed ? (pl ? ' serwis jest zamknięty.' : ' — the garage is closed.') : (pl ? ' otwieramy o ' : ' — we open at ') + start + '.'),
    days[day] + ', ' + date(day) + ' · ' + hours,
    closed ? (pl ? 'Brak przyjęć tego dnia.' : 'No arrivals on this day.') : (pl ? 'Pierwsze możliwe przyjęcie o ' : 'Earliest possible arrival at ') + start + '.'
  ];
  return h('section', {className:'hours-demo', 'aria-label':pl?'Przykładowy panel serwisu':'Sample garage admin panel'},
    h('div', {className:'hours-demo-top'},
      h('strong', null, pl ? 'Grafik serwisu' : 'Garage schedule'),
      h('span', {className:'mono'}, pl ? 'Demo · I 2027' : 'Demo · Jan 2027')),
    h('div', {className:'hours-demo-fields'},
      h('label', null, pl ? 'Dzień zmiany' : 'Date',
        h('select', {disabled:!enabled,value:day,onChange:e=>setDay(Number(e.target.value))},
          days.map((name,i)=>h('option',{key:i,value:i},name + ', ' + date(i))))),
      h('label', null, pl ? 'Godzina otwarcia' : 'Opening time',
        h('select', {disabled:!enabled,value:start,onChange:e=>setStart(e.target.value)},
          ['08:00','09:00','10:00','11:00','12:00','closed'].map(time=>h('option',{key:time,value:time},time==='closed' ? (pl?'Nieczynne':'Closed') : time))))),
    h('dl', {'aria-live':'polite','aria-atomic':'true'},
      labels.map((label,i)=>h('div',{key:i},h('dt',null,label),h('dd',null,preview[i])))),
    h('div', {className:'hours-demo-note'},
      h('span', null, pl ? 'Podgląd przykładu. Niczego nie publikujesz.' : 'Preview only. Nothing is published.'),
      enabled && h('button', {type:'button', onClick:()=>{setDay(1); setStart('10:00');}},pl?'Przywróć przykład':'Reset example')),
    h('noscript', null, pl ? 'Do zmiany przykładu włącz JavaScript.' : 'Enable JavaScript to change this example.'));
}

function JournalTool({title, lang, children, reset, className}) {
  const h = React.createElement, pl = lang === 'pl';
  const [enabled, setEnabled] = useState(false);
  useEffect(() => { setEnabled(true); }, []);
  return h('section', {className:'hours-demo journal-tool ' + className, 'aria-label':title},
    h('div', {className:'hours-demo-top'}, h('strong', null, title),
      h('span', {className:'mono'}, pl ? 'Ćwiczenie' : 'Try it')),
    h('fieldset', {disabled:!enabled}, children),
    h('div', {className:'hours-demo-note'},
      h('span', null, enabled ? (pl ? 'Działa tylko w tej przeglądarce.' : 'Runs in this browser only.')
        : (pl ? 'Włącz JavaScript, aby zmienić przykład.' : 'Enable JavaScript to edit this example.')),
      enabled && h('button', {type:'button', onClick:reset}, pl ? 'Przywróć przykład' : 'Reset example')));
}

function BayCalculator({lang}) {
  const h = React.createElement, pl = lang === 'pl';
  const defaults = [['1800','1040','120','240'], ['800','350','70','120']];
  const [jobs, setJobs] = useState(defaults);
  const labels = pl ? ['Cena netto (zł)', 'Koszty zmienne (zł)', 'Pozyskanie zlecenia (zł)', 'Czas na stanowisku (min)']
    : ['Net sales (PLN)', 'Variable costs (PLN)', 'Acquisition cost (PLN)', 'Bay time (min)'];
  const money = new Intl.NumberFormat(pl ? 'pl-PL' : 'en-GB', {style:'currency',currency:'PLN'});
  const rates = jobs.map(fields => {
    const [price, costs, ads, duration] = fields.map(v => Number(v.trim().replace(',','.')));
    if (duration <= 0 || !fields.every(v => /^\d{1,9}([,.]\d{1,2})?$/.test(v.trim()))) return null;
    return Math.round((price - costs - ads) * 6000 / duration) / 100;
  });
  const [a,b] = rates;
  const result = rates.includes(null)
    ? (pl ? 'Wpisz nieujemne kwoty i czas większy od zera.' : 'Enter non-negative amounts and a time greater than zero.')
    : a === b ? (pl ? 'Obie usługi dają tyle samo na godzinę.' : 'Both jobs return the same amount per hour.')
    : (pl ? 'Usługa ' : 'Job ') + (a > b ? 'A' : 'B') +
      (pl ? ' daje o ' : ' returns ') + money.format(Math.abs(a-b)) + (pl ? ' więcej na godzinę.' : ' more per hour.');
  return h(JournalTool, {title:pl?'Wynik na godzinę stanowiska':'Return per bay hour', className:'bay-tool', lang, reset:()=>setJobs(defaults)},
    h('div', {className:'hours-demo-fields'}, jobs.map((values,i)=>
      h('fieldset', {key:i},
        h('legend', null, (pl?'Usługa ':'Job ') + (i?'B':'A')),
        values.map((value,j)=>h('label',{key:j},labels[j],
          h('input',{inputMode:'decimal', value, maxLength:12, autoComplete:'off',
            onChange:event=>{
              const next=jobs.map(row=>row.slice());
              next[i][j]=event.target.value;
              setJobs(next);
            }}))),
        h('output',null,rates[i] === null ? '—' : money.format(rates[i])+' / h')))),
    h('div',{className:'journal-result', role:'status'}, result));
}

function CampaignLinkBuilder({lang}) {
  const h = React.createElement, pl = lang === 'pl';
  const defaults = {url:pl?'https://example.com/jazda-probna/':'https://example.com/test-drive/',
    source:'instagram', medium:'paid_social', campaign:'gdynia_test_drive', content:'video_01'};
  const [fields, setFields] = useState(defaults);
  const names = pl ? ['Adres docelowy', 'Źródło', 'Medium', 'Kampania', 'Materiał (opcjonalnie)']
    : ['Destination URL', 'Source', 'Medium', 'Campaign', 'Content (optional)'];
  let link = '';
  try {
    const url = new URL(fields.url.trim());
    if (/^https?:$/.test(url.protocol) && !url.username && !url.password) {
      // Rebuild campaign tags, keeping unrelated parameters and the fragment.
      for (const key of [...url.searchParams.keys()]) {
        if (/^utm_/i.test(key)) url.searchParams.delete(key);
      }
      for (const key of ['source','medium','campaign','content']) {
        if (fields[key].trim()) url.searchParams.set('utm_'+key, fields[key].trim());
      }
      link = url.href;
    }
  } catch { /* The reader is still typing the destination. */ }
  const missing = !fields.source.trim() || !fields.medium.trim() || !fields.campaign.trim();
  const error = !link ? (pl?'Wpisz pełny adres HTTP lub HTTPS bez danych logowania.':'Enter a full HTTP or HTTPS address without login details.')
    : missing ? (pl?'Uzupełnij źródło, medium i nazwę kampanii.':'Fill in the source, medium and campaign.') : '';
  return h(JournalTool, {title:pl?'Generator linków UTM':'UTM link builder', className:'utm-tool', lang, reset:()=>setFields(defaults)},
    h('div',{className:'hours-demo-fields'}, Object.keys(defaults).map((field,i)=>
      h('label',{key:field},names[i],
        h('input',{type:i?'text':'url', autoCapitalize:'none', spellCheck:false, autoComplete:'off',
          value:fields[field], onChange:event=>setFields({...fields,[field]:event.target.value})})))),
    h('div', {className:'utm-note'}, pl ? 'Nowe oznaczenia zastąpią wszystkie dotychczasowe parametry UTM w tym linku.' : 'These tags replace all existing UTM parameters in the link.'),
    h('output',{className:'journal-result'},error || link),
    !error && h(CopyExample,{key:link,lang,label:pl?'Kopiuj link':'Copy link',text:link}));
}

function BlogArticle({
  lang,
  slug
}) {
  const b = COPY[lang].blog;
  const item = b.items.find(x => x.slug === slug);
  if (!item) {
    return /*#__PURE__*/React.createElement("section", {
      className: "section"
    }, /*#__PURE__*/React.createElement("div", {
      className: "container",
      style: {
        textAlign: 'center',
        padding: '80px 0'
      }
    }, /*#__PURE__*/React.createElement("h2", {
      className: "display",
      style: {
        fontSize: '48px',
        marginBottom: 24
      }
    }, "404"), /*#__PURE__*/React.createElement("p", {
      style: {
        marginBottom: 32
      }
    }, lang === 'pl' ? 'Nie znaleziono artykułu.' : 'Article not found.'), /*#__PURE__*/React.createElement(SmartLink, {
      to: "/blog",
      className: "btn"
    }, lang === 'pl' ? 'Wróć na blog' : 'Back to journal')));
  }
  const back = lang === 'pl' ? 'Wszystkie wpisy' : 'All posts';
  const nextLabel = lang === 'pl' ? 'Następny wpis' : 'Next article';
  const idx = b.items.findIndex(x => x.slug === slug);
  const next = b.items[(idx + 1) % b.items.length];
  const midIdx = Math.floor((item.body || []).length * 0.6);
  const hasInlineFigure = (item.body || []).some(block => block.image);
  const {inlineImage = "/assets/showcase-1.jpg"} = item;
  const inlineImageAlt = item.inlineImageAlt || (lang === 'pl' ? 'Kulisy pracy nad marketingiem KTB Media' : 'Behind the scenes of KTB Media marketing work');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ScrollProgressBar, null), /*#__PURE__*/React.createElement("article", {
    className: "blog-article"
  }, /*#__PURE__*/React.createElement("div", {
    className: "blog-article-container"
  }, /*#__PURE__*/React.createElement(SmartLink, {
    to: "/blog",
    className: "case-back mono"
  }, /*#__PURE__*/React.createElement(ArrowBackIcon, {
    size: 14
  }), " ", back), /*#__PURE__*/React.createElement("header", {
    className: "blog-article-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "blog-article-meta mono"
  }, /*#__PURE__*/React.createElement("span", null, item.cat), /*#__PURE__*/React.createElement("span", {
    className: "dot-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement(item.dateISO ? "time" : "span", {dateTime: item.dateISO}, item.date)), /*#__PURE__*/React.createElement("h1", {
    className: "display blog-article-title"
  }, item.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, item.titleIt)), item.lede && /*#__PURE__*/React.createElement("p", {
    className: "blog-article-lede"
  }, item.lede)), item.image && /*#__PURE__*/React.createElement("div", {
    className: item.coverFit === 'contain' ? "blog-article-cover blog-cover-full" : "blog-article-cover"
  }, /*#__PURE__*/React.createElement("img", {
    src: item.image,
    alt: item.imageAlt || item.title1,
    loading: "eager",
    decoding: "async",
    fetchPriority: "high"
  })), /*#__PURE__*/React.createElement("div", {
    className: "blog-article-body"
  }, (item.body || []).map((block, j) => {
    const out = [];
    if (block.h) out.push(/*#__PURE__*/React.createElement("h2", {
      key: `h-${j}`
    }, block.h));else if (block.p) {
      const textHtml = {__html: block.p.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^\p{L}\p{N}_])_([^_]+)_(?![\p{L}\p{N}_])/gu, '$1<em>$2</em>')};
      const link = block.link;
      if (!link?.href || !link.label) {
        out.push(React.createElement('p', {key: `p-${j}`, dangerouslySetInnerHTML: textHtml}));
      } else if (portfolioLinkVisible(link.href)) {
        out.push(React.createElement('p', {key: `p-${j}`},
          React.createElement('span', {dangerouslySetInnerHTML: textHtml}), ' ',
          React.createElement(SmartLink, {to: link.href}, link.label)));
      }
    } else if (block.list) out.push(/*#__PURE__*/React.createElement(block.start ? "ol" : "ul", {
      key: `list-${j}`, start: block.start || undefined
    }, block.list.map((li, k) => /*#__PURE__*/React.createElement("li", {
      key: k,
      dangerouslySetInnerHTML: {
        __html: li.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      }
    }))));else if (block.image) out.push(/*#__PURE__*/React.createElement("figure", {
      key: `figure-${j}`
    }, /*#__PURE__*/React.createElement("img", {
      src: block.image,
      alt: block.caption || item.title1,
      loading: "lazy",
      decoding: "async"
    }), block.caption && /*#__PURE__*/React.createElement("figcaption", null, block.caption)));
    if (block.hoursDemo) out.push(React.createElement(HoursDemo, {key:'hours-'+j, lang}));
    if (block.bayDemo) out.push(React.createElement(BayCalculator, {key:'bay-'+j+lang, lang}));
    if (block.utmDemo) out.push(React.createElement(CampaignLinkBuilder, {key:'utm-'+j+lang, lang}));
    if (block.copyLabel && out.length && (block.p || block.list)) {
      const text = (block.p || block.list.join('\n')).replace(/\*\*/g, '').replace(/^[„“]([^”]+)”(\.?)$/, '$1$2');
      out.push(React.createElement(CopyExample, {key:'copy-'+j, label:block.copyLabel, text, lang}));
    }
    if (!hasInlineFigure && inlineImage && j === midIdx) {
      out.push(/*#__PURE__*/React.createElement("figure", {
        key: `fig-${j}`
      }, /*#__PURE__*/React.createElement("img", {
        src: inlineImage,
        alt: inlineImageAlt,
        loading: "lazy",
        decoding: "async"
      }), /*#__PURE__*/React.createElement("figcaption", null, inlineImageAlt, " \u2014 ", item.cat || '')));
    }
    return out;
  })), item.relatedCase && portfolioLinkVisible(item.relatedCase.href) && /*#__PURE__*/React.createElement("aside", {
    className: "blog-related-case reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-block-label mono"
  }, lang === 'pl' ? 'Powiązana realizacja' : 'Related work'), /*#__PURE__*/React.createElement("h2", {
    className: "display"
  }, item.relatedCase.label), /*#__PURE__*/React.createElement("p", null, item.relatedCase.description), /*#__PURE__*/React.createElement(SmartLink, {
    to: item.relatedCase.href,
    className: "btn"
  }, lang === 'pl' ? 'Zobacz więcej' : 'View more', " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 12
  }))), /*#__PURE__*/React.createElement(SmartLink, {
    to: `/blog/${next.slug}`,
    className: "case-next reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "case-next-label mono"
  }, nextLabel), /*#__PURE__*/React.createElement("div", {
    className: "case-next-title"
  }, next.title1, " ", /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, next.titleIt), " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 28
  }))))));
}
function PrivacyPolicy({
  lang
}) {
  const t = lang === 'pl' ? {
    title: 'Polityka prywatności',
    sections: [{
      h: '1. Administrator danych',
      p: 'Administratorem Twoich danych osobowych jest <strong>KTB Media sp. z o.o.</strong> z siedzibą przy ul. Grunwaldzkiej 107, 83-000 Pruszcz Gdański. Kontakt: <a href="mailto:media@ktbmedia.eu">media@ktbmedia.eu</a>.'
    }, {
      h: '2. Zakres zbieranych danych',
      p: 'Zbieramy dane podawane w formularzu kontaktowym (imię, email, firma, telefon, wiadomość) oraz dane techniczne zbierane automatycznie (IP, przeglądarka, cookies, Google Analytics/Meta Pixel).'
    }, {
      h: '3. Cel przetwarzania',
      p: '(a) odpowiedź na zapytanie, (b) realizacja umowy, (c) analityka strony, (d) marketing własny (za zgodą), (e) obowiązki prawne (księgowość, podatki).'
    }, {
      h: '4. Podstawa prawna',
      p: 'Art. 6 ust. 1 lit. a), b), c), f) RODO.'
    }, {
      h: '5. Czas przechowywania',
      p: 'Formularz — do 12 miesięcy od ostatniego kontaktu. Umowy — zgodnie z ustawami księgowymi (min. 5 lat). Analityka — do 26 miesięcy.'
    }, {
      h: '6. Odbiorcy',
      p: 'Netlify (hosting), Google Workspace (email), Google, Meta (analityka), systemy CRM i newsletter — wszystkie z umowami powierzenia.'
    }, {
      h: '7. Twoje prawa',
      p: 'Dostęp, sprostowanie, usunięcie, ograniczenie, przenoszenie, sprzeciw, cofnięcie zgody, skarga do Prezesa UODO (ul. Stawki 2, 00-193 Warszawa).'
    }, {
      h: '8. Cookies',
      p: 'Zgodę na analitykę strony możesz zmienić lub cofnąć w każdej chwili przyciskiem poniżej.'
    }, {
      h: '9. Przekazywanie poza EOG',
      p: 'Google i Meta mogą przekazywać dane poza EOG na podstawie Standard Contractual Clauses Komisji Europejskiej.'
    }, {
      h: '10. Zmiany',
      p: 'Zastrzegamy prawo do zmian. Aktualna wersja jest zawsze na tej stronie.'
    }],
    updated: 'Ostatnia aktualizacja: październik 2026'
  } : {
    title: 'Privacy policy',
    sections: [{
      h: '1. Controller',
      p: '<strong>KTB Media sp. z o.o.</strong>, Grunwaldzka 107, 83-000 Pruszcz Gdański, Poland. Contact: <a href="mailto:media@ktbmedia.eu">media@ktbmedia.eu</a>.'
    }, {
      h: '2. Data we collect',
      p: 'Form data (name, email, company, phone, message) and technical data collected automatically.'
    }, {
      h: '3. Purpose',
      p: '(a) reply to inquiries, (b) perform contracts, (c) analytics, (d) direct marketing (with consent), (e) legal obligations.'
    }, {
      h: '4. Legal basis',
      p: 'Art. 6(1)(a), (b), (c), (f) GDPR.'
    }, {
      h: '5. Retention',
      p: 'Form — 12 months from last contact. Contracts — min. 5 years (accounting law). Analytics — up to 26 months.'
    }, {
      h: '6. Recipients',
      p: 'Netlify, Google Workspace, Google, Meta, CRM — all under DPAs.'
    }, {
      h: '7. Your rights',
      p: 'Access, rectification, erasure, restriction, portability, objection, consent withdrawal, complaint to UODO.'
    }, {
      h: '8. Cookies',
      p: 'You can change or withdraw your website analytics consent at any time using the button below.'
    }, {
      h: '9. International transfers',
      p: 'Google and Meta may transfer data outside EEA under Standard Contractual Clauses.'
    }, {
      h: '10. Changes',
      p: 'We reserve the right to amend. Current version always on this page.'
    }],
    updated: 'Last updated: October 2026'
  };
  return /*#__PURE__*/React.createElement("article", {
    className: "legal-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "blog-article-container"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "display legal-title"
  }, t.title), /*#__PURE__*/React.createElement("div", {
    className: "legal-body"
  }, t.sections.map((s, i) => /*#__PURE__*/React.createElement("section", {
    key: i
  }, /*#__PURE__*/React.createElement("h2", null, s.h), /*#__PURE__*/React.createElement("p", {
    dangerouslySetInnerHTML: {
      __html: s.p
    }
  }), i === 7 && React.createElement("button", {
    type: "button",
    className: "btn",
    onClick: () => window.KTBAnalytics?.showSettings()
  }, lang === 'pl' ? 'Zmień ustawienia cookies' : 'Change cookie settings'))), /*#__PURE__*/React.createElement("p", {
    className: "legal-updated mono"
  }, t.updated))));
}
function ContactForm({
  lang
}) {
  const c = COPY[lang].contact;
  const initChecks = {};
  (c.form.serviceGroups || []).forEach(g => g.items.forEach(it => {
    initChecks[it] = false;
  }));
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    budget: c.form.budgetOpts[0],
    message: '',
    services: initChecks
  });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    const fresh = {};
    (c.form.serviceGroups || []).forEach(g => g.items.forEach(it => {
      fresh[it] = false;
    }));
    setForm(f => ({
      ...f,
      budget: c.form.budgetOpts[0],
      services: fresh
    }));
  }, [lang]);
  const encode = data => Object.keys(data).map(key => encodeURIComponent(key) + '=' + encodeURIComponent(data[key])).join('&');
  const onSubmit = async e => {
    e.preventDefault();
    setSending(true);
    setError('');
    const selectedServices = Object.keys(form.services).filter(name => form.services[name]).join(', ');
    const payload = {
      'form-name': 'quote-request',
      name: form.name,
      company: form.company,
      email: form.email,
      budget: form.budget,
      message: form.message,
      services: selectedServices,
      page: window.location.pathname,
      lang
    };
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode(payload)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setSent(true);
      setForm({
        name: '',
        email: '',
        company: '',
        budget: c.form.budgetOpts[0],
        message: '',
        services: Object.fromEntries(Object.keys(form.services).map(k => [k, false]))
      });
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      console.error(err);
      setError(lang === 'pl' ? 'Nie udało się wysłać formularza. Napisz na media@ktbmedia.eu.' : 'Form submission failed. Please email media@ktbmedia.eu.');
    } finally {
      setSending(false);
    }
  };
  const toggleService = name => setForm(f => ({
    ...f,
    services: {
      ...f.services,
      [name]: !f.services[name]
    }
  }));
  return /*#__PURE__*/React.createElement("form", {
    className: "contact-form contact-form-quote light reveal",
    name: "quote-request",
    method: "POST",
    "data-netlify": "true",
    "data-netlify-honeypot": "bot-field",
    onSubmit: onSubmit
  }, /*#__PURE__*/React.createElement("input", {
    type: "hidden",
    name: "form-name",
    value: "quote-request"
  }), /*#__PURE__*/React.createElement("input", {
    type: "hidden",
    name: "bot-field"
  }), /*#__PURE__*/React.createElement("div", {
    className: "quote-heading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "quote-eyebrow mono"
  }, c.form.heading), /*#__PURE__*/React.createElement("div", {
    className: "quote-title"
  }, c.form.subheading), /*#__PURE__*/React.createElement("p", {
    className: "quote-intro"
  }, c.form.intro)), /*#__PURE__*/React.createElement("div", {
    className: "quote-services"
  }, /*#__PURE__*/React.createElement("div", {
    className: "quote-services-label mono"
  }, c.form.servicesLabel), (c.form.serviceGroups || []).map((g, gi) => /*#__PURE__*/React.createElement("div", {
    className: "service-group",
    key: gi
  }, /*#__PURE__*/React.createElement("div", {
    className: "service-group-label"
  }, g.label), /*#__PURE__*/React.createElement("div", {
    className: "service-tiles"
  }, g.items.map((it, ii) => /*#__PURE__*/React.createElement("label", {
    key: ii,
    className: `checkbox-tile ${form.services[it] ? 'on' : ''}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: !!form.services[it],
    name: "services",
    value: it,
    onChange: () => toggleService(it)
  }), /*#__PURE__*/React.createElement("span", {
    className: "check-box"
  }), /*#__PURE__*/React.createElement("span", {
    className: "check-label"
  }, it))))))), /*#__PURE__*/React.createElement("div", {
    className: "row2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, c.form.name), /*#__PURE__*/React.createElement("input", {
    name: "name",
    value: form.name,
    onChange: e => setForm({
      ...form,
      name: e.target.value
    }),
    required: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, c.form.company), /*#__PURE__*/React.createElement("input", {
    name: "company",
    value: form.company,
    onChange: e => setForm({
      ...form,
      company: e.target.value
    })
  }))), /*#__PURE__*/React.createElement("div", {
    className: "row2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, c.form.email), /*#__PURE__*/React.createElement("input", {
    type: "email",
    name: "email",
    value: form.email,
    onChange: e => setForm({
      ...form,
      email: e.target.value
    }),
    required: true
  })), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, c.form.budget), /*#__PURE__*/React.createElement("select", {
    name: "budget",
    value: form.budget,
    onChange: e => setForm({
      ...form,
      budget: e.target.value
    })
  }, c.form.budgetOpts.map(o => /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o))))), /*#__PURE__*/React.createElement("div", {
    className: "field"
  }, /*#__PURE__*/React.createElement("label", null, c.form.message), /*#__PURE__*/React.createElement("textarea", {
    name: "message",
    value: form.message,
    onChange: e => setForm({
      ...form,
      message: e.target.value
    }),
    rows: "3"
  })), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "submit",
    disabled: sending
  }, sending ? (lang === 'pl' ? 'Wysyłanie…' : 'Sending…') : c.form.submit), /*#__PURE__*/React.createElement("div", {
    className: "success"
  }, sent ? c.form.success : ''), /*#__PURE__*/React.createElement("div", {
    className: "success",
    style: {
      color: '#ffb4b4'
    }
  }, error || ''));
}
function ContactPage({
  lang
}) {
  const c = COPY[lang].contact;
  return /*#__PURE__*/React.createElement("article", {
    className: "contact-page"
  }, /*#__PURE__*/React.createElement(PageHeader, {
    label: c.label,
    title: c.title1,
    titleIt: c.titleIt + (c.title2 ? ' ' + c.title2 : ''),
    lede: null
  }), sectionEnabled(lang, 'contact') && /*#__PURE__*/React.createElement("section", {
    className: "section contact-page-main"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("a", {
    href: `mailto:${c.bigEmail}`,
    className: "contact-email-cta contact-email-split reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "contact-email-text"
  }, /*#__PURE__*/React.createElement("div", {
    className: "contact-email-label mono"
  }, c.bigPrefix), /*#__PURE__*/React.createElement("div", {
    className: "contact-email-addr"
  }, /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, c.bigEmail), /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 28
  })), /*#__PURE__*/React.createElement("div", {
    className: "contact-email-sub"
  }, c.bigSuffix)), /*#__PURE__*/React.createElement("div", {
    className: "contact-email-visual"
  }, /*#__PURE__*/React.createElement("img", {
    src: c.image || "/assets/contact-phone.jpg",
    alt: c.imageAlt || "",
    "aria-hidden": "true",
    loading: "lazy",
    decoding: "async",
    onError: e => {
      e.target.style.display = 'none';
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "contact-page-grid"
  }, /*#__PURE__*/React.createElement("aside", {
    className: "contact-page-info reveal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "contact-info-title mono"
  }, lang === 'pl' ? 'Dane kontaktowe' : 'Contact details'), /*#__PURE__*/React.createElement("div", {
    className: "contact-details"
  }, c.details.filter(d => !['Facebook', 'Instagram', 'LinkedIn'].includes(d.k)).map((d, i) => /*#__PURE__*/React.createElement("div", {
    className: "row",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, d.k), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, d.href ? /*#__PURE__*/React.createElement("a", {
    href: d.href,
    dangerouslySetInnerHTML: {
      __html: d.v
    }
  }) : /*#__PURE__*/React.createElement("span", {
    dangerouslySetInnerHTML: {
      __html: d.v
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "contact-social-icons light"
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://www.facebook.com/KTBmedia.eu",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "contact-social-icon",
    "aria-label": "Facebook"
  }, /*#__PURE__*/React.createElement(IconFacebook, null)), /*#__PURE__*/React.createElement("a", {
    href: "https://www.instagram.com/ktbmediaeu",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "contact-social-icon",
    "aria-label": "Instagram"
  }, /*#__PURE__*/React.createElement(IconInstagram, null)), /*#__PURE__*/React.createElement("a", {
    href: "https://www.linkedin.com/company/90991001",
    target: "_blank",
    rel: "noopener noreferrer",
    className: "contact-social-icon",
    "aria-label": "LinkedIn"
  }, /*#__PURE__*/React.createElement(IconLinkedIn, null)))), /*#__PURE__*/React.createElement(ContactForm, {
    lang: lang
  })))));
}
function MiniCtaBar({
  lang
}) {
  if (!sectionEnabled(lang, 'miniCta')) return null;
  const c = COPY[lang].contact || {};
  const t = lang === 'pl' ? {
    eyebrow: 'Zrób z nami marketing',
    title: 'Darmowa wycena w 24h.',
    cta: 'Napisz do nas'
  } : {
    eyebrow: 'Do marketing with us',
    title: 'Free quote in 24h.',
    cta: 'Contact us'
  };
  return /*#__PURE__*/React.createElement(SmartLink, {
    to: "/kontakt",
    className: "mini-cta-pre-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mini-cta-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mini-cta-text"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mini-cta-eyebrow mono"
  }, t.eyebrow), /*#__PURE__*/React.createElement("div", {
    className: "mini-cta-title display"
  }, t.title), /*#__PURE__*/React.createElement("div", {
    className: "mini-cta-cta mono"
  }, t.cta, " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "mini-cta-image"
  }, /*#__PURE__*/React.createElement("img", {
    src: c.image || "/assets/contact-phone.jpg",
    alt: "",
    "aria-hidden": "true",
    loading: "lazy",
    decoding: "async"
  }))));
}
function NotFoundCar() {
  return /*#__PURE__*/React.createElement("svg", {
    className: "not-found-car",
    viewBox: "0 0 680 280",
    role: "img",
    "aria-label": "Samochód wjeżdżający do warsztatu"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "nf-ramp",
    x1: "0",
    x2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#d8c9b2"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#c6881e"
  }))), /*#__PURE__*/React.createElement("path", {
    className: "not-found-ramp",
    d: "M58 226 C156 214 220 206 310 210 C408 214 512 198 622 164",
    fill: "none",
    stroke: "url(#nf-ramp)",
    strokeWidth: "10",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("g", {
    className: "not-found-garage"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M452 76h128l48 52v98H452z",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "8",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M482 226v-66h68v66M452 128h176M482 104h72",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "6",
    strokeLinecap: "round"
  })), /*#__PURE__*/React.createElement("g", {
    className: "not-found-car-body"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M122 169h52l34-42h126l44 42h58c16 0 30 14 30 30v19H92v-17c0-18 12-32 30-32z",
    fill: "#efe9dc",
    stroke: "currentColor",
    strokeWidth: "8",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M218 133h46v36h-76zM278 133h48l44 36h-92z",
    fill: "#1a1a1a",
    opacity: ".12",
    stroke: "currentColor",
    strokeWidth: "6",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M416 183h28M116 184h34M348 116l22-24M383 119l30-15",
    fill: "none",
    stroke: "#c6881e",
    strokeWidth: "7",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("g", {
    className: "not-found-wheel not-found-wheel-left"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "170",
    cy: "220",
    r: "33",
    fill: "#1a1a1a"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "170",
    cy: "220",
    r: "13",
    fill: "#c6881e"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M170 187v66M137 220h66M147 197l46 46M193 197l-46 46",
    stroke: "#efe9dc",
    strokeWidth: "4",
    strokeLinecap: "round"
  })), /*#__PURE__*/React.createElement("g", {
    className: "not-found-wheel not-found-wheel-right"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "392",
    cy: "220",
    r: "33",
    fill: "#1a1a1a"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "392",
    cy: "220",
    r: "13",
    fill: "#c6881e"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M392 187v66M359 220h66M369 197l46 46M415 197l-46 46",
    stroke: "#efe9dc",
    strokeWidth: "4",
    strokeLinecap: "round"
  }))), /*#__PURE__*/React.createElement("path", {
    className: "not-found-loose-wheel",
    d: "M572 216a27 27 0 1 0 54 0a27 27 0 1 0-54 0",
    fill: "#1a1a1a",
    stroke: "#c6881e",
    strokeWidth: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M66 250h560",
    stroke: "currentColor",
    strokeWidth: "4",
    strokeLinecap: "round",
    opacity: ".18"
  }));
}
function NotFoundPage({
  lang
}) {
  const t = COPY[lang].notFound;
  const [count, setCount] = useState(1);
  useEffect(() => {
    try {
      const next = Number(localStorage.getItem('ktb404count') || '0') + 1;
      localStorage.setItem('ktb404count', String(next));
      setCount(next);
    } catch (e) {
      setCount(1);
    }
  }, []);
  return /*#__PURE__*/React.createElement("article", {
    className: "not-found-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "container not-found-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "not-found-copy"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-label reveal"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), " ", lang === 'pl' ? 'Błąd trasy' : 'Route error'), /*#__PURE__*/React.createElement("h1", {
    className: "display not-found-title reveal"
  }, t.title), /*#__PURE__*/React.createElement("p", {
    className: "not-found-subtitle reveal"
  }, /*#__PURE__*/React.createElement("span", {
    className: "it"
  }, t.subtitle)), /*#__PURE__*/React.createElement("p", {
    className: "not-found-lede reveal"
  }, t.lede), /*#__PURE__*/React.createElement("nav", {
    className: "not-found-links reveal",
    "aria-label": lang === 'pl' ? 'Proponowane strony' : 'Suggested pages'
  }, (t.suggestions || []).map((item, i) => /*#__PURE__*/React.createElement(SmartLink, {
    to: item.href,
    className: i === 0 ? 'btn' : 'btn-ghost',
    key: item.href
  }, item.label, " ", /*#__PURE__*/React.createElement(ArrowIcon, {
    size: 12
  })))), /*#__PURE__*/React.createElement("div", {
    className: "not-found-counter mono reveal"
  }, t.counterLabel.replace('{count}', count))), /*#__PURE__*/React.createElement("div", {
    className: "not-found-visual reveal",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(NotFoundCar, null))));
}
function Footer({
  lang,
  visitedCount = 1
}) {
  const f = COPY[lang].footer;
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer-wall display"
  }, /*#__PURE__*/React.createElement("div", {
    className: "footer-wall-row"
  }, /*#__PURE__*/React.createElement("span", null, "Know"), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }, "\xB7")), /*#__PURE__*/React.createElement("div", {
    className: "footer-wall-row"
  }, /*#__PURE__*/React.createElement("span", null, "Trust"), /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }, "\xB7")), /*#__PURE__*/React.createElement("div", {
    className: "footer-wall-row"
  }, /*#__PURE__*/React.createElement("span", null, "Buy", /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }, "."))), /*#__PURE__*/React.createElement("div", {
    className: "footer-wall-tag mono"
  }, "K \xB7 T \xB7 B \xA0\u2014\xA0 KTB Media \xB7 est. 2022")), /*#__PURE__*/React.createElement("div", {
    className: "footer-bottom"
  }, /*#__PURE__*/React.createElement("div", null, f.copy), /*#__PURE__*/React.createElement("div", {
    className: "links"
  }, (f.links || []).map((l, i) => {
    if (typeof l === 'string') return /*#__PURE__*/React.createElement("a", {
      href: "#",
      key: i
    }, l);
    if (l.href && l.href.startsWith('/')) return /*#__PURE__*/React.createElement(SmartLink, {
      to: l.href,
      key: i
    }, l.label);
    return /*#__PURE__*/React.createElement("a", {
      href: l.href || '#',
      key: i
    }, l.label);
  })), /*#__PURE__*/React.createElement("div", {
    className: "footer-social"
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://www.facebook.com/KTBmedia.eu",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "Facebook"
  }, /*#__PURE__*/React.createElement(IconFacebook, {
    size: 14
  })), /*#__PURE__*/React.createElement("a", {
    href: "https://www.instagram.com/ktbmediaeu",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "Instagram"
  }, /*#__PURE__*/React.createElement(IconInstagram, {
    size: 14
  })), /*#__PURE__*/React.createElement("a", {
    href: "https://www.linkedin.com/company/90991001",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "LinkedIn"
  }, /*#__PURE__*/React.createElement(IconLinkedIn, {
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "footer-trail mono",
    "aria-label": visitedPagesLabel(lang, visitedCount)
  }, /*#__PURE__*/React.createElement(CompassIcon, {
    size: 14
  }), lang === 'pl' ? /*#__PURE__*/React.createElement(React.Fragment, null, "Odwiedzi\u0142e\u015B ", /*#__PURE__*/React.createElement(AnimatedValue, {
    value: String(visitedCount),
    duration: 700,
    startOnView: false
  }), " ", visitedPagesLabel(lang, visitedCount).split(`Odwiedzi\u0142e\u015B ${visitedCount} `)[1]) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AnimatedValue, {
    value: String(visitedCount),
    duration: 700,
    startOnView: false
  }), " pages visited this session")), /*#__PURE__*/React.createElement("div", null, "Pruszcz Gda\u0144ski \xB7 PL")));
}
function App() {
  // The DOM is committed before the first paint: never uncover the SEO fallback.
  React.useLayoutEffect(() => { window.KTB_PAGE_BOOT?.ready(); }, []);
  const location = new URL(usePageLocation(), window.location.origin);
  const lang = KTBRoutes.language(location);
  const path = normalizePath(KTBRoutes.polishPath(location.pathname));
  const visitedCount = useVisitedPages(path);
  useReveal([lang, path]);
  useCursor();
  useSEO(lang, path);
  useImageLoadingDefaults([lang, path]);
  const t = COPY[lang];
  const showMiniCta = path !== '/kontakt';
  let content;
  if (path.startsWith('/realizacje/digital/')) {
    const slug = path.slice('/realizacje/digital/'.length).replace(/\/$/, '');
    content = /*#__PURE__*/React.createElement(DigitalCasePage, {
      lang: lang,
      slug: slug
    });
  } else if (path.startsWith('/realizacje/')) {
    const slug = path.slice('/realizacje/'.length).replace(/\/$/, '');
    content = /*#__PURE__*/React.createElement(CasePage, {
      lang: lang,
      slug: slug
    });
  } else if (path === '/realizacje') {
    content = /*#__PURE__*/React.createElement(PortfolioCatalog, {
      lang: lang
    });
  } else if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length).replace(/\/$/, '');
    content = /*#__PURE__*/React.createElement(BlogArticle, {
      lang: lang,
      slug: slug
    });
  } else if (getLandingConfig(lang, path)) {
    content = /*#__PURE__*/React.createElement(LandingPage, {
      lang: lang,
      config: getLandingConfig(lang, path)
    });
  } else if (path === '/blog') {
    content = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHeader, {
      label: t.blog.label,
      title: t.blog.title1,
      titleIt: t.blog.titleIt
    }), /*#__PURE__*/React.createElement(Blog, {
      lang: lang,
      hideHead: true
    }));
  } else if (path === '/o-nas' || path === '/about') {
    content = /*#__PURE__*/React.createElement(AboutPage, {
      lang: lang
    });
  } else if (path === '/kontakt' || path === '/contact') {
    content = /*#__PURE__*/React.createElement(ContactPage, {
      lang: lang
    });
  } else if (path === '/polityka-prywatnosci' || path === '/privacy-policy') {
    content = /*#__PURE__*/React.createElement(PrivacyPolicy, {
      lang: lang
    });
  } else if (path === '/') {
    // HOME — NO About, NO Team, NO Contact section (moved to separate pages)
    content = /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Hero, {
      lang: lang
    }), /*#__PURE__*/React.createElement(Marquee, {
      lang: lang
    }), /*#__PURE__*/React.createElement(Services, {
      lang: lang
    }), /*#__PURE__*/React.createElement(Showcase, {
      lang: lang
    }), /*#__PURE__*/React.createElement(Process, {
      lang: lang
    }));
  } else {
    content = /*#__PURE__*/React.createElement(NotFoundPage, {
      lang: lang
    });
  }
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "ktb-cursor"
  }), /*#__PURE__*/React.createElement(Nav, {
    lang: lang,
    path: path
  }), content, showMiniCta && /*#__PURE__*/React.createElement(MiniCtaBar, {
    lang: lang
  }), /*#__PURE__*/React.createElement(StickyQuoteChip, {
    lang: lang,
    path: path
  }), /*#__PURE__*/React.createElement(Footer, {
    lang: lang,
    visitedCount: visitedCount
  }));
}
function mountApp() {
  const current = window.location;
  const lang = KTBRoutes.language(current);
  const paired = KTBRoutes.english[KTBRoutes.polishPath(current.pathname)];
  if (paired && lang === 'en') {
    const target = KTBRoutes.href(current.href, lang);
    if (current.pathname !== paired) {
      current.replace(target); // Also handles legacy URLs with UTM parameters.
      return;
    }
    if (new URLSearchParams(current.search).has('lang')) {
      window.history.replaceState(window.history.state, '', target);
    }
  }
  ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
}
if (globalThis.KTBRoutes) mountApp();
else import('/localized-routes.js').then(mountApp);
