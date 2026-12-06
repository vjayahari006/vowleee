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

  document.querySelectorAll('.category-card').forEach(card => card.addEventListener('click', () => {
    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    state.category = card.dataset.category;
    $('toModels').disabled = false;
    $('categoryNote').textContent = `Selected: ${state.category}`;
    $('categoryModalText').textContent = `Would you like to preview a sample website before choosing your ${state.category.toLowerCase()} design? The final page will be personalised for your occasion.`;
    openModal('categoryModal');
  }));
  const DEMOS = {
    Wedding: { file: 'web1.html', label: 'TAMIL WEDDING · WEB 1' },
    Proposal: { file: 'web3.html', label: 'TAMIL SURPRISE · WEB 3' },
    Memories: { file: 'web2.html', label: 'THE EVER AFTER · WEB 2' },
    Anniversary: { file: 'web2.html', label: 'THE EVER AFTER · WEB 2' },
    Birthday: { file: 'web3.html', label: 'SURPRISE SAMPLE · WEB 3' },
    'Other celebration': { file: 'web1.html', label: 'TAMIL WEDDING · WEB 1' }
  };
  function showFullDemo() {
    closeModal('categoryModal');
    const frame = $('demoFrame');
    const demo = DEMOS[state.category] || DEMOS.Wedding;
    frame.src = demo.file;
    $('demoPreviewLabel').textContent = `SAMPLE DEMO · ${demo.label}`;
    $('openDemoNewTab').href = demo.file;
    openModal('demoModal');
  }
  $('previewDemoBtn')?.addEventListener('click', showFullDemo);
  $('skipDemoBtn')?.addEventListener('click', () => { closeModal('categoryModal'); go(2); });
  $('closeCategoryModal')?.addEventListener('click', () => closeModal('categoryModal'));
  function closeFullDemo() {
    closeModal('demoModal');
    $('demoFrame').src = 'about:blank';
  }
  $('closeDemoBtn')?.addEventListener('click', closeFullDemo);
  $('backFromDemoBtn')?.addEventListener('click', closeFullDemo);
  $('confirmDemoBtn')?.addEventListener('click', () => { closeFullDemo(); go(2); });
  ['categoryModal','demoModal'].forEach(id => $(id)?.addEventListener('click', e => {
    if (e.target.id === id) { if (id === 'demoModal') closeFullDemo(); else closeModal(id); }
  }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal('categoryModal'); closeFullDemo(); }
  });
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
      `Photo set: ${state.photoCount}`, `Photos selected: ${state.files.length}`, `Photo filenames: ${state.files.map(f => f.name).join(', ') || 'Not attached'}`,
      `Name: ${c.name || ''}`, `Name(s) to display: ${c.celebrant || ''}`, `Event date: ${c.eventDate || ''}`, `Email: ${c.email || ''}`, `Phone: ${c.phone || ''}`,
      `Instagram: ${c.instagram || ''}`, `Note: ${c.message || ''}`, 'Please share the next steps.'
    ].join('\n');
  }
  $('contactForm')?.addEventListener('submit', e => {
    e.preventDefault(); const form = e.currentTarget; if (!form.reportValidity()) return;
    if (!state.category) { toast('Please choose an occasion first.'); go(1); return; }
    if (state.package === 'Not selected') { toast('Please choose a package first.'); go(4); return; }
    state.contact = Object.fromEntries(new FormData(form).entries());
    const rows = [['Occasion',state.category],['Design',state.model],['Package',state.package],['Photo set',`${state.photoCount} photos`],['Uploaded',`${state.files.length} photos`],['Name',state.contact.name],['Email',state.contact.email],['Phone',state.contact.phone],['Name(s) to display',state.contact.celebrant || 'Not provided'],['Event date',state.contact.eventDate || 'Not provided'],['Instagram',state.contact.instagram || 'Not provided'],['Note',state.contact.message || 'Not provided']];
    $('finalSummary').innerHTML = rows.map(([k,v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join(''); go(6);
  });
  function openWhatsApp(contact) {
    const url = `https://wa.me/${contact.wa}?text=${encodeURIComponent(messageFor(contact))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    if (state.files.length) toast('Chat opened. Attach your selected photos in WhatsApp before sending.');
  }
  $('whatsappBtn')?.addEventListener('click', () => openWhatsApp(CONTACTS.one));
  $('whatsappBtn2')?.addEventListener('click', () => openWhatsApp(CONTACTS.two));
  $('sharePhotosAll')?.addEventListener('click', async () => {
    if (!state.files.length) {
      toast('Please upload at least one photo before sharing.');
      go(3);
      return;
    }
    if (!(window.isSecureContext && navigator.share && navigator.canShare && navigator.canShare({ files: state.files }))) {
      toast('This browser cannot attach files from the share menu. Open a WhatsApp contact and attach the photos manually.');
      openWhatsApp(CONTACTS.one);
      return;
    }
    try {
      await navigator.share({ title: 'Vowlee order request', text: messageFor({ label: 'VOWLEE enquiry' }), files: state.files });
      toast('Choose WhatsApp, select the contact, and press Send. Repeat for the second number if needed.');
    } catch (err) {
      if (err?.name !== 'AbortError') { console.error(err); toast('Sharing was not completed. Please try again.'); }
    }
  });

  $('startAgain')?.addEventListener('click', () => {
    state.category=''; state.model='Eternal'; state.photoCount=5; state.files=[]; state.contact={}; state.package='Not selected';
    $('contactForm').reset(); $('photoInput').value=''; closeModal('categoryModal'); closeFullDemo(); renderPhotos();
    document.querySelectorAll('.category-card').forEach(c=>c.classList.remove('selected'));
    document.querySelectorAll('.model-card').forEach(c=>c.classList.toggle('selected',c.dataset.model==='Eternal'));
    document.querySelectorAll('.price-select').forEach(c=>c.classList.remove('chosen'));
    setPhotoCount(5); $('toModels').disabled=true; $('finalSummary').replaceChildren(); go(0);
  });
  $('year').textContent = new Date().getFullYear();
})();
