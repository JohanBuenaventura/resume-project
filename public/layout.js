const LAYOUT_KEY = 'sys-layout';
const SCHEME_KEY = 'color-scheme';
const LEGACY_THEME_KEY = 'sys-theme';
const DEFAULT_LAYOUT = 'top';

const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');

function getSystemScheme() {
    return colorSchemeQuery.matches ? 'dark' : 'light';
}

function getStoredScheme() {
    try {
        const stored = localStorage.getItem(SCHEME_KEY);
        if (stored === 'light' || stored === 'dark') return stored;
    } catch (e) {}
    return null;
}

function applyScheme(storedScheme) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const resolved = storedScheme || getSystemScheme();
    if (meta) {
        meta.content = storedScheme ? storedScheme : 'light dark';
    }
    document.documentElement.dataset.theme = resolved;
}

function readSavedLayout() {
    try {
        return localStorage.getItem(LAYOUT_KEY) || DEFAULT_LAYOUT;
    } catch (e) {
        return DEFAULT_LAYOUT;
    }
}

// Migrate legacy key if present without overwriting explicit new key
try {
    if (!localStorage.getItem(SCHEME_KEY)) {
        const legacy = localStorage.getItem(LEGACY_THEME_KEY);
        if (legacy === 'light' || legacy === 'dark') {
            if (legacy !== getSystemScheme()) {
                localStorage.setItem(SCHEME_KEY, legacy);
            }
            localStorage.removeItem(LEGACY_THEME_KEY);
        }
    }
} catch (e) {}

document.documentElement.setAttribute('data-layout', readSavedLayout());
applyScheme(getStoredScheme());

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const themeBtn = document.getElementById('theme-toggle');
    const printBtn = document.getElementById('print-resume-btn');

    function setMenuOpen(open) {
        if (!menu || !toggle) return;
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
    }

    if (toggle && menu) {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            setMenuOpen(!menu.classList.contains('open'));
        });

        menu.addEventListener('click', (e) => {
            if (e.target.closest('.nav-links a')) setMenuOpen(false);
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.site-nav')) setMenuOpen(false);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menu?.classList.contains('open')) {
            setMenuOpen(false);
            toggle?.focus();
        }
    });

    // Two-state color-scheme override toggle (System vs Opposite)
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const currentResolved = getStoredScheme() || getSystemScheme();
            const target = currentResolved === 'dark' ? 'light' : 'dark';
            const sys = getSystemScheme();

            try {
                if (target === sys) {
                    localStorage.removeItem(SCHEME_KEY);
                } else {
                    localStorage.setItem(SCHEME_KEY, target);
                }
            } catch (e) {}

            applyScheme(target === sys ? null : target);
        });
    }

    colorSchemeQuery.addEventListener('change', () => {
        applyScheme(getStoredScheme());
    });

    window.addEventListener('storage', (e) => {
        if (e.key === SCHEME_KEY) {
            applyScheme(getStoredScheme());
        } else if (e.key === LAYOUT_KEY) {
            document.documentElement.setAttribute('data-layout', readSavedLayout());
        }
    });

    if (printBtn) {
        printBtn.addEventListener('click', () => {
            setMenuOpen(false);
            window.print();
        });
    }

    // Active section scroll-spy
    const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const sectionMap = new Map();
    navLinks.forEach((link) => {
        const id = link.getAttribute('href').slice(1);
        const section = document.getElementById(id);
        if (section) sectionMap.set(section, link);
    });

    if (sectionMap.size > 0 && 'IntersectionObserver' in window) {
        const setActiveLink = (activeLink) => {
            navLinks.forEach((l) => {
                const isActive = l === activeLink;
                l.classList.toggle('active', isActive);
                if (isActive) {
                    l.setAttribute('aria-current', 'location');
                } else {
                    l.removeAttribute('aria-current');
                }
            });
        };

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible.length > 0) {
                    const link = sectionMap.get(visible[0].target);
                    if (link) setActiveLink(link);
                }
            },
            { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] }
        );

        sectionMap.forEach((_, section) => observer.observe(section));
    }
});
