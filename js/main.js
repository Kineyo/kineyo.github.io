(function () {
    'use strict';

    const data = window.PORTFOLIO_DATA;
    if (!data) {
        return;
    }

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const ICON_PATHS = {
        github: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z',
        branch: 'M7 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM7 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm1-5v4m1-4c2.5 0 5-1 5-3',
        external: 'M14 4h6m0 0v6m0-6L10 14M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5',
        star: 'M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.3l-5.8 3.07 1.11-6.47-4.7-4.58 6.49-.94L12 2.5z'
    };

    const state = {
        category: 'all',
        language: null
    };

    function createSvgIcon(type, size = 16) {
        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', String(size));
        svg.setAttribute('height', String(size));
        svg.setAttribute('aria-hidden', 'true');
        svg.classList.add('icon');

        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('d', ICON_PATHS[type] || ICON_PATHS.external);
        if (type === 'github' || type === 'star') {
            path.setAttribute('fill', 'currentColor');
        } else {
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', 'currentColor');
            path.setAttribute('stroke-width', '2');
            path.setAttribute('stroke-linecap', 'round');
            path.setAttribute('stroke-linejoin', 'round');
        }
        svg.appendChild(path);
        return svg;
    }

    function createEl(tag, className, text) {
        const el = document.createElement(tag);
        if (className) {
            el.className = className;
        }
        if (typeof text === 'string') {
            el.textContent = text;
        }
        return el;
    }

    function countProjectsByLanguage(langName) {
        return data.PROJECTS.filter((p) => p.languages.includes(langName)).length;
    }

    function countProjectsByCategory(catId) {
        if (catId === 'all') {
            return data.PROJECTS.length;
        }
        return data.PROJECTS.filter((p) => p.category === catId).length;
    }

    function renderLanguages() {
        const container = document.getElementById('languagesGrid');
        if (!container) {
            return;
        }
        container.replaceChildren();

        data.LANGUAGES.forEach((lang) => {
            const count = countProjectsByLanguage(lang.name);
            const btn = createEl('button', 'lang-card');
            btn.type = 'button';
            btn.dataset.language = lang.name;
            btn.setAttribute('aria-pressed', state.language === lang.name ? 'true' : 'false');
            if (state.language === lang.name) {
                btn.classList.add('active');
            }

            const header = createEl('div', 'lang-header');
            const nameWrap = createEl('span', 'lang-name-wrap');
            const dot = createEl('span', 'lang-dot');
            dot.style.backgroundColor = lang.color;
            nameWrap.appendChild(dot);
            nameWrap.appendChild(document.createTextNode(lang.name));

            const countLabel = count === 1 ? '1 repo' : `${count} repos`;
            const badge = createEl('span', 'lang-count', countLabel);

            header.appendChild(nameWrap);
            header.appendChild(badge);

            const cat = createEl('span', 'lang-category', lang.category);

            btn.appendChild(header);
            btn.appendChild(cat);
            btn.addEventListener('click', () => {
                state.language = state.language === lang.name ? null : lang.name;
                state.category = 'all';
                syncCategoryButtons();
                syncLanguageCards();
                renderProjects();
                const projectsSection = document.getElementById('proyectos');
                if (projectsSection) {
                    projectsSection.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
                }
            });

            container.appendChild(btn);
        });
    }

    function syncLanguageCards() {
        const cards = document.querySelectorAll('.lang-card');
        cards.forEach((card) => {
            const isActive = card.dataset.language === state.language;
            card.classList.toggle('active', isActive);
            card.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }

    function renderTechGroups() {
        const container = document.getElementById('techGroupsGrid');
        if (!container) {
            return;
        }
        container.replaceChildren();

        data.TECH_GROUPS.forEach((group) => {
            const card = createEl('div', 'tech-group-card');
            const title = createEl('h3', 'tech-group-title', group.title);
            const pills = createEl('div', 'tech-pills');

            group.items.forEach((item) => {
                pills.appendChild(createEl('span', 'tech-pill', item));
            });

            card.appendChild(title);
            card.appendChild(pills);
            container.appendChild(card);
        });
    }

    function renderCategoryFilters() {
        const container = document.getElementById('projectFilters');
        if (!container) {
            return;
        }
        container.replaceChildren();

        data.PROJECT_CATEGORIES.forEach((cat) => {
            const count = countProjectsByCategory(cat.id);
            const btn = createEl('button', 'filter-btn', `${cat.label} (${count})`);
            btn.type = 'button';
            btn.dataset.category = cat.id;
            btn.setAttribute('aria-pressed', state.category === cat.id ? 'true' : 'false');

            btn.addEventListener('click', () => {
                state.category = cat.id;
                syncCategoryButtons();
                renderProjects();
            });

            container.appendChild(btn);
        });
    }

    function syncCategoryButtons() {
        const buttons = document.querySelectorAll('.filter-btn');
        buttons.forEach((btn) => {
            btn.setAttribute('aria-pressed', btn.dataset.category === state.category ? 'true' : 'false');
        });
    }

    function renderStatusBar(filteredCount) {
        const statusBar = document.getElementById('projectsStatusBar');
        if (!statusBar) {
            return;
        }
        statusBar.replaceChildren();

        const total = data.PROJECTS.length;
        const msg = state.language
            ? `Mostrando ${filteredCount} de ${total} proyectos con ${state.language}`
            : `Mostrando ${filteredCount} de ${total} proyectos`;

        statusBar.appendChild(createEl('span', 'projects-count', msg));

        if (state.language) {
            const chip = createEl('span', 'active-lang-chip');
            chip.appendChild(document.createTextNode(`Lenguaje: ${state.language}`));
            const clearBtn = createEl('button', 'active-lang-clear', '×');
            clearBtn.type = 'button';
            clearBtn.setAttribute('aria-label', `Quitar filtro de ${state.language}`);
            clearBtn.addEventListener('click', () => {
                state.language = null;
                syncLanguageCards();
                renderProjects();
            });
            chip.appendChild(clearBtn);
            statusBar.appendChild(chip);
        }
    }

    function renderProjects() {
        const grid = document.getElementById('projectsGrid');
        if (!grid) {
            return;
        }
        grid.replaceChildren();

        const filtered = data.PROJECTS.filter((project) => {
            const matchesCat = state.category === 'all' || project.category === state.category;
            const matchesLang = !state.language || project.languages.includes(state.language);
            return matchesCat && matchesLang;
        });

        renderStatusBar(filtered.length);

        if (filtered.length === 0) {
            const empty = createEl(
                'div',
                'empty-projects',
                'No hay proyectos que coincidan con esta combinación de categoría y lenguaje.'
            );
            grid.appendChild(empty);
            return;
        }

        filtered.forEach((project) => {
            const card = createEl('article', 'project-card');

            const media = createEl('div', 'project-media');
            if (project.imageFit === 'contain') {
                media.classList.add('is-contain');
            }

            const img = document.createElement('img');
            img.src = project.image;
            img.alt = project.imageAlt;
            img.width = 640;
            img.height = 360;
            img.loading = 'lazy';
            img.decoding = 'async';
            media.appendChild(img);

            if (project.featured || project.stars > 0) {
                const overlay = createEl('div', 'project-badges-overlay');
                if (project.featured) {
                    overlay.appendChild(createEl('span', 'badge-featured', 'Destacado'));
                }
                if (project.stars > 0) {
                    const stars = createEl('span', 'badge-stars');
                    stars.appendChild(createSvgIcon('star', 13));
                    stars.appendChild(document.createTextNode(String(project.stars)));
                    stars.setAttribute('aria-label', `${project.stars} estrellas en GitHub`);
                    overlay.appendChild(stars);
                }
                media.appendChild(overlay);
            }

            const body = createEl('div', 'project-body');
            body.appendChild(createEl('p', 'project-kicker', project.kicker));
            body.appendChild(createEl('h3', 'project-title', project.title));
            body.appendChild(createEl('p', 'project-desc', project.description));

            const tagsWrap = createEl('div', 'tech-stack');
            project.tags.forEach((tag) => {
                tagsWrap.appendChild(createEl('span', '', tag));
            });
            body.appendChild(tagsWrap);

            const linksWrap = createEl('div', 'project-links');
            project.links.forEach((link) => {
                const anchor = createEl('a', 'project-link-btn');
                if (link.primary) {
                    anchor.classList.add('is-primary');
                }
                anchor.href = link.url;
                anchor.target = '_blank';
                anchor.rel = 'noopener noreferrer';
                anchor.setAttribute('aria-label', `${link.label} — ${project.title} (abre en pestaña nueva)`);
                anchor.appendChild(createSvgIcon(link.icon, 16));
                anchor.appendChild(document.createTextNode(link.label));
                linksWrap.appendChild(anchor);
            });
            body.appendChild(linksWrap);

            card.appendChild(media);
            card.appendChild(body);
            grid.appendChild(card);
        });
    }

    function prefersReducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function initTypewriter() {
        const el = document.getElementById('typewriter');
        if (!el || !data.TERMINAL_WORDS.length) {
            return;
        }

        if (prefersReducedMotion()) {
            el.textContent = data.TERMINAL_WORDS.slice(0, 6).join(' · ');
            return;
        }

        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function tick() {
            const word = data.TERMINAL_WORDS[wordIndex];
            if (isDeleting) {
                charIndex = Math.max(0, charIndex - 1);
            } else {
                charIndex = Math.min(word.length, charIndex + 1);
            }

            el.textContent = word.slice(0, charIndex);

            let delay = isDeleting ? 55 : 130;
            if (!isDeleting && charIndex === word.length) {
                delay = 1400;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % data.TERMINAL_WORDS.length;
                delay = 420;
            }
            window.setTimeout(tick, delay);
        }

        window.setTimeout(tick, 700);
    }

    function initMobileMenu() {
        const navToggle = document.getElementById('navToggle');
        const navLinks = document.getElementById('navLinks');
        if (!navToggle || !navLinks) {
            return;
        }

        function setMenuOpen(isOpen) {
            navToggle.classList.toggle('active', isOpen);
            navLinks.classList.toggle('active', isOpen);
            document.body.classList.toggle('no-scroll', isOpen);
            navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            navToggle.setAttribute(
                'aria-label',
                isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
            );
        }

        navToggle.addEventListener('click', (event) => {
            event.stopPropagation();
            const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
            setMenuOpen(!isOpen);
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setMenuOpen(false));
        });

        document.addEventListener('click', (event) => {
            if (
                navLinks.classList.contains('active') &&
                !navLinks.contains(event.target) &&
                !navToggle.contains(event.target)
            ) {
                setMenuOpen(false);
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && navLinks.classList.contains('active')) {
                setMenuOpen(false);
                navToggle.focus();
            }
        });

        const desktopMq = window.matchMedia('(min-width: 769px)');
        desktopMq.addEventListener('change', (event) => {
            if (event.matches && navLinks.classList.contains('active')) {
                setMenuOpen(false);
            }
        });
    }

    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal');
        if (!reveals.length) {
            return;
        }

        if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
            reveals.forEach((el) => el.classList.add('active'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08 }
        );

        reveals.forEach((el) => observer.observe(el));
    }

    document.addEventListener('DOMContentLoaded', () => {
        renderLanguages();
        renderTechGroups();
        renderCategoryFilters();
        renderProjects();
        initTypewriter();
        initMobileMenu();
        initScrollReveal();
    });
})();
