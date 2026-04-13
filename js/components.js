/**
 * Load reusable HTML components (header, footer)
 * Call loadComponents() after DOM ready
 */
function buildHeaderFallback(prefix) {
    return `<header>
    <div class="header-inner">
        <a href="${prefix}index.html" class="logo">
            <div class="logo-icon" aria-hidden="true">PM</div>
            <div class="logo-text">PIMAS</div>
        </a>
        <div class="hamburger" onclick="toggleNav()" aria-label="Meni" role="button" tabindex="0" onkeydown="if(event.key==='Enter') toggleNav()">
            <span></span><span></span><span></span>
        </div>
        <nav id="mainNav">
            <a href="${prefix}index.html#o-nama" data-i18n="nav.about">O Nama</a>
            <div class="nav-dropdown">
                <a href="${prefix}index.html#proizvodi" class="nav-dropdown-toggle" data-i18n="nav.products">Proizvodi <svg class="dropdown-arrow" viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg></a>
                <ul class="dropdown-menu">
                    <li><a href="${prefix}proizvodi/aluminijumska-stolarija.html" data-i18n="dropdown.alu">Aluminijumska stolarija</a></li>
                    <li><a href="${prefix}proizvodi/staklene-fasade.html" data-i18n="dropdown.fas">Staklene fasade</a></li>
                    <li><a href="${prefix}proizvodi/ventilisane-fasade.html" data-i18n="dropdown.vent">Ventilisane fasade</a></li>
                    <li><a href="${prefix}proizvodi/celicne-konstrukcije.html" data-i18n="dropdown.cel">Čelične konstrukcije</a></li>
                    <li><a href="${prefix}proizvodi/staklene-baste.html" data-i18n="dropdown.baste">Staklene bašte</a></li>
                    <li><a href="${prefix}proizvodi/pvc-stolarija.html" data-i18n="dropdown.pvc">PVC stolarija</a></li>
                    <li><a href="${prefix}proizvodi/staklene-ograde.html" data-i18n="dropdown.ogr">Staklene ograde</a></li>
                    <li><a href="${prefix}proizvodi/enterijerske-pregrade.html" data-i18n="dropdown.preg">Enterijerske pregrade</a></li>
                    <li><a href="${prefix}proizvodi/rolo-segmentna-vrata.html" data-i18n="dropdown.rolo">Rolo i segmentna vrata</a></li>
                    <li><a href="${prefix}proizvodi/ostalo.html" data-i18n="dropdown.ostalo">Ostalo</a></li>
                </ul>
            </div>
            <a href="${prefix}index.html#reference" data-i18n="nav.references">Reference</a>
            <a href="${prefix}index.html#kontakt" data-i18n="nav.contact">Kontakt</a>
            <div class="lang-switcher">
                <a href="#" class="lang-btn active" data-lang="sr">SR</a>
                <span class="lang-sep">|</span>
                <a href="#" class="lang-btn" data-lang="de">DE</a>
                <span class="lang-sep">|</span>
                <a href="#" class="lang-btn" data-lang="en">EN</a>
            </div>
        </nav>
    </div>
</header>`;
}

function buildFooterFallback(prefix) {
    return `<footer>
    <div class="footer-inner">
        <div class="footer-brand">
            <div class="logo">
                <div class="logo-icon" aria-hidden="true">PM</div>
                <div class="logo-text">PIMAS</div>
            </div>
            <p data-i18n="common.footer_brand">Projektovanje, izrada i montaža aluminijumskih i PVC konstrukcija na stambenim, poslovnim i industrijskim objektima. Vaš pouzdan partner od 2005. godine.</p>
        </div>
        <div class="footer-col">
            <h5 data-i18n="common.footer_products">Proizvodi</h5>
            <ul>
                <li><a href="${prefix}proizvodi/aluminijumska-stolarija.html" data-i18n="dropdown.alu">Aluminijumska stolarija</a></li>
                <li><a href="${prefix}proizvodi/staklene-fasade.html" data-i18n="dropdown.fas">Staklene fasade</a></li>
                <li><a href="${prefix}proizvodi/ventilisane-fasade.html" data-i18n="dropdown.vent">Ventilisane fasade</a></li>
                <li><a href="${prefix}proizvodi/celicne-konstrukcije.html" data-i18n="dropdown.cel">Čelične konstrukcije</a></li>
                <li><a href="${prefix}proizvodi/staklene-baste.html" data-i18n="dropdown.baste">Staklene bašte</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h5>&nbsp;</h5>
            <ul>
                <li><a href="${prefix}proizvodi/pvc-stolarija.html" data-i18n="dropdown.pvc">PVC stolarija</a></li>
                <li><a href="${prefix}proizvodi/staklene-ograde.html" data-i18n="dropdown.ogr">Staklene ograde</a></li>
                <li><a href="${prefix}proizvodi/enterijerske-pregrade.html" data-i18n="dropdown.preg">Enterijerske pregrade</a></li>
                <li><a href="${prefix}proizvodi/rolo-segmentna-vrata.html" data-i18n="dropdown.rolo">Rolo i segmentna vrata</a></li>
                <li><a href="${prefix}proizvodi/ostalo.html" data-i18n="dropdown.ostalo">Ostalo</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h5 data-i18n="common.footer_contact">Kontakt</h5>
            <address>
                Oslobođenja 3<br>
                Pančevo 26000, Srbija<br><br>
                Tel: <a href="tel:+38160362541">+381 60 3625410</a><br>
                Email: <a href="mailto:info@pimas.rs">info@pimas.rs</a>
            </address>
        </div>
    </div>
    <div class="footer-bottom">
        <p data-i18n="common.copyright">&copy; Copyright – Pimas 2016–2026. Sva prava zadržana.</p>
        <p style="font-size:.78rem;color:rgba(255,255,255,.2)" data-i18n="common.tagline">Projektovanje • Izrada • Montaža</p>
    </div>
</footer>`;
}

function injectComponentHtml(headerHtml, footerHtml) {
    const headerPlaceholder = document.getElementById('header-placeholder');
    const headerEl = document.querySelector('header');
    if (headerHtml) {
        if (headerPlaceholder) {
            headerPlaceholder.outerHTML = headerHtml;
        } else if (headerEl) {
            headerEl.outerHTML = headerHtml;
        }
    }

    const footerPlaceholder = document.getElementById('footer-placeholder');
    const footerEl = document.querySelector('footer');
    if (footerHtml) {
        if (footerPlaceholder) {
            footerPlaceholder.outerHTML = footerHtml;
        } else if (footerEl) {
            footerEl.outerHTML = footerHtml;
        }
    }

    const refreshI18n = (attempt = 0) => {
        if (globalThis.I18n && typeof globalThis.I18n.init === 'function') {
            globalThis.I18n.init();
            return;
        }

        if (attempt < 12) {
            setTimeout(() => refreshI18n(attempt + 1), 120);
        }
    };
    refreshI18n();

    if (typeof globalThis.initializeMainUI === 'function') {
        globalThis.initializeMainUI();
    }
}

function loadComponents() {
    const script = Array.from(document.scripts).find(s => (s.src || '').endsWith('js/components.js'));
    const inSubfolder = /\/(proizvodi|reference)\//.test(globalThis.location.pathname.replaceAll('\\', '/'));
    const isFileMode = globalThis.location.protocol === 'file:';
    const prefix = inSubfolder ? '../' : '';
    const defaultHeaderPath = inSubfolder ? '../components/header.html' : 'components/header.html';
    const defaultFooterPath = inSubfolder ? '../components/footer.html' : 'components/footer.html';

    const headerPath = script?.dataset?.header || defaultHeaderPath;
    const footerPath = script?.dataset?.footer || defaultFooterPath;

    if (isFileMode) {
        injectComponentHtml(buildHeaderFallback(prefix), buildFooterFallback(prefix));
        return;
    }

    Promise.all([
        fetch(headerPath).then(r => r.text()).catch(err => {
            console.warn('Failed to load header:', err);
            return null;
        }),
        fetch(footerPath).then(r => r.text()).catch(err => {
            console.warn('Failed to load footer:', err);
            return null;
        })
    ]).then(([headerHtml, footerHtml]) => injectComponentHtml(headerHtml, footerHtml));
}

// Load components when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadComponents);
} else {
    loadComponents();
}
