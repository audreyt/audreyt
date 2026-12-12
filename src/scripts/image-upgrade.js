// Upgrade noscript <img> to best supported format; upgrade video poster
Promise.all([window.__avif,window.__webp]).then(function(r){
  var ext=r[0]?'.avif':r[1]?'.webp':'.jpg';
  document.querySelectorAll('noscript').forEach(function(ns){
    var html=ns.textContent;
    if(html.indexOf('<img ')===-1)return;
    if(ext!=='.jpg')html=html.replace(/\.jpg(?=["'\s])/g,ext);
    var tmp=document.createElement('div');tmp.innerHTML=html;
    var img=tmp.querySelector('img');
    if(img)ns.parentNode.insertBefore(img,ns);
  });
  document.querySelectorAll('[data-poster]').forEach(function(v){v.poster=v.dataset.poster+ext});
});

// Hamburger menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navCheck = document.getElementById('nav-check');

const closeMenu = () => {
    navCheck.checked = false;
    hamburger.setAttribute('aria-expanded', 'false');
};
hamburger.setAttribute('aria-controls', navLinks.id);
closeMenu();
matchMedia('(max-width: 960px)').addEventListener('change', closeMenu);

navCheck.addEventListener('change', () => {
    const open = navCheck.checked;
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
        const firstLink = navLinks.querySelector('a');
        if (firstLink) firstLink.focus();
    }
});

hamburger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navCheck.checked = !navCheck.checked;
        navCheck.dispatchEvent(new Event('change'));
    }
});

navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMenu);
});

// Lightbox keyboard (arrows) & swipe navigation
const lbIds = Array.from(document.querySelectorAll('.lightbox'), box => box.id);
let portraitOpener;
function syncGallery() {
    const box = document.querySelector('.lightbox:target');
    if (!box && !portraitOpener) return;
    document.querySelectorAll('body > :is(nav,header,footer,.skip-link), main > :not(.lightbox)').forEach(el => {
        el.inert = !!box;
    });
    if (box) {
        portraitOpener ??= document.querySelector(`a[href="#${box.id}"]:not(.lightbox a)`);
        box.querySelector('.lb-close').focus({ preventScroll: true });
    } else {
        portraitOpener.focus({ preventScroll: true });
        portraitOpener = null;
    }
}
window.addEventListener('hashchange', syncGallery);
syncGallery();

const lbNav = (dir) => {
    const m = location.hash.match(/^#lb-(\d+)$/);
    if (!m) return false;
    const i = lbIds.indexOf(m[0].slice(1));
    const next = i + dir;
    if (next >= 0 && next < lbIds.length) { location.hash = '#' + lbIds[next]; return true; }
    return false;
};
let touchX = 0;
document.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) lbNav(dx < 0 ? 1 : -1);
});

document.addEventListener('keydown', (e) => {
    if (siteIndex.open) return;
    const box = document.querySelector('.lightbox:target');
    if (box && e.key === 'Tab') {
        const links = box.querySelectorAll('a:not([tabindex="-1"])');
        const first = links[0], last = links[links.length - 1];
        if (document.activeElement === (e.shiftKey ? first : last)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
        }
    }
    if (e.key === 'Escape') {
        if (navCheck.checked) { closeMenu(); hamburger.focus(); }
        document.querySelector('.lightbox:target .lb-close')?.click();
    }
    if (e.key === 'ArrowRight') lbNav(1);
    if (e.key === 'ArrowLeft') lbNav(-1);
});
document.addEventListener('click', (e) => {
    if (portraitOpener && e.target.closest('.lb-close, .lb-backdrop')) {
        e.preventDefault();
        location.hash = portraitOpener.closest('[id]').id;
    }
    if (navCheck.checked && !navLinks.contains(e.target) && !hamburger.contains(e.target) && e.target !== navCheck) {
        closeMenu();
    }
});

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.01, rootMargin: '0px 0px -48px 0px' });
    reveals.forEach(el => observer.observe(el));
} else {
    reveals.forEach(el => el.classList.add('visible'));
}

const spyTargets = Array.from(document.querySelectorAll('header[id], main section[id]'));
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const navFilm = document.querySelector('.nav-links a.nav-film');
const railAnchors = document.querySelectorAll('.folio-rail a[href^="#"]');
const navLogo = document.querySelector('.nav-logo');
const navGroup = {
    essays: '#essays', poems: '#essays', publications: '#essays',
    work: '#work',
    film: 'film',
    dialogue: '#dialogue',
    about: '#about', recognition: '#about', background: '#about',
    connect: '#connect',
};
const siteIndex = document.getElementById('site-index');
const query = document.getElementById('index-query');
const contents = siteIndex.querySelector('ol');
const results = siteIndex.querySelector('.index-results');
const statusLine = siteIndex.querySelector('.index-status');
const searchButton = document.querySelector('.index-trigger');

function openIndex() {
    closeMenu();
    const en = langCb.checked;
    query.placeholder = en ? 'Essays, talks, publications…' : '文章、演講、著作⋯';
    query.value = '';
    siteIndex.showModal();
    const sections = new Map(Array.from(railAnchors, link => [
        link.hash.slice(1), link.querySelector('.rail-name').innerText.trim()
    ]));
    const entries = new Map();
    for (const link of document.querySelectorAll('.folio-rail ol a, main a:not(.lightbox a)')) {
        if (!link.getClientRects().length || link.hash.startsWith('#lb-')) continue;
        const title = Array.from(link.querySelectorAll('.rail-name, h3, .award-name, .connect-name, .film-cta-k'))
            .find(node => node.getClientRects().length);
        const label = (title?.innerText || link.getAttribute('aria-label') || link.innerText).trim().replace(/\s+/g, ' ');
        if (!label) continue;
        const section = link.closest('section')?.id;
        const category = sections.get(section) || (section === 'focus' ? (en ? 'In focus' : '精選作品') : '');
        const text = link.closest('.pub-list li')?.innerText || link.innerText;
        const previous = entries.get(link.href);
        const words = [previous?.words, label, category, text].join(' ').toLowerCase();
        entries.set(link.href, { label, category, words, link });
    }
    query.oninput = () => {
        const term = query.value.trim().toLowerCase();
        contents.hidden = !!term;
        results.hidden = !term;
        results.replaceChildren();
        if (!term) {
            statusLine.textContent = en ? 'Contents' : '目錄';
            return;
        }
        const terms = term.split(/\s+/);
        for (const { label, category, words, link } of entries.values()) {
            if (!terms.every(t => words.includes(t))) continue;
            const row = document.createElement('li');
            const a = document.createElement('a');
            a.href = link.href;
            a.target = link.target;
            a.rel = link.rel;
            if (category) {
                const small = document.createElement('small');
                small.textContent = category;
                a.append(small);
            }
            a.append(label);
            row.append(a);
            results.append(row);
        }
        const n = results.childElementCount;
        statusLine.textContent = n
            ? (en ? `${n} ${n === 1 ? 'result' : 'results'}` : `找到 ${n} 筆`)
            : (en ? 'No matches. Try a title, topic or name.' : '查無結果。請試試篇名、主題或人名。');
        results.scrollTop = 0;
    };
    query.oninput();
}

searchButton.addEventListener('click', openIndex);
siteIndex.addEventListener('click', e => {
    if (e.target.closest('.search-close, a')) siteIndex.close();
});
siteIndex.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        e.preventDefault();
        siteIndex.close();
    }
    if (e.key === 'Enter' && e.target === query && !e.isComposing) {
        results.querySelector('a')?.click();
    }
});
document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !document.querySelector('.lightbox:target')) {
        e.preventDefault();
        if (siteIndex.open) query.select();
        else {
            searchButton.focus({ preventScroll: true });
            openIndex();
        }
    }
});

function setActiveSpy(id) {
    const mapped = navGroup[id];
    navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === mapped));
    if (navFilm) navFilm.classList.toggle('active', mapped === 'film');
    railAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    navLogo.classList.toggle('active', id === 'top' || id === 'focus');
}

function updateSpy() {
    const line = Math.min(window.innerHeight * 0.34, 280);
    let current = spyTargets[0]?.id || 'top';
    for (const el of spyTargets) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= line) current = el.id;
    }
    if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 48) {
        current = spyTargets[spyTargets.length - 1]?.id || current;
    }
    setActiveSpy(current);
}

let spyRaf = 0;
window.addEventListener('scroll', () => {
    if (spyRaf) return;
    spyRaf = requestAnimationFrame(() => { spyRaf = 0; updateSpy(); });
}, { passive: true });
updateSpy();

// Three-state theme toggle (auto -> opposite -> third)
const themeBtn = document.getElementById('theme-btn');
const mqThemeDark = matchMedia('(prefers-color-scheme: dark)');

function syncThemeBtn() {
    if (!themeBtn) return;
    const explicit = document.documentElement.getAttribute('data-theme');
    const mode = explicit || 'auto';
    themeBtn.setAttribute('data-mode', mode);
    const next = nextTheme();
    const zh = document.documentElement.lang === 'zh-TW';
    const names = zh ? {auto: '跟隨系統', dark: '深色', light: '淺色'}
        : {auto: 'system', dark: 'dark', light: 'light'};
    const label = zh ? `目前${names[mode]}，切換至${names[next]}` : `Theme: ${names[mode]}. Switch to ${names[next]}`;
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('title', label);
}

function nextTheme() {
    const current = document.documentElement.dataset.theme;
    const system = mqThemeDark.matches ? 'dark' : 'light';
    if (!current) return system === 'dark' ? 'light' : 'dark';
    return current === system ? 'auto' : system;
}

if (themeBtn) {
    mqThemeDark.addEventListener('change', syncThemeBtn);
    themeBtn.addEventListener('click', () => {
        const next = nextTheme();

        document.documentElement.classList.add('theming');
        if (next !== 'auto') {
            document.documentElement.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) {}
        } else {
            document.documentElement.removeAttribute('data-theme');
            try { localStorage.removeItem('theme'); } catch (e) {}
        }
        syncThemeBtn();
        window.dispatchEvent(new CustomEvent('themechange'));
        setTimeout(() => document.documentElement.classList.remove('theming'), 380);
    });
}

// Language toggle with scroll-anchor preservation
const langCb = document.getElementById('lang-en');
const langToggle = document.querySelector('.lang-toggle');
let readingAnchor;

function currentAnchorTarget() {
    let best = null;
    let bestDist = Infinity;
    for (const el of spyTargets) {
        const top = el.getBoundingClientRect().top;
        const dist = Math.abs(top - 100);
        if (dist < bestDist) { bestDist = dist; best = { el, top }; }
    }
    return best;
}

langToggle.addEventListener('click', () => {
    readingAnchor = window.scrollY > 120 ? currentAnchorTarget() : null;
});
langCb.addEventListener('change', () => {
    const anchor = readingAnchor;
    readingAnchor = null;
    const isEn = langCb.checked;
    document.documentElement.setAttribute('lang', isEn ? 'en-GB' : 'zh-TW');
    document.title = isEn ? 'Audrey Tang \u00b7 Cyber Ambassador' : '\u5510\u9cf3 \u00b7 \u6578\u4f4d\u6cbb\u7406\u5927\u4f7f';
    try { localStorage.setItem('lang', isEn ? 'en-GB' : 'zh-TW'); } catch (e) {}
    try {
        const u = new URL(location.href);
        if (u.searchParams.has('lang')) {
            u.searchParams.delete('lang');
            history.replaceState(null, '', u.pathname + u.search + u.hash);
        }
    } catch (e) {}
    document.getElementById('lang-announce').textContent = isEn ? 'Language switched to English' : '語言已切換為華文';
    localizeLinks();
    if (anchor) {
        document.fonts.ready.then(() => {
            const delta = anchor.el.getBoundingClientRect().top - anchor.top;
            if (Math.abs(delta) > 1) window.scrollBy({top: delta, behavior: 'instant'});
        });
    }
});

function localizeLinks() {
    const zh = document.documentElement.lang === 'zh-TW';
    const q = zh ? '?lang=zh' : '?lang=en';
    langToggle.setAttribute('aria-label', zh ? '目前為華文，切換至 English' : 'English. Switch to 華文');
    hamburger.setAttribute('aria-label', zh ? '選單' : 'Menu');
    if (searchButton) searchButton.setAttribute('title', zh ? '搜尋與目錄（\u2318K）' : 'Search & site index (\u2318K)');
    syncThemeBtn();
    document.querySelectorAll('a[data-box-link]').forEach((a) => { a.href = 'https://audreyt.box/' + q; });
    document.querySelectorAll('.selection-grid a[href^="/"], .essay-card:not([lang])[href^="/"], .poem-card[href^="/"]').forEach(a => {
        a.setAttribute('href', a.pathname + q + a.hash);
    });
}
localizeLinks();
langToggle.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); langToggle.click(); }
});
