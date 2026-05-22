function isLoggedIn() {
  return localStorage.getItem(window.SiteApp.ADMIN_SESSION_KEY) === 'true';
}
function requireAuth() {
  const isLoginPage = location.pathname.includes('login.html');
  if (!isLoggedIn() && !isLoginPage) location.href = 'login.html';
  if (isLoggedIn() && isLoginPage) location.href = 'dashboard.html';
}
function login(code) {
  if (String(code || '').trim() === '1243') {
    localStorage.setItem(window.SiteApp.ADMIN_SESSION_KEY, 'true');
    return true;
  }
  return false;
}
function logout() { localStorage.removeItem(window.SiteApp.ADMIN_SESSION_KEY); location.href = 'login.html'; }
function metric(id, value) { const el = document.getElementById(id); if (el) el.textContent = value; }
function esc(value = '') { return window.SiteApp.escapeHTML ? window.SiteApp.escapeHTML(value) : String(value); }
function splitFeatures(value='') { return String(value).split('\n').map(x => x.trim()).filter(Boolean); }
function joinFeatures(arr) { return Array.isArray(arr) ? arr.join('\n') : String(arr || ''); }

function buildRow(item, type) {
  const title = item.name || item.title || item.email || item.whatsapp || item.id;
  const extra = item.role || item.category || item.company || item.tech || item.price || item.description || item.text || '';
  return `<tr><td>${esc(title)}</td><td>${esc(extra)}</td><td><button class="btn btn-sm" data-edit="${type}" data-id="${esc(item.id)}">تعديل</button> <button class="btn btn-outline btn-sm" data-delete="${type}" data-id="${esc(item.id)}">حذف</button></td></tr>`;
}
function renderTables() {
  const data = window.SiteApp.getData();
  const mappings = [
    ['projects-table', data.projects, 'projects'], ['services-table', data.services, 'services'], ['pricing-table', data.pricing, 'pricing'], ['process-table', data.process, 'process'],
    ['team-table', data.team, 'team'], ['testimonials-table', data.testimonials, 'testimonials'], ['posts-table', data.posts, 'posts']
  ];
  mappings.forEach(([id, arr, type]) => { const el = document.getElementById(id); if (el) el.innerHTML = (arr || []).map(item => buildRow(item, type)).join('') || '<tr><td colspan="3">لا توجد بيانات</td></tr>'; });
  const messages = document.getElementById('messages-table');
  if (messages) messages.innerHTML = (data.contactMessages || []).map(msg => `<tr><td>${esc(msg.name)}</td><td>${esc(msg.email)}</td><td>${esc(msg.service)}</td><td>${esc(msg.message)}</td></tr>`).join('') || '<tr><td colspan="4">لا توجد رسائل بعد</td></tr>';
  metric('metric-projects', (data.projects || []).length); metric('metric-services', (data.services || []).length); metric('metric-team', (data.team || []).length); metric('metric-posts', (data.posts || []).length); metric('metric-messages', (data.contactMessages || []).length);
}
function clearForms() { document.querySelectorAll('.admin-form').forEach(form => form.reset()); document.querySelectorAll('[name="id"]').forEach(el => el.value = ''); }
function upsertCollection(collectionName, payload) { const data = window.SiteApp.getData(); const collection = data[collectionName] || []; const index = collection.findIndex(item => item.id === payload.id); if (index >= 0) collection[index] = payload; else collection.unshift(payload); data[collectionName] = collection; window.SiteApp.saveData(data); renderTables(); clearForms(); }
function deleteFromCollection(collectionName, id) { const data = window.SiteApp.getData(); data[collectionName] = (data[collectionName] || []).filter(item => item.id !== id); window.SiteApp.saveData(data); renderTables(); }
function fillForm(collectionName, id) { const data = window.SiteApp.getData(); const item = (data[collectionName] || []).find(entry => entry.id === id); const form = document.querySelector(`[data-form="${collectionName}"]`); if (!item || !form) return; Object.keys(item).forEach(key => { const field = form.querySelector(`[name="${key}"]`); if (!field) return; if (key === 'features') field.value = joinFeatures(item[key]); else if (field.type === 'checkbox') field.checked = Boolean(item[key]); else field.value = item[key]; }); }
function initForms() {
  const mappings = {
    projects: (fd) => ({ id: fd.get('id') || window.SiteApp.createId('pr'), name: fd.get('name'), type: fd.get('type'), description: fd.get('description'), problem: fd.get('problem'), tech: fd.get('tech'), live: fd.get('live'), github: '', duration: fd.get('duration'), image: (fd.get('image') || 'assets/images/project-1.svg').replace(/^\.\.\//, ''), featured: fd.get('featured') === 'on' }),
    services: (fd) => ({ id: fd.get('id') || window.SiteApp.createId('srv'), title: fd.get('title'), description: fd.get('description'), icon: fd.get('icon') || '✨' }),
    pricing: (fd) => ({ id: fd.get('id') || window.SiteApp.createId('pkg'), title: fd.get('title'), price: fd.get('price'), details: fd.get('details'), features: splitFeatures(fd.get('features')) }),
    process: (fd) => ({ id: fd.get('id') || window.SiteApp.createId('ps'), title: fd.get('title'), text: fd.get('text') }),
    team: (fd) => ({ id: fd.get('id') || window.SiteApp.createId('tm'), name: fd.get('name'), role: fd.get('role'), skills: fd.get('skills'), image: (fd.get('image') || 'assets/images/team-1.svg').replace(/^\.\.\//, '') }),
    testimonials: (fd) => ({ id: fd.get('id') || window.SiteApp.createId('ts'), name: fd.get('name'), company: fd.get('company'), text: fd.get('text') }),
    posts: (fd) => ({ id: fd.get('id') || window.SiteApp.createId('bl'), title: fd.get('title'), excerpt: fd.get('excerpt'), content: fd.get('content'), date: fd.get('date') || new Date().toISOString().slice(0, 10), category: fd.get('category') })
  };
  document.querySelectorAll('.admin-form').forEach(form => form.addEventListener('submit', (e) => { e.preventDefault(); const collectionName = form.dataset.form; upsertCollection(collectionName, mappings[collectionName](new FormData(form))); }));
}
function initSettingsForm() {
  const form = document.getElementById('settings-form'); if (!form) return; const data = window.SiteApp.getData();
  const set = (name, value) => { const el = form.querySelector(`[name="${name}"]`); if (el) el.value = value || ''; };
  set('brandName', data.brandName); set('tagline', data.tagline); set('aboutTitle', data.about?.title); set('aboutText', data.about?.text); set('mission', data.about?.mission); set('vision', data.about?.vision);
  set('whatsapp', data.contact?.whatsapp); set('phoneDisplay', data.contact?.phoneDisplay); set('email', data.contact?.email); set('facebook', data.contact?.facebook); set('instagram', data.contact?.instagram); set('linkedin', data.contact?.linkedin);
  set('firebaseStatus', data.firebase?.status); set('firebaseProjectId', data.firebase?.projectId); set('firebaseCollectionName', data.firebase?.collectionName);
  form.addEventListener('submit', (e) => { e.preventDefault(); const fd = new FormData(form); const payload = window.SiteApp.getData(); payload.brandName = fd.get('brandName'); payload.tagline = fd.get('tagline'); payload.about = payload.about || {}; payload.about.title = fd.get('aboutTitle'); payload.about.text = fd.get('aboutText'); payload.about.mission = fd.get('mission'); payload.about.vision = fd.get('vision'); payload.contact = payload.contact || {}; ['whatsapp','phoneDisplay','email','facebook','instagram','linkedin'].forEach(k => payload.contact[k] = fd.get(k)); payload.firebase = payload.firebase || {}; payload.firebase.enabled = fd.get('firebaseEnabled') === 'on'; payload.firebase.status = fd.get('firebaseStatus'); payload.firebase.projectId = fd.get('firebaseProjectId'); payload.firebase.collectionName = fd.get('firebaseCollectionName'); window.SiteApp.saveData(payload); alert('تم حفظ الإعدادات.'); });
}
function initActions() {
  document.addEventListener('click', (e) => { const deleteBtn = e.target.closest('[data-delete]'); const editBtn = e.target.closest('[data-edit]'); if (deleteBtn && confirm('حذف هذا العنصر؟')) deleteFromCollection(deleteBtn.dataset.delete, deleteBtn.dataset.id); if (editBtn) { fillForm(editBtn.dataset.edit, editBtn.dataset.id); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
  const resetBtn = document.getElementById('reset-site-data'); if (resetBtn) resetBtn.addEventListener('click', () => { if (confirm('هل تريد إعادة الموقع للبيانات الافتراضية؟')) { window.SiteApp.resetData(); location.reload(); } });
  const exportBtn = document.getElementById('export-json'); if (exportBtn) exportBtn.addEventListener('click', () => { const blob = new Blob([JSON.stringify(window.SiteApp.getData(), null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'haroo-site-data.json'; a.click(); URL.revokeObjectURL(url); });
  const importInput = document.getElementById('import-json'); if (importInput) importInput.addEventListener('change', async (e) => { const file = e.target.files[0]; if (!file) return; try { window.SiteApp.saveData(JSON.parse(await file.text())); location.reload(); } catch { alert('ملف JSON غير صالح.'); } });
  document.querySelectorAll('[data-logout]').forEach(btn => btn.addEventListener('click', logout));
}
function initLogin() { const form = document.getElementById('login-form'); if (!form) return; form.addEventListener('submit', (e) => { e.preventDefault(); const ok = login(new FormData(form).get('code')); const error = document.getElementById('login-error'); if (!ok) { error.hidden = false; return; } location.href = 'dashboard.html'; }); }
document.addEventListener('DOMContentLoaded', () => { requireAuth(); initLogin(); renderTables(); initForms(); initSettingsForm(); initActions(); });
