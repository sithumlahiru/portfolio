// Side menu shared by every page under /site/.
// Lists the tool pages, and the sections of the page you're on (taken from [data-nav] / [data-nav-sub] elements).
// A page can mark where the phone menu button goes with [data-nav-slot]; otherwise a small top bar is added on phones.
(() => {
  const PAGES = [
    { href: '/site/', title: 'Overview', desc: 'Everything under /site/', icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' },
    { href: '/site/seo/', title: 'SEO console', desc: 'Search and sharing settings', icon: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>' },
    { href: '/site/styles/', title: 'Styles', desc: 'Colours, fonts, text styles', icon: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 22 9.8C22 6 17.5 3 12 3Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15.5" cy="7.5" r="1"/>' },
  ];
  const FILES = [
    { href: '/robots.txt', title: 'robots.txt' },
    { href: '/sitemap.xml', title: 'sitemap.xml' },
    { href: '/media/share.png', title: 'Share image' },
  ];
  const host = location.hostname;
  const ENV = host === 'sithum.design' || host === 'www.sithum.design' ? ['Live', 'live']
    : host.startsWith('staging-') ? ['Staging', 'staging']
    : /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host) ? ['Local', 'local'] : ['Preview', 'staging'];

  const css = `
:root{--sn-w:0px}
@media (min-width:900px){:root{--sn-w:248px}body{padding-left:var(--sn-w)}}
.sn{position:fixed;inset:0 auto 0 0;z-index:50;width:248px;display:flex;flex-direction:column;background:#fff;border-right:1px solid #e4e4e4;font:500 14px/1.4 "Host Grotesk",system-ui,sans-serif;letter-spacing:-.01em;color:#121212;-webkit-font-smoothing:antialiased}
.sn *{box-sizing:border-box}
.sn a{color:inherit;text-decoration:none}
.sn-head{display:flex;align-items:center;gap:10px;padding:16px 20px;border-bottom:1px solid #eee}
.sn-head img{width:22px;height:22px}
.sn-head b{display:block;font-weight:600;font-size:14px}
.sn-head small{display:block;color:#767676;font-size:12px;font-weight:400}
.sn-env{margin-left:auto;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;letter-spacing:.02em}
.sn-env.local{background:#ebebeb;color:#555}.sn-env.staging{background:#fff3d6;color:#8a5a00}.sn-env.live{background:#dcf5e6;color:#1a7f4b}
.sn-scroll{position:relative;flex:1;overflow-y:auto;padding:12px 12px 20px;overscroll-behavior:contain}
.sn-label{margin:16px 8px 6px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:#8a8a8a}
.sn-label:first-child{margin-top:4px}
.sn-page{display:grid;grid-template-columns:20px 1fr;gap:2px 10px;align-items:center;padding:8px;border-radius:8px;transition:background .15s}
.sn-page:hover{background:#f4f4f4}
.sn-page svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;color:#555}
.sn-page b{font-weight:600}
.sn-page small{grid-column:2;color:#767676;font-size:12px;font-weight:400;line-height:1.3}
.sn-page[aria-current=page]{background:#121212;color:#fff}
.sn-page[aria-current=page] svg{color:#fff}
.sn-page[aria-current=page] small{color:rgba(255,255,255,.65)}
.sn-toc{list-style:none;margin:6px 0 10px 17px;padding:0 0 0 0;border-left:1px solid #e4e4e4}
.sn-toc a{display:block;margin-left:-1px;padding:5px 10px 5px 12px;border-left:2px solid transparent;color:#767676;font-size:13px;transition:color .15s,border-color .15s}
.sn-toc a:hover{color:#121212}
.sn-toc li.sub a{padding-left:24px;font-size:12.5px}
.sn-toc a[aria-current=true]{color:#121212;font-weight:600;border-left-color:#1951d4}
.sn-link{display:flex;align-items:center;justify-content:space-between;padding:7px 8px;border-radius:8px;color:#555;font-size:13px}
.sn-link:hover{background:#f4f4f4;color:#121212}
.sn-link span{color:#aaa;font-size:12px}
.sn-foot{padding:12px 20px 16px;border-top:1px solid #eee;font-size:12px;color:#8a8a8a;font-weight:400}
.sn a:focus-visible,.sn button:focus-visible{outline:2px solid #1951d4;outline-offset:1px}
.sn-btn{all:unset;box-sizing:border-box;display:inline-grid;place-items:center;width:36px;height:36px;border-radius:8px;cursor:pointer;color:inherit;flex:none}
.sn-btn:hover{background:rgba(127,127,127,.15)}
.sn-btn:focus-visible{outline:2px solid #1951d4}
.sn-btn svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
.sn-close{position:absolute;top:12px;right:10px;display:none}
.sn-bar{position:sticky;top:0;z-index:40;display:none;align-items:center;gap:8px;padding:10px 12px;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);border-bottom:1px solid #eee;font:600 15px/1 "Host Grotesk",system-ui,sans-serif}
.sn-scrim{position:fixed;inset:0;z-index:49;background:rgba(18,18,18,.4);opacity:0;pointer-events:none;transition:opacity .2s}
@media (max-width:899px){
  .sn{transform:translateX(-100%);transition:transform .25s cubic-bezier(.16,1,.3,1);width:min(300px,86vw)}
  html.sn-open .sn{transform:none;box-shadow:0 0 40px rgba(0,0,0,.18)}
  html.sn-open .sn-scrim{opacity:1;pointer-events:auto}
  html.sn-open{overflow:hidden}
  .sn-close{display:inline-grid}
  .sn-head{padding-right:56px}
  .sn-bar{display:flex}
}
@media (min-width:900px){[data-nav-slot] .sn-btn{display:none}}
@media (prefers-reduced-motion:reduce){.sn,.sn-scrim{transition:none}}`;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

  const here = location.pathname.replace(/index\.html$/, '').replace(/([^/])$/, '$1/');
  const current = PAGES.find((p) => p.href === here) || null;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // sections of this page
  const targets = [...document.querySelectorAll('[data-nav],[data-nav-sub]')];
  for (const el of targets) if (!el.id) el.id = 'nav-' + slug(el.dataset.nav || el.dataset.navSub);
  const toc = targets.length ? `<ul class="sn-toc">${targets.map((el) => {
    const sub = el.hasAttribute('data-nav-sub');
    return `<li class="${sub ? 'sub' : ''}"><a href="#${el.id}">${esc(sub ? el.dataset.navSub : el.dataset.nav)}</a></li>`;
  }).join('')}</ul>` : '';

  const menuIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  const closeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  const nav = document.createElement('nav');
  nav.className = 'sn';
  nav.id = 'site-nav';
  nav.setAttribute('aria-label', 'Site tools');
  nav.innerHTML = `
    <div class="sn-head">
      <img src="/favicon-32.png" alt="">
      <div><b>Site tools</b><small>sithum.design</small></div>
      <span class="sn-env ${ENV[1]}" title="You’re viewing the ${ENV[0].toLowerCase()} copy of the site">${ENV[0]}</span>
      <button class="sn-btn sn-close" type="button" aria-label="Close menu">${closeIcon}</button>
    </div>
    <div class="sn-scroll">
      <p class="sn-label">Pages</p>
      ${PAGES.map((p) => `
        <a class="sn-page" href="${p.href}"${p === current ? ' aria-current="page"' : ''}>
          <svg viewBox="0 0 24 24" aria-hidden="true">${p.icon}</svg><b>${esc(p.title)}</b><small>${esc(p.desc)}</small>
        </a>${p === current ? toc : ''}`).join('')}
      <p class="sn-label">Site files</p>
      ${FILES.map((f) => `<a class="sn-link" href="${f.href}" target="_blank" rel="noopener">${esc(f.title)}<span>↗</span></a>`).join('')}
      <p class="sn-label">Open</p>
      <a class="sn-link" href="/">This copy of the site<span>→</span></a>
      <a class="sn-link" href="https://sithum.design" target="_blank" rel="noopener">Live site<span>↗</span></a>
      <a class="sn-link" href="https://staging-portfolio.sithumlahiru-ux.workers.dev" target="_blank" rel="noopener">Staging site<span>↗</span></a>
      <a class="sn-link" href="https://github.com/sithumlahiru/portfolio" target="_blank" rel="noopener">GitHub repo<span>↗</span></a>
    </div>
    <div class="sn-foot">Hidden from search engines</div>`;
  const scrim = document.createElement('div');
  scrim.className = 'sn-scrim';
  document.body.prepend(nav, scrim);

  // phone menu button: in the page's own bar if it has a slot, else a small sticky bar
  const toggle = document.createElement('button');
  toggle.className = 'sn-btn';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'Open menu');
  toggle.setAttribute('aria-controls', 'site-nav');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.innerHTML = menuIcon;
  const slot = document.querySelector('[data-nav-slot]');
  if (slot) slot.prepend(toggle);
  else {
    const bar = document.createElement('div');
    bar.className = 'sn-bar';
    bar.append(toggle, document.createTextNode(current ? current.title : 'Site tools'));
    scrim.after(bar);
  }

  const setOpen = (open) => {
    document.documentElement.classList.toggle('sn-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) nav.querySelector('.sn-close').focus(); else if (matchMedia('(max-width:899px)').matches) toggle.focus();
  };
  toggle.onclick = () => setOpen(true);
  nav.querySelector('.sn-close').onclick = () => setOpen(false);
  scrim.onclick = () => setOpen(false);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.documentElement.classList.contains('sn-open')) setOpen(false); });
  nav.addEventListener('click', (e) => { if (e.target.closest('.sn-toc a')) document.documentElement.classList.remove('sn-open'); });

  // highlight the section in view
  const links = new Map([...nav.querySelectorAll('.sn-toc a')].map((a) => [a.hash.slice(1), a]));
  if (links.size) {
    const spy = () => {
      const line = innerHeight * 0.3;
      let active = targets[0];
      for (const el of targets) if (el.getBoundingClientRect().top <= line) active = el;
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) active = targets[targets.length - 1];
      for (const [id, a] of links) a.setAttribute('aria-current', String(id === active.id));
      const a = links.get(active.id);
      const box = nav.querySelector('.sn-scroll');
      if (a && (a.offsetTop < box.scrollTop || a.offsetTop > box.scrollTop + box.clientHeight - 40)) box.scrollTop = a.offsetTop - box.clientHeight / 2;
    };
    let raf = 0;
    addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(spy); }, { passive: true });
    addEventListener('resize', spy);
    spy();
  }
})();
