const esc = (value) =>
    String(value ?? '').replace(/[&<>"']/g, (c) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    }[c]));

function safeUrl(input) {
    const raw = String(input ?? '').trim();
    if (!raw) return '';
    const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : 'https://' + raw;
    try {
        const url = new URL(withScheme);
        return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch {
        return '';
    }
}

const ICONS = {
    location: '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    phone: '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
    mail: '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
    github: '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>',
    linkedin: '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
    external: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>',
    download: '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>',
};

const SKILL_BUCKETS = [
    {
        label: 'Languages',
        match: ['php', 'javascript', 'js', 'typescript', 'ts', 'python', 'java', 'c++', 'c', 'html', 'html5', 'css', 'css3', 'sql', 'kotlin'],
    },
    {
        label: 'Frameworks & UI',
        match: ['react', 'node.js', 'express.js', 'django', 'flask', 'tailwind css', 'vite', 'next.js', 'laravel', 'bootstrap'],
    },
    {
        label: 'Databases & Infrastructure',
        match: ['mysql', 'mariadb', 'postgresql', 'mongodb', 'pdo', 'rest apis', 'jwt auth', 'git', 'linux (wsl)', 'apache2', 'docker', 'virtualbox'],
    },
    {
        label: 'AI, Extensions & Design',
        match: ['chrome extensions', 'scikit-learn', 'pandas', 'faster-whisper', 'jupyter notebook', 'figma'],
    },
];

const PROJECT_FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'react-node', label: 'React / Node', test: (s) => /react|node|express/i.test(s) },
    { id: 'php', label: 'PHP', test: (s) => /\bphp\b/i.test(s) },
    { id: 'python-ai', label: 'Python / AI', test: (s) => /python|django|flask|whisper|scikit/i.test(s) },
    { id: 'typescript', label: 'TypeScript', test: (s) => /typescript/i.test(s) },
];

let cachedProjects = [];
let activeFilter = 'all';

function formatDate(isoDate) {
    if (!isoDate || isoDate === '0000-00-00') return 'Present';
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate).trim());
    if (!match) return esc(isoDate);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthIndex = Number(match[2]) - 1;
    return `${months[monthIndex] || match[2]} ${match[1]}`;
}

function renderTags(csv, extraClass = '') {
    const items = String(csv ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    if (!items.length) return '';
    const cls = extraClass ? `tech-tag ${extraClass}` : 'tech-tag';
    return `<div class="tech-tags">${items.map((t) => `<span class="${cls}">${esc(t)}</span>`).join('')}</div>`;
}

function formatDesc(text) {
    if (!text) return '';
    const lines = String(text)
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
    if (!lines.length) return '';
    if (lines.length > 1) {
        return `<ul class="exp-bullets">${lines.map((line) => `<li>${esc(line)}</li>`).join('')}</ul>`;
    }
    return `<p class="item-desc">${esc(lines[0])}</p>`;
}

function renderCategorizedSkills(csv) {
    const rawSkills = String(csv ?? '').split(',').map((s) => s.trim()).filter(Boolean);
    if (!rawSkills.length) return { html: '', count: 0 };

    const groups = SKILL_BUCKETS.map((b) => ({ label: b.label, items: [] }));
    const other = [];

    rawSkills.forEach((skill) => {
        const key = skill.toLowerCase();
        const bucketIdx = SKILL_BUCKETS.findIndex((b) => b.match.includes(key));
        if (bucketIdx !== -1) {
            groups[bucketIdx].items.push(skill);
        } else {
            other.push(skill);
        }
    });

    if (other.length) {
        groups.push({ label: 'Other Skills', items: other });
    }

    const html = groups
        .filter((g) => g.items.length > 0)
        .map((g) => `
            <div class="skill-group">
                <h3>${esc(g.label)}</h3>
                ${renderTags(g.items.join(','), 'core-tag')}
            </div>
        `)
        .join('');

    return { html, count: rawSkills.length };
}

function renderProjects() {
    const filterObj = PROJECT_FILTERS.find((f) => f.id === activeFilter) || PROJECT_FILTERS[0];
    const filtered = filterObj.test
        ? cachedProjects.filter((proj) => filterObj.test(`${proj.tech_stack || ''} ${proj.title || ''}`))
        : cachedProjects;

    const container = document.getElementById('projects-container');
    if (!filtered.length) {
        container.innerHTML = `<p class="item-desc">No projects match this filter.</p>`;
        return;
    }

    container.innerHTML = filtered
        .map((proj) => {
            const projLinks = [];
            const liveHref = safeUrl(proj.live_url);
            const repoHref = safeUrl(proj.repo_url);
            if (liveHref) {
                projLinks.push(
                    `<a class="card-link" href="${esc(liveHref)}" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>Live Demo<span class="visually-hidden"> for ${esc(proj.title)}</span></span></a>`
                );
            }
            if (repoHref) {
                projLinks.push(
                    `<a class="card-link" href="${esc(repoHref)}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>View Code<span class="visually-hidden"> for ${esc(proj.title)}</span></span></a>`
                );
            }
            const linkHtml = projLinks.length ? `<div class="project-links">${projLinks.join('')}</div>` : '';
            return `
                <article class="project-card">
                    <div class="project-card-top">
                        <h3>${esc(proj.title)}</h3>
                    </div>
                    ${formatDesc(proj.description)}
                    ${renderTags(proj.tech_stack)}
                    ${linkHtml}
                </article>
            `;
        })
        .join('');
}

function renderProjectFilters() {
    const bar = document.getElementById('project-filters');
    if (!bar) return;
    if (!cachedProjects.length) {
        bar.innerHTML = '';
        return;
    }

    bar.innerHTML = PROJECT_FILTERS.map(
        (f) => `<button type="button" class="filter-btn" data-filter="${esc(f.id)}" aria-pressed="${String(f.id === activeFilter)}">${esc(f.label)}</button>`
    ).join('');
}

document.getElementById('project-filters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderProjectFilters();
    renderProjects();
});

async function loadPortfolio() {
    try {
        const res = await fetch(`../api/endpoints/get_resume.php?t=${Date.now()}`);
        const data = await res.json();
        const p = data.profile || {};

        if (p.layout) {
            document.documentElement.setAttribute('data-layout', p.layout);
            try {
                localStorage.setItem('sys-layout', p.layout);
            } catch (e) {}
        }

        const fullName = p.name || 'Your Name';
        document.getElementById('name').textContent = fullName;
        document.getElementById('title').textContent = p.title || 'Developer';
        document.getElementById('about-text').textContent = p.about || '';
        document.getElementById('nav-brand').textContent = fullName.split(' ')[0] || 'Portfolio';
        document.title = `${fullName} — Resume & Portfolio`;

        // Photo framing
        const photoFrame = document.getElementById('photo-frame');
        const photoEl = document.getElementById('profile-photo');
        if (photoEl && photoFrame) {
            if (p.photo_url) {
                photoEl.src = esc(p.photo_url);
                photoEl.alt = `${fullName} portrait`;
                photoFrame.hidden = false;
            } else {
                photoFrame.hidden = true;
            }
        }

        // Status pill
        const statusPill = document.getElementById('status-pill');
        if (statusPill) {
            if (p.location) {
                statusPill.innerHTML = `<span class="status-dot" aria-hidden="true"></span><span>${esc(p.location)}</span>`;
                statusPill.hidden = false;
            } else {
                statusPill.hidden = true;
            }
        }

        // Contact links
        const links = [];
        if (p.email) {
            links.push(`<a class="contact-chip contact-chip-primary" href="mailto:${esc(p.email)}">${ICONS.mail}<span>Email Me</span></a>`);
        }
        const githubHref = safeUrl(p.github);
        if (githubHref) {
            links.push(`<a class="contact-chip" href="${esc(githubHref)}" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>GitHub</span></a>`);
        }
        const linkedinHref = safeUrl(p.linkedin);
        if (linkedinHref) {
            links.push(`<a class="contact-chip" href="${esc(linkedinHref)}" target="_blank" rel="noopener noreferrer">${ICONS.linkedin}<span>LinkedIn</span></a>`);
        }
        if (p.phone) {
            links.push(`<a class="contact-chip" href="tel:${esc(p.phone)}">${ICONS.phone}<span>${esc(p.phone)}</span></a>`);
        }
        const resumeHref = safeUrl(p.resume_url);
        if (resumeHref) {
            links.push(`<a class="contact-chip" href="${esc(resumeHref)}" target="_blank" rel="noopener noreferrer">${ICONS.download}<span>Download CV (PDF)</span></a>`);
        }
        document.getElementById('contact-links').innerHTML = links.join('');

        // Categorized skills
        const skillsInfo = renderCategorizedSkills(p.core_skills);
        document.getElementById('core-skills').innerHTML = skillsInfo.html;
        document.getElementById('skills').hidden = !skillsInfo.html;

        // Experiences
        const experiences = data.experiences || [];
        document.getElementById('experience').hidden = !experiences.length;
        document.getElementById('experiences').innerHTML = experiences
            .map((exp) => {
                const start = formatDate(exp.start_date);
                const end = formatDate(exp.end_date);
                return `
                    <article class="timeline-item">
                        <div class="timeline-header">
                            <h3>${esc(exp.role)}</h3>
                            <span class="date-badge">${esc(start)} — ${esc(end)}</span>
                        </div>
                        <div class="meta">${esc(exp.company)}</div>
                        ${formatDesc(exp.description)}
                        ${renderTags(exp.tech_stack)}
                    </article>
                `;
            })
            .join('');

        // Projects
        cachedProjects = data.projects || [];
        document.getElementById('projects').hidden = !cachedProjects.length;
        renderProjectFilters();
        renderProjects();

        // Education
        const education = data.education || [];
        document.getElementById('education').hidden = !education.length;
        document.getElementById('education-container').innerHTML = education
            .map((edu) => {
                const start = formatDate(edu.start_date);
                const end = formatDate(edu.end_date);
                return `
                    <article class="timeline-item">
                        <div class="timeline-header">
                            <h3>${esc(edu.degree)}</h3>
                            <span class="date-badge">${esc(start)} — ${esc(end)}</span>
                        </div>
                        <div class="meta">${esc(edu.school)}</div>
                        ${formatDesc(edu.description)}
                    </article>
                `;
            })
            .join('');

        // Certifications
        const certs = data.certifications || [];
        document.getElementById('certifications').hidden = !certs.length;
        document.getElementById('certifications-container').innerHTML = certs
            .map((cert) => {
                const certHref = safeUrl(cert.credential_url);
                const certLink = certHref
                    ? `<div><a class="card-link" href="${esc(certHref)}" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>Verify Credential<span class="visually-hidden"> for ${esc(cert.name)}</span></span></a></div>`
                    : '';
                return `
                    <article class="cert-card">
                        <div>
                            <h3>${esc(cert.name)}</h3>
                            <div class="meta">${esc(cert.issuer)} • ${esc(formatDate(cert.issued_date))}</div>
                        </div>
                        ${certLink}
                    </article>
                `;
            })
            .join('');

        // Languages
        const languages = data.languages || [];
        document.getElementById('languages-section').hidden = !languages.length;
        document.getElementById('languages-container').innerHTML = languages
            .map(
                (lang) => `
                <div class="language-item">
                    <strong>${esc(lang.name)}</strong>
                    <span class="language-prof">${esc(lang.proficiency)}</span>
                </div>
            `
            )
            .join('');

        // Hero stats
        const stats = [
            { value: String(cachedProjects.length), label: 'Featured Projects' },
            { value: String(skillsInfo.count), label: 'Core Technologies' },
            { value: String(certs.length), label: 'Verified Credentials' },
            { value: 'WMSU', label: 'BS Computer Science' },
        ];
        document.getElementById('hero-stats').innerHTML = stats
            .map(
                (st) => `
                <div class="stat-card">
                    <span class="stat-value">${esc(st.value)}</span>
                    <span class="stat-label">${esc(st.label)}</span>
                </div>
            `
            )
            .join('');

        // Footer
        const year = new Date().getFullYear();
        document.getElementById('footer-copy').textContent = `© ${year} ${fullName}`;
        const footerLinks = [];
        if (githubHref) footerLinks.push(`<a href="${esc(githubHref)}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
        if (linkedinHref) footerLinks.push(`<a href="${esc(linkedinHref)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`);
        if (p.email) footerLinks.push(`<a href="mailto:${esc(p.email)}">Email</a>`);
        document.getElementById('footer-links').innerHTML = footerLinks.join('');
    } catch (e) {
        console.error('Failed to load portfolio data', e);
    }
}

loadPortfolio();

const sse = new EventSource('../api/endpoints/stream_updates.php');
sse.onmessage = (e) => {
    if (e.data === 'update_detected') loadPortfolio();
};
