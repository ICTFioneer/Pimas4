function toggleNav() {
    const nav = document.getElementById('mainNav');
    if (nav) nav.classList.toggle('open');
}

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        if (anchor.dataset.scrollBound === '1') return;
        anchor.dataset.scrollBound = '1';

        anchor.addEventListener('click', function (e) {
            const href = anchor.getAttribute('href');
            if (!href || href.length < 2) return;

            const target = document.getElementById(href.slice(1));
            if (!target) return;

            e.preventDefault();
            const header = document.querySelector('header');
            const offset = header ? header.offsetHeight + 12 : 0;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: top, behavior: 'smooth' });

            const nav = document.getElementById('mainNav');
            if (nav) nav.classList.remove('open');
        });
    });
}

function setupActiveNavOnScroll() {
    if (globalThis.__pimasActiveScrollBound) return;
    globalThis.__pimasActiveScrollBound = true;

    const sections = ['proizvodi', 'o-nama', 'reference', 'info', 'kontakt'];

    window.addEventListener('scroll', function () {
        const header = document.querySelector('header');
        const y = window.scrollY + (header ? header.offsetHeight : 70) + 24;

        sections.forEach(function (id) {
            const el = document.getElementById(id);
            if (!el) return;

            const selector = 'nav a[href="#' + id + '"]';
            const link = document.querySelector(selector);
            if (!link) return;

            if (y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
                document.querySelectorAll('nav a').forEach(function (l) { l.classList.remove('active'); });
                link.classList.add('active');
            }
        });
    });
}

function setupMobileDropdown() {
    document.querySelectorAll('.nav-dropdown-toggle').forEach(function (toggle) {
        if (toggle.dataset.dropdownBound === '1') return;
        toggle.dataset.dropdownBound = '1';

        toggle.addEventListener('click', function (e) {
            if (window.innerWidth > 768) return;
            e.preventDefault();
            const wrapper = toggle.closest('.nav-dropdown');
            if (wrapper) wrapper.classList.toggle('open');
        });
    });
}

function setupOutsideClickClose() {
    if (globalThis.__pimasOutsideBound) return;
    globalThis.__pimasOutsideBound = true;

    document.addEventListener('click', function (e) {
        const nav = document.getElementById('mainNav');
        const burger = document.querySelector('.hamburger');
        if (!nav || window.innerWidth > 768) return;

        const clickedInsideNav = nav.contains(e.target);
        const clickedBurger = burger?.contains(e.target);
        if (!clickedInsideNav && !clickedBurger) {
            nav.classList.remove('open');
            document.querySelectorAll('.nav-dropdown.open').forEach(function (dd) {
                dd.classList.remove('open');
            });
        }
    });
}

function setupRevealAnimations() {
    const targets = document.querySelectorAll(
        '.section-header, .info-card, .metric-card, .product-card, .feature-box, .ref-lead-card, .ref-mini, .aludrvo-text, .aludrvo-map, .contact-strip, .art-intro, .art-gallery, .art-full, .art-cta'
    );

    if (!targets.length) return;

    targets.forEach(function (el) { el.classList.add('reveal'); });

    if (!('IntersectionObserver' in globalThis)) {
        targets.forEach(function (el) { el.classList.add('is-visible'); });
        return;
    }

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.16, rootMargin: '0px 0px -50px 0px' });

    targets.forEach(function (el) { observer.observe(el); });
}

document.addEventListener('DOMContentLoaded', function () {
    initializeMainUI();
});

function initializeMainUI() {
    setupSmoothScroll();
    setupActiveNavOnScroll();
    setupMobileDropdown();
    setupOutsideClickClose();
    setupRevealAnimations();
}

globalThis.initializeMainUI = initializeMainUI;