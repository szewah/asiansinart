// Generate the public archive from the single source of truth, episodes.js.
// Run from any directory with: node scripts/generate-episode-pages.cjs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://asiansinart.com';
const SERIES_ID = SITE + '/#series';
const TAGS = { music: 'Music', screen: 'Film & TV', stage: 'Theater & dance', visual: 'Visual art', food: 'Food', literature: 'Literature' };
const CHANNELS = {
  yt: { name: 'YouTube', icon: 'fa-brands fa-youtube', verb: 'Watch on', note: 'Watch every episode' },
  ap: { name: 'Apple Podcasts', icon: 'fa-solid fa-podcast', verb: 'Listen on', note: 'Listen on iPhone, Mac and Apple Watch' },
  sp: { name: 'Spotify', icon: 'fa-brands fa-spotify', verb: 'Listen on', note: 'Listen on any phone or computer' },
  fb: { name: 'Facebook', icon: 'fa-brands fa-facebook', verb: 'Follow on', note: 'News, guests and behind the scenes' },
  ig: { name: 'Instagram', icon: 'fa-brands fa-instagram', verb: 'Follow on', note: 'Clips and photos from our interviews' }
};
const LISTEN = ['yt', 'ap', 'sp'];
const FOLLOW = ['fb', 'ig'];
const ALL = [...LISTEN, ...FOLLOW];
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'episodes.js'), 'utf8'), context, { filename: 'episodes.js', timeout: 1000 });
const SHOW = context.window.AIA_SHOW || {};
const TAXONOMY = context.window.AIA_TAXONOMY;
// Date bands describe the periods covered in an interview, not exact career dates.
// Schema.org accepts text for broad or open-start periods and ISO 8601 intervals.
const ERA_COVERAGE = {
  'pre-1970': 'Before 1970',
  '1970s-1980s': '1970/1989',
  '1990s-2000s': '1990/2009',
  '2010s-present': '2010/..'
};
const FACET_LIMITS = {
  discipline: [1, 2],
  geography: [1, 3],
  era: [1, 4],
  theme: [2, 4]
};

// Validate editorial metadata before generating any files. The exception identifies
// the episode and facet so a typo or a missing new-episode classification is easy to fix.
function taxonomyLabels(e) {
  const error = message => { throw new Error('Episode ' + e.n + ' taxonomy: ' + message); };
  const labels = {};
  if (!TAXONOMY || !e.taxonomy || typeof e.taxonomy !== 'object' || Array.isArray(e.taxonomy)) {
    error('missing controlled vocabulary or classification');
  }
  for (const key of Object.keys(e.taxonomy)) {
    if (!Object.hasOwn(FACET_LIMITS, key)) error('unknown facet ' + key);
  }
  for (const [facet, [min, max]] of Object.entries(FACET_LIMITS)) {
    const terms = e.taxonomy[facet];
    const dictionary = TAXONOMY[facet];
    if (!Array.isArray(terms) || terms.length < min || terms.length > max) {
      error(facet + ' requires ' + min + '–' + max + ' values');
    }
    if (new Set(terms).size !== terms.length) error(facet + ' contains duplicate values');
    if (!dictionary || typeof dictionary !== 'object') error('missing dictionary for ' + facet);
    labels[facet] = terms.map(term => {
      if (typeof term !== 'string' || !Object.hasOwn(dictionary, term) ||
          typeof dictionary[term] !== 'string' || !dictionary[term].trim()) {
        error('unknown ' + facet + ' term: ' + term);
      }
      if (facet === 'era' && !Object.hasOwn(ERA_COVERAGE, term)) {
        error('missing temporalCoverage mapping for ' + term);
      }
      return dictionary[term];
    });
  }
  return labels;
}

const raw = context.window.AIA_EPISODES;
if (!Array.isArray(raw) || !raw.length) throw new Error('No episodes found in episodes.js.');

const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const json = value => JSON.stringify(value, null, 2).replace(/</g, '\\u003c');
const fmt = date => new Date(date + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const secs = time => String(time).split(':').map(Number).reduce((a, b) => a * 60 + b, 0);
const url = value => {
  if (!value) return '';
  try { const u = new URL(value); return ['https:', 'http:'].includes(u.protocol) ? u.href : ''; }
  catch { return ''; }
};
const youtubeId = value => {
  try {
    const u = new URL(value);
    const host = u.hostname.replace(/^www\./, '');
    if (!['youtube.com', 'youtu.be', 'm.youtube.com'].includes(host)) return '';
    const id = host === 'youtu.be' ? u.pathname.split('/')[1] : u.searchParams.get('v') || u.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];
    return /^[\w-]{11}$/.test(id || '') ? id : '';
  } catch { return ''; }
};
const episodeId = e => 'ep-' + e.n;
const EPISODES = raw.filter(e => e.n != null).map(e => {
  const id = episodeId(e);
  if (!/^ep-\d+$/.test(id) || !/^\d{4}-\d{2}-\d{2}$/.test(e.date) || !e.name || !Number.isFinite(e.mins)) {
    throw new Error('Invalid episode record: ' + JSON.stringify({ id, name: e.name, date: e.date, mins: e.mins }));
  }
  return { ...e, id, label: 'EP ' + e.n, pageTitle: e.title || e.name, canonical: SITE + '/episodes/' + id + '/' };
}).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
if (new Set(EPISODES.map(e => e.id)).size !== EPISODES.length) throw new Error('Duplicate episode IDs.');
// Fail fast before writing any generated page. Bonus records are not included.
const EPISODE_TAXONOMY = new Map(EPISODES.map(e => [e.id, taxonomyLabels(e)]));

const icon = key => '<i class="' + CHANNELS[key].icon + '" aria-hidden="true"></i>';
function channelButtons(src, keys = LISTEN, options = {}) {
  return keys.filter(k => url(src[k])).map((k, i) => {
    const c = CHANNELS[k];
    const cls = 'btn ch ch-' + k + (options.primary && i === 0 ? ' btn-primary' : '') + (options.iconOnly ? ' icon-only' : '');
    return '<a class="' + cls + '" href="' + esc(url(src[k])) + '" target="_blank" rel="noopener" ' +
      (options.iconOnly ? 'aria-label="' + esc(c.name) + '" title="' + esc(c.name) + '"' : '') + '>' +
      icon(k) + (options.iconOnly ? '' : esc(options.verbs ? c.verb + ' ' + c.name : c.name)) + '</a>';
  }).join('\n');
}
function subGroup(label, keys) {
  const links = keys.filter(k => url(SHOW[k])).map(k => {
    const c = CHANNELS[k];
    return '<a class="sub-link ch-' + k + '" href="' + esc(url(SHOW[k])) + '" target="_blank" rel="noopener"><span class="sub-icon">' +
      icon(k) + '</span><span><strong>' + esc(c.name) + '</strong><small>' + esc(c.note) + '</small></span></a>';
  }).join('\n');
  return links ? '<div class="sub-group"><span class="eyebrow">' + esc(label) + '</span>' + links + '</div>' : '';
}
function shell({ prefix, title, description, canonical, content, schema, image }) {
  const fullTitle = title + ' — Asians in Art';
  const socialImage = image || SITE + '/apple-touch-icon.png';
  return `<!doctype html>
<!-- Generated by scripts/generate-episode-pages.cjs. Edit episodes.js, not this file. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="icon" type="image/png" href="${prefix}apple-touch-icon.png">
<link rel="apple-touch-icon" href="${prefix}apple-touch-icon.png">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Asians in Art">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(socialImage)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/js/brands.min.js"></script>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/js/solid.min.js"></script>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/js/fontawesome.min.js"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400&display=swap">
<link rel="stylesheet" href="${prefix}styles.css">
<link rel="stylesheet" href="${prefix}episode-pages.css">
<script type="application/ld+json">
${json(schema)}
</script>
</head>
<body class="archive-page">
<header class="site-head">
  <div class="wrap">
    <a class="brand" href="${prefix}index.html">
      <img src="${prefix}apple-touch-icon.png" alt="" width="44" height="44">
      <span>Asians in Art</span>
    </a>
    <nav class="nav" aria-label="Sections">
      <a href="${prefix}index.html#episodes">Episodes</a>
      <a href="${prefix}index.html#about">About</a>
      <a href="${prefix}index.html#sponsorship">Sponsorship</a>
    </nav>
    <details class="subscribe">
      <summary class="btn btn-primary"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Subscribe</summary>
      <div class="sub-panel" aria-label="Our channels">
        ${subGroup('Listen and watch', LISTEN)}
        ${subGroup('Follow us', FOLLOW)}
      </div>
    </details>
  </div>
</header>
${content}
<footer class="site-foot">
  <div class="wrap">
    <span>&copy; <span id="archiveYear">${EPISODES[0].date.slice(0, 4)}</span> Neon Cities Production</span>
    <p class="contact-prompt">Have a suggestion? <a class="contact-email" id="contactEmail">We'd love to hear from you.</a></p>
    <a href="${prefix}editorial-policy.html">Editorial Standards &amp; AI Policy</a>
    <div class="btn-row" aria-label="Our channels">${channelButtons(SHOW, ALL, { iconOnly: true })}</div>
  </div>
</footer>
<script>
(function () {
  const subscribe = document.querySelector('details.subscribe');
  document.getElementById('archiveYear').textContent = new Date().getFullYear();
  document.getElementById('contactEmail').href = 'mailto:' + ['hello', 'asiansinart.com'].join('@');
  document.addEventListener('click', event => { if (subscribe.open && !subscribe.contains(event.target)) subscribe.open = false; });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && subscribe.open) { subscribe.open = false; subscribe.querySelector('summary').focus(); }
  });
})();
</script>
</body>
</html>
`;
}
const tagHTML = e => (e.tags || []).map(t => '<span class="tag" data-t="' + esc(t) + '">' + esc(TAGS[t] || t) + '</span>').join('');
const meta = e => '<span class="epno">' + esc(e.label) + '</span><time datetime="' + esc(e.date) + '">' + esc(fmt(e.date)) + '</time><span>' + esc(e.mins) + ' min</span>';
const bodyParagraphs = text => String(text || '').split(/\n\s*\n/).filter(p => p.trim()).map(p => '<p>' + esc(p.trim()).replace(/\n/g, '<br>') + '</p>').join('\n');
function chapters(e) {
  if (!(e.moments || []).length) return '';
  return '<section class="episode-section" aria-labelledby="chaptersTitle"><h2 id="chaptersTitle">Chapters</h2><ol class="chapters">' + e.moments.map(m => {
    const t = secs(m.at);
    const href = url(e.yt);
    let target = '';
    if (href && Number.isFinite(t)) {
      const u = new URL(href); u.searchParams.set('t', t + 's'); target = u.href;
    }
    const content = '<time' + (Number.isFinite(t) ? ' datetime="PT' + t + 'S"' : '') + '>' + esc(m.at) + '</time><span>' + esc(m.text) + '</span>';
    return '<li>' + (target ? '<a href="' + esc(target) + '" target="_blank" rel="noopener">' + content + '</a>' : '<span class="row">' + content + '</span>') + '</li>';
  }).join('\n') + '</ol></section>';
}
function mentioned(e) {
  const links = (e.links || []).filter(l => url(l.url) && l.label);
  return links.length ? '<section class="episode-section" aria-labelledby="mentionedTitle"><h2 id="mentionedTitle">Mentioned in this episode</h2><ul class="links">' + links.map(l => '<li><a href="' + esc(url(l.url)) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a></li>').join('\n') + '</ul></section>' : '';
}
function episodeSchema(e) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'PodcastEpisode',
    '@id': e.canonical + '#episode',
    'url': e.canonical,
    'name': e.pageTitle,
    'description': e.description || e.blurb,
    'datePublished': e.date,
    'duration': 'PT' + e.mins + 'M',
    'inLanguage': 'en',
    'partOfSeries': { '@id': SERIES_ID, '@type': 'PodcastSeries', 'name': 'Asians in Art', 'url': SITE + '/' },
    'publisher': { '@type': 'Organization', 'name': 'Neon Cities Production', 'url': SITE + '/' },
    'author': [{ '@type': 'Person', 'name': 'Karuna Shinsho' }, { '@type': 'Person', 'name': 'Szewah Chin' }],
    'publishingPrinciples': SITE + '/editorial-policy.html'
  };
  data.episodeNumber = e.n;
  data.contributor = e.name.split(/\s+&\s+/).map(name => ({ '@type': 'Person', name }));
  const taxonomy = EPISODE_TAXONOMY.get(e.id);
  data.genre = taxonomy.discipline;
  // Geography is a diaspora/subject tag, not necessarily a filming location.
  // Keep geography and broad editorial themes as keywords, and preserve the
  // more specific, existing about topics below.
  data.keywords = [...new Set([...taxonomy.geography, ...taxonomy.theme])];
  data.temporalCoverage = e.taxonomy.era.map(term => ERA_COVERAGE[term]);
  if ((e.themes || []).length) data.about = e.themes.map(name => ({ '@type': 'Thing', name }));
  const platformLinks = LISTEN.map(k => url(e[k])).filter(Boolean);
  if (platformLinks.length) data.sameAs = platformLinks;
  return data;
}
function episodeNav(e, i) {
  const newer = EPISODES[i - 1], older = EPISODES[i + 1];
  const link = (item, direction) => item ? '<a class="episode-nav-link" href="../' + item.id + '/"><span class="eyebrow">' + direction + '</span><strong>' + esc(item.pageTitle) + '</strong><span class="episode-nav-meta">' + esc(item.label + ' · ' + item.name) + '</span></a>' : '';
  return '<nav class="episode-next-prev" aria-label="Previous and next episodes">' + link(older, '← Older episode') + link(newer, 'Newer episode →') + '</nav>';
}
function episodePage(e, i) {
  const video = youtubeId(e.yt);
  const player = video ? `<div class="episode-media"><div class="episode-player">
      <iframe src="https://www.youtube-nocookie.com/embed/${video}" title="${esc(e.pageTitle)} — interview video" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
    </div><a class="episode-video-fallback" href="${esc(url(e.yt))}" target="_blank" rel="noopener">Open video on YouTube</a></div>` : '';
  const content = `<main>
  <article aria-labelledby="episodeTitle">
    <div class="wrap episode-wrap">
      <nav class="episode-breadcrumb" aria-label="Breadcrumb"><a href="../">All interviews</a><span aria-hidden="true">/</span><span>${esc(e.label)}</span></nav>
      <div class="episode-hero${video ? ' has-video' : ''}">
        <div class="episode-intro">
          <div class="episode-meta">${meta(e)}</div>
          <h1 id="episodeTitle">${esc(e.pageTitle)}</h1>
          <p class="episode-guest">${esc(e.name)}${e.role ? ' · ' + esc(e.role) : ''}</p>
          ${e.blurb ? '<p class="episode-lede">' + esc(e.blurb) + '</p>' : ''}
          <div class="episode-listen">
            <h2>Watch or listen</h2>
            <div class="btn-row">${channelButtons(e, LISTEN, { verbs: true, primary: true })}</div>
          </div>
          ${(e.tags || []).length ? '<div class="episode-tags">' + tagHTML(e) + '</div>' : ''}
        </div>
        ${player}
      </div>
      <div class="episode-content">
        <div class="episode-main">
          <section class="episode-section" aria-labelledby="notesTitle">
            <h2 id="notesTitle">Episode notes</h2>
            <div class="episode-notes prose">${bodyParagraphs(e.description || e.blurb)}</div>
          </section>
          ${chapters(e)}
          ${mentioned(e)}
        </div>
        <aside class="episode-aside" aria-label="Episode context">
          ${(e.themes || []).length ? '<section class="episode-aside-section"><h2>In this episode</h2><ul class="themes">' + e.themes.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></section>' : ''}
          ${e.goodFor ? '<section class="episode-aside-section"><h2>Good for</h2><p>' + esc(e.goodFor) + '</p></section>' : ''}
        </aside>
      </div>
      ${episodeNav(e, i)}
      <p class="episode-return"><a class="btn" href="../">← All interviews</a></p>
    </div>
  </article>
</main>`;
  return shell({ prefix: '../../', title: e.pageTitle, description: e.blurb || e.description || e.pageTitle, canonical: e.canonical, content, schema: episodeSchema(e), image: video ? 'https://i.ytimg.com/vi/' + video + '/hqdefault.jpg' : '' });
}
function archivePage() {
  const canonical = SITE + '/episodes/';
  const description = 'Explore the Asians in Art oral history archive: long-form interviews with Asian and Asian diaspora artists.';
  const cards = EPISODES.map(e => `<a class="card" href="${esc(e.id)}/"${e.tags?.[0] ? ' data-t="' + esc(e.tags[0]) + '"' : ''}>
      <div class="card-top"><span class="epno">${esc(e.label)}</span><span><time datetime="${esc(e.date)}">${esc(fmt(e.date))}</time> · ${esc(e.mins)} min</span></div>
      <h3>${esc(e.name)}</h3>
      ${e.role ? '<p class="role">' + esc(e.role) + '</p>' : ''}
      <p class="blurb">${esc(e.blurb || e.pageTitle)}</p>
      <div class="card-foot">${tagHTML(e)}</div>
    </a>`).join('\n');
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': canonical + '#webpage', 'url': canonical, 'name': 'Interview archive — Asians in Art', 'description': description, 'inLanguage': 'en', 'about': { '@id': SERIES_ID }, 'mainEntity': { '@type': 'ItemList', 'numberOfItems': EPISODES.length, 'itemListElement': EPISODES.map((e, i) => ({ '@type': 'ListItem', 'position': i + 1, 'url': e.canonical, 'name': e.pageTitle })) } };
  const content = `<main>
  <section class="wrap episode-wrap archive-index" aria-labelledby="archiveTitle">
    <nav class="episode-breadcrumb" aria-label="Breadcrumb"><a href="../index.html">Home</a><span aria-hidden="true">/</span><span>Interview archive</span></nav>
    <div class="archive-heading">
      <h1 id="archiveTitle">Interview archive</h1>
      <p class="episode-lede">Long-form conversations with Asian and Asian diaspora artists, in their own words.</p>
      <div class="archive-index-actions"><span class="count">${EPISODES.length} interviews · Newest first</span><a class="btn" href="../index.html#episodes">Search and filter episodes</a></div>
    </div>
    <div class="grid">${cards}</div>
  </section>
</main>`;
  return shell({ prefix: '../', title: 'Interview archive', description, canonical, content, schema });
}
function write(rel, content) {
  const dest = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, content, 'utf8');
}
for (const [i, e] of EPISODES.entries()) write('episodes/' + e.id + '/index.html', episodePage(e, i));
write('episodes/index.html', archivePage());
const locations = [SITE + '/', SITE + '/editorial-policy.html', SITE + '/episodes/', ...EPISODES.map(e => e.canonical)];
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + locations.map(loc => '  <url><loc>' + esc(loc) + '</loc></url>').join('\n') + '\n</urlset>\n');
console.log('Generated ' + EPISODES.length + ' episode pages, the archive index and sitemap.'); 
