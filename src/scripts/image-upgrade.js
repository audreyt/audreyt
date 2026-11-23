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

// Nav shadow on scroll
window.addEventListener('scroll', () => {
    document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Hamburger menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navCheck = document.getElementById('nav-check');

const isMobileMenu = () => getComputedStyle(hamburger).display !== 'none';

const closeMenu = () => {
    navCheck.checked = false;
    hamburger.setAttribute('aria-expanded', 'false');
    if (isMobileMenu()) navLinks.setAttribute('aria-hidden', 'true');
};

navCheck.addEventListener('change', () => {
    const open = navCheck.checked;
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    navLinks.setAttribute('aria-hidden', open ? 'false' : 'true');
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
const lbIds = ['lb-1', 'lb-2', 'lb-3'];
const lbExit = { 'lb-1': '#about', 'lb-2': '#film', 'lb-3': '#connect' };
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
    if (e.key === 'Escape') {
        if (navCheck.checked) { closeMenu(); hamburger.focus(); }
        if (location.hash.startsWith('#lb-')) {
            const id = location.hash.slice(1);
            location.hash = lbExit[id] || '#about';
        }
    }
    if (e.key === 'ArrowRight') lbNav(1);
    if (e.key === 'ArrowLeft') lbNav(-1);
});
document.addEventListener('click', (e) => {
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

// Scroll-spy for top nav AND desktop folio rail
const spyTargets = Array.from(document.querySelectorAll('header[id], main section[id]'));
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const railAnchors = document.querySelectorAll('.folio-rail a[href^="#"]');
const navLogo = document.querySelector('.nav-logo');

function setActiveSpy(id) {
    navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    railAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    navLogo.classList.toggle('active', id === 'top');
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
    const label = mode === 'dark'
        ? 'Theme: Night (click for Light)'
        : mode === 'light'
            ? 'Theme: Paper (click for Auto)'
            : 'Theme: Auto (click to switch)';
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('title', label);
}

if (themeBtn) {
    syncThemeBtn();
    themeBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme');
        let next = null;
        if (!cur) next = mqThemeDark.matches ? 'light' : 'dark';
        else if (cur === (mqThemeDark.matches ? 'light' : 'dark')) next = mqThemeDark.matches ? 'dark' : 'light';
        else next = null;

        document.documentElement.classList.add('theming');
        if (next) {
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

langCb.addEventListener('change', () => {
    const anchor = window.scrollY > 120 ? currentAnchorTarget() : null;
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
    boxLinks();
    if (anchor) {
        requestAnimationFrame(() => {
            const delta = anchor.el.getBoundingClientRect().top - anchor.top;
            if (Math.abs(delta) > 4) window.scrollBy(0, delta);
        });
    }
});

// audreyt.box is its own site: send the reader's current language along
function boxLinks() {
    const q = /^zh/.test(document.documentElement.lang) ? '?lang=zh' : '?lang=en';
    document.querySelectorAll('a[data-box-link]').forEach((a) => { a.href = 'https://audreyt.box/' + q; });
}
boxLinks();
document.querySelector('.lang-toggle').addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); langCb.click(); }
});
