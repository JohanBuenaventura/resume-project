/**
 * SYS.CMS // Experience Management Module
 * Architecture: Object-Oriented State Manager with Defensive DOM Binding
 */
class ExperienceManager {
    constructor(config) {
        this.apiGet = config.apiGet;
        this.apiAdd = config.apiAdd;
        this.apiDelete = config.apiDelete;
        
        // DOM bindings
        this.listEl = document.getElementById('cms-experiences-list');
        this.formEl = document.getElementById('experience-form');
        this.addBtn = document.getElementById('addExperienceBtn');
        
        // Input bindings
        this.inputs = {
            company: document.getElementById('companyInput'),
            role: document.getElementById('roleInput'),
            start_date: document.getElementById('startDateInput'),
            end_date: document.getElementById('endDateInput')
        };

        this.init();
    }

    // Initialize module and bind primary event listeners
    init() {
        if (!this.listEl || !this.addBtn) {
            console.warn('[SYS.WARN] ExperienceManager suspended: Required DOM nodes missing.');
            return;
        }

        this.addBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.handleSubmission();
        });

        console.info('[SYS.INIT] Experience module active.');
        this.fetchAndRender();
    }

    // Basic XSS Sanitizer for rendering raw database strings
    escapeHTML(str) {
        return String(str ?? '').replace(/[&<>"']/g, (c) => 
            ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
        );
    }

    // Network: Fetch data
    async fetchAndRender() {
        try {
            const response = await fetch(this.apiGet);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            
            const data = await response.json();
            this.render(data.experiences || []);
        } catch (error) {
            console.error('[SYS.ERR] Data fetch failed:', error);
            this.listEl.innerHTML = `<p class="error">Failed to connect to datastore.</p>`;
        }
    }

    // Network: Add new node
    async handleSubmission() {
        const payload = {
            company: this.inputs.company.value.trim(),
            role: this.inputs.role.value.trim(),
            start_date: this.inputs.start_date.value,
            end_date: this.inputs.end_date.value
        };

        if (!payload.company || !payload.role) {
            alert('[SYS] Validation Error: Company and Role are required.');
            return;
        }

        this.setLoading(true);

        try {
            const response = await fetch(this.apiAdd, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error('Insertion rejected by server.');
            
            if (this.formEl) this.formEl.reset();
            await this.fetchAndRender();
            console.info('[SYS.DATA] New experience node committed.');
        } catch (error) {
            console.error('[SYS.ERR] Submission failed:', error);
            alert('Failed to save data. Check system logs.');
        } finally {
            this.setLoading(false);
        }
    }

    // Network: Delete node
    async handleDelete(id) {
        if (!confirm('Execute deletion of this node?')) return;

        try {
            const response = await fetch(this.apiDelete, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });

            if (!response.ok) throw new Error('Deletion rejected by server.');
            
            await this.fetchAndRender();
            console.info(`[SYS.DATA] Node ${id} purged.`);
        } catch (error) {
            console.error('[SYS.ERR] Deletion failed:', error);
        }
    }

    // UI: Render list using style_2.css command deck aesthetics
    render(experiences) {
        this.listEl.innerHTML = '';

        if (experiences.length === 0) {
            this.listEl.innerHTML = '<p style="color:var(--text-muted); font-family:var(--font-mono); font-size:0.85rem;">[ NO_DATA_FOUND ]</p>';
            return;
        }

        const fragment = document.createDocumentFragment();

        experiences.forEach(exp => {
            const li = document.createElement('div');
            // Styled to match the dynamic list items in index.php
            li.className = 'list-item'; 
            
            li.innerHTML = `
                <div>
                    <strong>${this.escapeHTML(exp.company)}</strong>
                    <div style="font-size:0.85em; color:var(--text-muted); font-family:var(--font-mono); margin-top:0.2rem;">
                        ${this.escapeHTML(exp.role)}
                    </div>
                </div>
                <button class="btn-danger delete-btn" data-id="${this.escapeHTML(exp.id)}">Purge</button>
            `;

            // Attach event listener directly to avoid document-level event delegation overhead
            li.querySelector('.delete-btn').addEventListener('click', (e) => {
                this.handleDelete(e.target.getAttribute('data-id'));
            });

            fragment.appendChild(li);
        });

        this.listEl.appendChild(fragment);
    }

    // UI: Toggle button state to prevent double-clicks
    setLoading(isLoading) {
        if (!this.addBtn) return;
        this.addBtn.disabled = isLoading;
        this.addBtn.textContent = isLoading ? '[ EXECUTING... ]' : 'Commit Record';
        this.addBtn.style.opacity = isLoading ? '0.5' : '1';
    }
}

// Bootstrap the module on load
document.addEventListener('DOMContentLoaded', () => {
    new ExperienceManager({
        apiGet: '../api/endpoints/get_resume.php',
        apiAdd: '../api/endpoints/add_experience.php',
        apiDelete: '../api/endpoints/delete_experience.php'
    });
});