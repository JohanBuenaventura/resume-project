<?php
require '../api/utils/auth.php';
require_login();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>CMS Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header class="cms-header">
            <h2>CMS Dashboard</h2>
            <a href="logout.php"><button class="btn-danger">Log Out</button></a>
        </header>

        <div class="card">
            <h3>Profile & Contact Setup</h3>
            
            <div class="form-row">
                <div class="form-group"><label>Full Name</label><input type="text" id="p-name"></div>
                <div class="form-group"><label>Title / Headline</label><input type="text" id="p-title"></div>
            </div>
            <div class="form-group"><label>About Me</label><textarea id="p-about" rows="3"></textarea></div>
            <div class="form-group">
                <label>Core Skills (comma separated)</label>
                <input type="text" id="p-core_skills" placeholder="e.g. PHP, Vanilla JS, MySQL, Git">
            </div>
            
            <div class="form-row">
                <!-- IMAGE UPLOAD SECTION -->
                <div class="form-group">
                    <label>Profile Photo</label>
                    <input type="file" id="photoUpload" accept="image/png, image/jpeg, image/webp" style="margin-bottom: 0.5rem; display: block; padding: 0.4rem;">
                    <input type="hidden" id="p-photo_url">
                    <div id="photoPreviewContainer" style="display:none; margin-top: 0.5rem; align-items: center; gap: 10px;">
                        <img id="photoPreview" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px; border: 1px solid var(--border-medium);">
                        <button type="button" id="removePhotoBtn" class="btn-danger" style="padding: 0.3rem 0.6rem; font-size: 0.8rem;">Remove Photo</button>
                    </div>
                </div>
                
                <div class="form-group"><label>Location</label><input type="text" id="p-location" placeholder="City, Country"></div>
            </div>

            <div class="form-row">
                <div class="form-group"><label>Email Address</label><input type="email" id="p-email"></div>
                <div class="form-group"><label>Phone Number</label><input type="text" id="p-phone" placeholder="+1 234 567 8900"></div>
                <div class="form-group"><label>GitHub URL</label><input type="text" id="p-github" placeholder="https://github.com/username"></div>
                <div class="form-group"><label>LinkedIn URL</label><input type="text" id="p-linkedin" placeholder="https://linkedin.com/in/username"></div>
            </div>
            
            <div class="form-row">
                <div class="form-group"><label>Resume PDF URL</label><input type="text" id="p-resume_url" placeholder="https://..."></div>
                <div class="form-group">
                    <label>Public Portfolio Layout</label>
                    <select id="p-layout" style="width: 100%; padding: 0.75rem; border: 1px solid var(--border-medium); border-radius: 6px;">
                        <option value="top">Top Navigation Bar</option>
                        <option value="sidebar">Sidebar Navigation</option>
                        <option value="dropdown">Dropdown Menu</option>
                    </select>
                </div>
            </div>
            <button id="saveProfileBtn" style="margin-top: 1rem;">Save Profile Settings</button>
        </div>

        <div id="sections"></div>
    </div>

    <script>
        const $ = (id) => document.getElementById(id);
        const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
        const api = (file, body) => fetch('../api/endpoints/' + file, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then((r) => r.json());

        const PROFILE_FIELDS = ['name','title','about','email','phone','github','linkedin','core_skills','location','photo_url','resume_url','layout'];

        const SECTIONS = [
            { key: 'experiences', label: 'Experience / Project',
              fields: [['company','Company Name'], ['role','Role'], ['tech_stack','Tech Stack (comma separated)'],
                       ['description','Description (one point per line)','textarea'], ['start_date','Start Date','date'], ['end_date','End Date (blank = Present)','date']],
              title: (e) => `${e.role || ''} at ${e.company || ''}`, sub: (e) => e.tech_stack },
            { key: 'education', label: 'Education',
              fields: [['school','School'], ['degree','Degree / Program'], ['description','Notes','textarea'],
                       ['start_date','Start Date','date'], ['end_date','End Date (blank = Present)','date']],
              title: (e) => e.degree || e.school || '', sub: (e) => e.degree ? e.school : '' },
            { key: 'projects', label: 'Project',
              fields: [['title','Project Title'], ['description','Description','textarea'], ['tech_stack','Tech Stack'],
                       ['live_url','Live URL'], ['repo_url','Repository URL']],
              title: (e) => e.title || '', sub: (e) => e.tech_stack },
            { key: 'certifications', label: 'Certification or Award',
              fields: [['name','Name'], ['issuer','Issued by'], ['issued_date','Date','date'], ['credential_url','Credential URL']],
              title: (e) => e.name || '', sub: (e) => e.issuer },
            { key: 'languages', label: 'Spoken Language',
              fields: [['name','Language (e.g. English)'], ['proficiency','Proficiency (e.g. Fluent, Native)']],
              title: (e) => e.name || '', sub: (e) => e.proficiency }
        ];

        const state = Object.fromEntries(SECTIONS.map((s) => [s.key, { items: [], editingId: null }]));
        const fieldsOf = (key) => [...document.querySelectorAll(`[data-f^="${key}."]`)];
        const btn = (act, key) => document.querySelector(`[data-act="${act}"][data-s="${key}"]`);

        function buildSections() {
            $('sections').innerHTML = SECTIONS.map((s) => `
                <div class="card" id="card-${s.key}">
                    <h3 id="title-${s.key}">Add ${esc(s.label)}</h3>
                    ${s.fields.map(([name, label, type = 'text']) => `
                        <div class="form-group"><label>${esc(label)}</label>${type === 'textarea' ? `<textarea rows="3" data-f="${s.key}.${name}"></textarea>` : `<input type="${type}" data-f="${s.key}.${name}">`}
                        </div>`).join('')}
                    <div style="margin-top: 1rem;">
                        <button type="button" data-act="save" data-s="${s.key}">Save</button>
                        <button type="button" data-act="cancel" data-s="${s.key}" style="display:none; background:var(--bg-surface-elevated); border:1px solid var(--border-medium); margin-left:10px;">Cancel</button>
                    </div>
                    <div id="list-${s.key}" style="margin-top:2rem; border-top: 1px solid var(--border-subtle); padding-top: 1.5rem;"></div>
                </div>`).join('');
        }

        function renderList(s) {
            const items = state[s.key].items;
            $('list-' + s.key).innerHTML = items.map((it) => {
                const sub = s.sub ? s.sub(it) : '';
                return `<div class="list-item">
                    <div><strong>${esc(s.title(it))}</strong>
                        ${sub ? `<div style="font-size:0.85em; color:var(--text-muted); margin-top:0.2rem;">${esc(sub)}</div>` : ''}</div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button type="button" data-act="edit" data-s="${s.key}" data-id="${esc(it.id)}">Edit</button>
                        <button type="button" class="btn-danger" data-act="delete" data-s="${s.key}" data-id="${esc(it.id)}">Delete</button>
                    </div></div>`;
            }).join('') || '<p style="color:var(--text-muted); font-size: 0.85rem;">Nothing added here yet.</p>';
        }

        function resetForm(s) {
            state[s.key].editingId = null;
            fieldsOf(s.key).forEach((el) => (el.value = ''));
            $('title-' + s.key).textContent = 'Add ' + s.label;
            btn('cancel', s.key).style.display = 'none';
        }

        async function loadCMS() {
            try {
                const data = await (await fetch('../api/endpoints/get_resume.php')).json();
                PROFILE_FIELDS.forEach((f) => ($('p-' + f).value = (data.profile || {})[f] || (f === 'layout' ? 'top' : '')));
                
                const photoUrl = (data.profile || {}).photo_url || '';
                if (photoUrl) {
                    $('photoPreview').src = '../public/' + photoUrl; 
                    $('photoPreviewContainer').style.display = 'flex';
                }
                
                SECTIONS.forEach((s) => { state[s.key].items = data[s.key] || []; renderList(s); });
            } catch(e) { console.error('Failed to load CMS data', e); }
        }

        $('photoUpload').addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append('photo', file);
            $('saveProfileBtn').textContent = 'Uploading Photo...';
            
            try {
                const res = await fetch('../api/endpoints/upload_photo.php', { method: 'POST', body: formData });
                const data = await res.json();
                
                if (data.error) {
                    alert(data.error);
                } else {
                    $('p-photo_url').value = data.path; 
                    $('photoPreview').src = '../public/' + data.path; 
                    $('photoPreviewContainer').style.display = 'flex';
                }
            } catch (err) { alert('Upload failed.'); }
            
            $('saveProfileBtn').textContent = 'Save Profile Settings';
            e.target.value = ''; 
        });

        $('removePhotoBtn').addEventListener('click', () => {
            $('p-photo_url').value = ''; 
            $('photoPreviewContainer').style.display = 'none';
        });

        $('saveProfileBtn').addEventListener('click', async (e) => {
            const b = e.target;
            b.textContent = 'Saving...';
            const res = await api('update_resume.php', Object.fromEntries(PROFILE_FIELDS.map((f) => [f, $('p-' + f).value])));
            b.textContent = res.error ? 'Failed: ' + res.error : 'Saved!';
            setTimeout(() => (b.textContent = 'Save Profile Settings'), 2000);
        });

        document.addEventListener('click', async (e) => {
            const b = e.target.closest('[data-act]');
            if (!b) return;
            const s = SECTIONS.find((x) => x.key === b.dataset.s);
            const st = state[s.key];

            if (b.dataset.act === 'edit') {
                const item = st.items.find((i) => String(i.id) === b.dataset.id);
                if (!item) return;
                st.editingId = item.id;
                fieldsOf(s.key).forEach((el) => {
                    const v = item[el.dataset.f.split('.')[1]] || '';
                    el.value = v === '0000-00-00' ? '' : v;
                });
                $('title-' + s.key).textContent = 'Edit ' + s.label;
                btn('cancel', s.key).style.display = 'inline-block';
                $('card-' + s.key).scrollIntoView({ behavior: 'smooth' });
            } else if (b.dataset.act === 'cancel') {
                resetForm(s);
            } else if (b.dataset.act === 'delete') {
                if (!confirm('Delete this entry?')) return;
                await api('manage_item.php', { table: s.key, action: 'delete', id: b.dataset.id });
                loadCMS();
            } else if (b.dataset.act === 'save') {
                const data = {};
                fieldsOf(s.key).forEach((el) => (data[el.dataset.f.split('.')[1]] = el.value));
                const res = await api('manage_item.php', {
                    table: s.key, action: st.editingId ? 'update' : 'add', id: st.editingId, data
                });
                if (res.error) { alert(res.error); return; }
                resetForm(s);
                loadCMS();
            }
        });

        buildSections();
        loadCMS();
    </script>
</body>
</html>