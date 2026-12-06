(() => {
  'use strict';
  const CONTACTS = {
    one: { label: '+91 70922 10880', wa: '917092210880' },
    two: { label: '+91 86107 04653', wa: '918610704653' }
  };
  const state = { category: '', model: 'Eternal', photoCount: 5, files: [], contact: {}, package: 'Not selected' };
  const $ = id => document.getElementById(id);
  const screens = [...document.querySelectorAll('.screen')];
  let toastTimer;
  const objectUrls = [];
  function toast(message) {
    const el = $('toast'); if (!el) return;
    el.textContent = message; el.classList.add('show'); clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }
  function go(index) {
    const target = Number(index);
    if (!Number.isInteger(target) || target < 0 || target >= screens.length) return;
    screens.forEach((screen, i) => screen.classList.toggle('active', i === target));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    $('nav')?.classList.remove('open'); $('menuBtn')?.setAttribute('aria-expanded', 'false');
    if (target === 5) updateSummary();
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function openModal(id) { const el = $(id); if (el) { el.classList.add('open'); el.setAttribute('aria-hidden','false'); } }
  function closeModal(id) { const el = $(id); if (el) { el.classList.remove('open'); el.setAttribute('aria-hidden','true'); } }

  document.querySelectorAll('[data-next]').forEach(b => b.addEventListener('click', () => go(b.dataset.next)));
  document.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => go(b.dataset.back)));
  document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); go(a.dataset.go); }));
  $('brandHome')?.addEventListener('click', e => { e.preventDefault(); go(0); });
  $('menuBtn')?.addEventListener('click', () => {
    const nav = $('nav'); nav.classList.toggle('open'); $('menuBtn').setAttribute('aria-expanded', String(nav.classList.contains('open')));
  });

  const titleMap = {Birthday:'A day made just for you',Wedding:'Two hearts. One beautiful forever.',Proposal:'The beginning of our always',Memories:'Little moments, forever treasured',Anniversary:'Another year. A thousand memories.','Other celebration':'A day worth celebrating'};
  const subtitleMap = {Birthday:'A celebration filled with love, laughter and wishes.',Wedding:'A timeless celebration of your love story.',Proposal:'One special question. A memory for a lifetime.',Memories:'Every photograph holds a story worth keeping.',Anniversary:'Celebrating the beautiful journey you share.','Other celebration':'Your special day, told in your own way.'};
  const storyMap = {Birthday:'Gather the people, photographs and little details that make this birthday unforgettable.',Wedding:'Bring your favourite photographs, your story and the details of your special day together in one elegant celebration page.',Proposal:'Capture the surprise, the question and the answer. Create a page to revisit the moment your next chapter began.',Memories:'A collection of favourite photographs, meaningful notes and moments you never want to forget.',Anniversary:'Celebrate the years behind you and the memories still waiting to be made.','Other celebration':'Make room for your photographs, heartfelt words and all the little details that make your occasion yours.'};
  document.querySelectorAll('.category-card').forEach(card => card.addEventListener('click', () => {
    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected'); state.category = card.dataset.category; $('toModels').disabled = false;
    $('categoryNote').textContent = `Selected: ${state.category}`;
    $('categoryModalText').textContent = `Would you like to preview a sample ${state.category.toLowerCase()} website before choosing your design?`;
    openModal('categoryModal');
  }));
  $('previewDemoBtn')?.addEventListener('click', () => {
    closeModal('categoryModal'); const c = state.category || 'Other celebration';
    $('demoTitle').textContent = titleMap[c] || titleMap['Other celebration'];
    $('demoSubtitle').textContent = subtitleMap[c] || subtitleMap['Other celebration'];
    $('demoStory').textContent = storyMap[c] || storyMap['Other celebration']; openModal('demoModal');
  });
  $('skipDemoBtn')?.addEventListener('click', () => closeModal('categoryModal'));
  $('closeCategoryModal')?.addEventListener('click', () => closeModal('categoryModal'));
  $('closeDemoBtn')?.addEventListener('click', () => closeModal('demoModal'));
  $('confirmDemoBtn')?.addEventListener('click', () => { closeModal('demoModal'); go(2); });
  ['categoryModal','demoModal'].forEach(id => $(id)?.addEventListener('click', e => { if (e.target.id === id) closeModal(id); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal('categoryModal'); closeModal('demoModal'); } });
  $('toModels')?.addEventListener('click', () => { if (!state.category) return toast('Please choose an occasion first.'); go(2); });

  document.querySelectorAll('.model-card').forEach(card => card.addEventListener('click', () => {
    document.querySelectorAll('.model-card').forEach(c => c.classList.remove('selected')); card.classList.add('selected'); state.model = card.dataset.model;
  }));
  function revokePreviews() { objectUrls.splice(0).forEach(url => URL.revokeObjectURL(url)); }
  function updateUploadStatus() { $('uploadStatus').textContent = state.files.length ? `${state.files.length} of ${state.photoCount} photo(s) selected. Photos stay on this device until shared.` : 'Photos stay on this device until you choose to share them.'; }
  function renderPhotos() {
    const grid = $('photoPreviews'); grid.replaceChildren(); revokePreviews();
    state.files.forEach((file, index) => {
      const tile = document.createElement('div'); tile.className = 'photo-preview-item';
      const img = document.createElement('img'); img.alt = file.name; const url = URL.createObjectURL(file); objectUrls.push(url); img.src = url;
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'remove-photo'; remove.textContent = '×'; remove.setAttribute('aria-label', `Remove ${file.name}`);
      remove.addEventListener('click', () => { state.files.splice(index,1); renderPhotos(); }); tile.append(img,remove); grid.append(tile);
    }); updateUploadStatus();
  }
  function setPhotoCount(count) {
    state.photoCount = Number(count);
    document.querySelectorAll('.photo-option[data-count]').forEach(c => c.classList.toggle('selected', Number(c.dataset.count) === state.photoCount));
    $('customCount').value = '';
    if (state.files.length > state.photoCount) { state.files = []; $('photoInput').value = ''; renderPhotos(); toast(`Photo limit changed to ${state.photoCount}. Please select photos again.`); }
  }
  document.querySelectorAll('.photo-option[data-count]').forEach(c => c.addEventListener('click', () => setPhotoCount(c.dataset.count)));
  $('customCount')?.addEventListener('change', e => {
    if (!e.target.value) return; state.photoCount = Number(e.target.value);
    document.querySelectorAll('.photo-option').forEach(c => c.classList.remove('selected')); e.target.closest('.photo-option').classList.add('selected');
    if (state.files.length > state.photoCount) { state.files = []; $('photoInput').value = ''; renderPhotos(); }
  });
  $('photoInput')?.addEventListener('change', e => {
    const files = [...e.target.files];
    if (files.length > state.photoCount) { toast(`Please select no more than ${state.photoCount} photos.`); e.target.value=''; return; }
    if (files.some(f => !f.type.startsWith('image/'))) { toast('Please select image files only.'); e.target.value=''; return; }
    if (files.some(f => f.size > 8*1024*1024)) { toast('Each photo must be 8 MB or smaller.'); e.target.value=''; return; }
    state.files = files; renderPhotos();
  });

  document.querySelectorAll('.price-select').forEach(b => b.addEventListener('click', () => {
    state.package = b.dataset.package; document.querySelectorAll('.price-select').forEach(x => x.classList.remove('chosen')); b.classList.add('chosen'); toast(`Selected ${state.package}`);
  }));
  function updateSummary() {
    $('sumCategory').textContent = state.category || 'Not selected'; $('sumModel').textContent = state.model;
    $('sumPackage').textContent = state.package; $('sumCount').textContent = `${state.photoCount} photos`; $('sumUploads').textContent = `${state.files.length} photos`;
  }
  function messageFor(contact) {
    const c = state.contact;
    return [
      'Hello Vowlee! I would like to create a celebration page.', `Vowlee contact: ${contact.label}`,
      `Occasion: ${state.category}`, `Design: ${state.model}`, `Package: ${state.package}`,
      `Photo set: ${state.photoCount}`, `Photos selected: ${state.files.length}`,
      `Name: ${c.name || ''}`, `Email: ${c.email || ''}`, `Phone: ${c.phone || ''}`,
      `Instagram: ${c.instagram || ''}`, `Note: ${c.message || ''}`, 'Please share the next steps.'
    ].join('\n');
  }
  $('contactForm')?.addEventListener('submit', e => {
    e.preventDefault(); const form = e.currentTarget; if (!form.reportValidity()) return;
    if (!state.category) { toast('Please choose an occasion first.'); go(1); return; }
    state.contact = Object.fromEntries(new FormData(form).entries());
    const rows = [['Occasion',state.category],['Design',state.model],['Package',state.package],['Photo set',`${state.photoCount} photos`],['Uploaded',`${state.files.length} photos`],['Name',state.contact.name],['Email',state.contact.email],['Phone',state.contact.phone]];
    $('finalSummary').innerHTML = rows.map(([k,v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join(''); go(6);
  });
  function openWhatsApp(contact) {
    const url = `https://wa.me/${contact.wa}?text=${encodeURIComponent(messageFor(contact))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    if (state.files.length) toast('Chat opened. Attach your selected photos in WhatsApp before sending.');
  }
  $('whatsappBtn')?.addEventListener('click', () => openWhatsApp(CONTACTS.one));
  $('whatsappBtn2')?.addEventListener('click', () => openWhatsApp(CONTACTS.two));
  async function sharePhotos(contact) {
    if (!state.files.length) { openWhatsApp(contact); return; }
    const text = messageFor(contact);
    if (navigator.share && navigator.canShare) {
      try {
        const payload = { title:'Vowlee enquiry', text, files:state.files };
        if (navigator.canShare({files:state.files})) { await navigator.share(payload); toast('Choose WhatsApp and the intended contact in the share menu, then press Send.'); return; }
      } catch (err) { if (err?.name === 'AbortError') return; console.warn('Native file share unavailable',err); }
    }
    openWhatsApp(contact); toast('This browser cannot share files directly. Attach the selected photos manually in WhatsApp.');
  }
  $('sharePhotos1')?.addEventListener('click', () => sharePhotos(CONTACTS.one));
  $('sharePhotos2')?.addEventListener('click', () => sharePhotos(CONTACTS.two));

  $('startAgain')?.addEventListener('click', () => {
    state.category=''; state.model='Eternal'; state.photoCount=5; state.files=[]; state.contact={}; state.package='Not selected';
    $('contactForm').reset(); $('photoInput').value=''; renderPhotos();
    document.querySelectorAll('.category-card').forEach(c=>c.classList.remove('selected'));
    document.querySelectorAll('.model-card').forEach(c=>c.classList.toggle('selected',c.dataset.model==='Eternal'));
    document.querySelectorAll('.price-select').forEach(c=>c.classList.remove('chosen'));
    setPhotoCount(5); $('toModels').disabled=true; $('finalSummary').replaceChildren(); go(0);
  });
  $('year').textContent = new Date().getFullYear();
})();
