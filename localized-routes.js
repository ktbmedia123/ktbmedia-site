// Indexable translations share these paths across React, Process and the build.
(function (global) {
  const english = Object.freeze({
    '/marketing-dla-branzy-morskiej/': '/en/maritime-marketing/',
    '/realizacje/rmdc/': '/en/work/rmdc/',
    '/realizacje/ddp-supply/': '/en/work/ddp-supply/',
    '/kontakt/': '/en/contact/',
    '/blog/panel-warsztatu-zmiana-godzin-otwarcia/': '/en/blog/garage-admin-panel-opening-hours/',
    '/blog/wlasny-panel-administracyjny-czy-wordpress/': '/en/blog/custom-admin-panel-or-wordpress/',
    '/blog/nieodebrane-telefony-warsztat-samochodowy/': '/en/blog/garage-missed-calls/',
    '/blog/kosztorys-naprawy-warsztat-akceptacja-klienta/': '/en/blog/car-repair-estimate-approval/',
    '/blog/rezerwacja-online-na-stronie-serwisu-samochodowego/': '/en/blog/online-garage-booking-form/',
    '/blog/projektowanie-strony-www-od-briefu-do-makiety/': '/en/blog/website-design-brief-to-wireframe/',
    '/blog/strona-inna-niz-wszystkie-interaktywny-design/': '/en/blog/interactive-website-design/',
    '/blog/audyt-ux-strony-na-telefonie/': '/en/blog/mobile-website-ux-audit/',
    '/blog/vibe-coding-od-pomyslu-do-prototypu/': '/en/blog/vibe-coding-a-working-prototype/',
    '/blog/bezpieczenstwo-panelu-administracyjnego-strony/': '/en/blog/website-admin-panel-security/',
    '/blog/marketing-automotive-strategia-dla-marki-motoryzacyjnej/': '/en/blog/automotive-marketing-strategy/',
    '/blog/fotografia-motoryzacyjna-sesja-samochodu-na-sprzedaz/': '/en/blog/automotive-photography-for-car-listings/',
    '/blog/reklama-czesci-samochodowych-google-shopping/': '/en/blog/google-shopping-auto-parts/',
    '/blog/marketing-serwisu-opon-przed-sezonem/': '/en/blog/tyre-service-marketing/',
    '/blog/google-ads-dla-firm-uslugowych-koszt-klienta/': '/en/blog/google-ads-customer-acquisition-cost/',
    '/blog/meta-ads-jak-poprawic-jakosc-leadow/': '/en/blog/meta-ads-lead-quality/',
    '/blog/strategia-social-media-dla-firm-b2b/': '/en/blog/b2b-social-media-strategy/',
    '/blog/influencer-marketing-jak-wybrac-tworce/': '/en/blog/how-to-choose-an-influencer/',
    '/blog/produkcja-wideo-reklamowego-rolki-i-kampanie/': '/en/blog/video-production-for-reels-and-ads/',
    '/blog/jak-wybrac-agencje-marketingowa-w-gdansku/': '/en/blog/how-to-choose-a-marketing-agency-in-gdansk/',
    '/blog/jak-zwiekszyc-widocznosc-firmy-w-odpowiedziach-ai/': '/en/blog/how-to-get-cited-in-ai-search/',
    '/blog/jak-mierzyc-cytowania-marki-w-ai/': '/en/blog/how-to-measure-ai-citations/',
    '/blog/ile-firm-korzysta-z-ai-usa-europa-polska/': '/en/blog/business-ai-adoption-us-eu-poland/',
    '/blog/ranking-modeli-ai-dla-firm/': '/en/blog/ai-model-rankings-for-business/',
    '/blog/jak-zastapic-abonamenty-wlasnym-oprogramowaniem/': '/en/blog/replacing-software-subscriptions/',
    '/blog/automatyzacja-wycen-i-ofert-w-firmie-uslugowej/': '/en/blog/automating-quotes-for-service-businesses/'
  });
  const polish = Object.fromEntries(Object.entries(english).map(([pl, en]) => [en, pl]));
  function pagePath(pathname) {
    pathname = pathname.replace(/\/index\.html$/, '/');
    return pathname === '/' || /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/+$/, '') + '/';
  }
  function polishPath(pathname) {
    const path = pagePath(pathname);
    return polish[path] || path;
  }
  function language(url) {
    if (polish[pagePath(url.pathname)]) return 'en';
    return new URLSearchParams(url.search).get('lang') === 'en' ? 'en' : 'pl';
  }
  function href(internalUrl, lang) {
    const url = new URL(internalUrl, 'https://ktbmedia.eu');
    const pl = polishPath(url.pathname);
    url.pathname = lang === 'en' && english[pl] ? english[pl] : pl;
    if (lang === 'en' && !english[pl]) url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    return url.pathname + url.search + url.hash;
  }
  const routes = { english, polishPath, language, href };
  if (typeof module !== 'undefined' && module.exports) module.exports = routes;
  else global.KTBRoutes = routes;
})(globalThis);
