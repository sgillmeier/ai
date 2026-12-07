(() => {
  const language = document.documentElement.lang;
  const entry = document.documentElement.hasAttribute('data-language-entry');
  const key = 'portfolio-language-v2';
  const url = new URL(location.href);
  const preference = url.searchParams.get('lang');
  const valid = value => value === 'de' || value === 'en';
  const choices = navigator.languages?.length ? navigator.languages : [navigator.language];
  const browser = choices.map(value => String(value).toLowerCase().split(/[-_]/)[0])
    .map(value => value === 'gsw' ? 'de' : value).find(valid) || 'en';
  let saved;
  try {
    if (preference === 'auto') sessionStorage.removeItem(key);
    if (valid(preference)) sessionStorage.setItem(key, JSON.stringify({v: 2, lang: preference, source: 'manual'}));
    const previous = JSON.parse(sessionStorage.getItem(key));
    if (previous?.v === 2 && previous.source === 'manual' && valid(previous.lang)) saved = previous.lang;
  } catch {}
  const selected = valid(preference) ? preference : preference === 'auto' ? browser : entry ? saved || browser : language;
  if (entry || selected !== language) {
    const next = new URL('mind-support-portfolio-' + selected + '.html', url);
    next.search = url.search;
    next.hash = url.hash;
    location.replace(next.href);
  }
})();