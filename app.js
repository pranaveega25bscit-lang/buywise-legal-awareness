/* ============================================
   BUYWISE - Application Logic
   Legal Awareness for Online Shopping
   ============================================ */
(() => {
  'use strict';

  // ---------- CONSTANTS ----------
  const STORAGE_KEY = 'buywise_data';
  const APP_VERSION = '1.0.0';

  const GUIDE_TOPICS = [
    {
      id: 'consumer-rights',
      icon: 'shield',
      title: 'Your Consumer Rights in India',
      summary: 'The core rights every buyer has under the Consumer Protection Act, 2019.',
      content: `
        <h4>Key rights you have as a consumer</h4>
        <p>Under the Consumer Protection Act, 2019, consumers in India are protected when buying goods or services, including online purchases.</p>
        <ul>
          <li><strong>Right to Safety:</strong> Protection against goods and services that are hazardous to life or property.</li>
          <li><strong>Right to be Informed:</strong> You should receive clear information about quality, quantity, price, standard, and guarantee.</li>
          <li><strong>Right to Choose:</strong> Access to a variety of goods and services at competitive prices.</li>
          <li><strong>Right to be Heard:</strong> Your complaints should be heard and considered by the seller or forum.</li>
          <li><strong>Right to Seek Redressal:</strong> You can seek remedy for unfair trade practices, defective goods, or deficient services.</li>
          <li><strong>Right to Consumer Awareness:</strong> Access to information that helps you make informed decisions.</li>
        </ul>
        <h4>What counts as a defect or deficiency?</h4>
        <ul>
          <li>A product that does not match its description, quality, or promised features.</li>
          <li>A service that is delayed, careless, or not delivered as agreed.</li>
          <li>Hidden charges, misleading ads, or unfair contract terms.</li>
        </ul>
        <div class="guide-callout"><strong>Tip:</strong> Keep invoices, order confirmations, screenshots, and chat/email records. Good evidence makes it easier to enforce your rights.</div>
      `
    },
    {
      id: 'online-safety',
      icon: 'lock',
      title: 'Online Shopping Safety',
      summary: 'Practical habits to avoid fraud, fake sellers, and unsafe payments.',
      content: `
        <h4>Before you buy</h4>
        <ul>
          <li>Buy from trusted platforms or verified sellers. Check seller ratings and recent reviews.</li>
          <li>Read the full product description, including size, warranty, and return conditions.</li>
          <li>Be cautious of prices that look unrealistically low.</li>
          <li>Check the total price including shipping, taxes, and convenience fees.</li>
        </ul>
        <h4>During payment</h4>
        <ul>
          <li>Use secure payment methods on the official website/app (UPI, cards, trusted gateways).</li>
          <li>Never share OTPs, UPI PINs, CVV, or passwords with anyone — including people claiming to be support.</li>
          <li>Avoid paying via unknown links sent over SMS/WhatsApp.</li>
          <li>Confirm the URL uses HTTPS and matches the real platform.</li>
        </ul>
        <h4>After purchase</h4>
        <ul>
          <li>Save the order confirmation, invoice, and payment receipt.</li>
          <li>Record an unboxing video for high-value or fragile items.</li>
          <li>Check the return/refund window as soon as the item arrives.</li>
        </ul>
        <div class="guide-callout"><strong>Safety rule:</strong> Legitimate sellers or support agents will never ask for your OTP, PIN, or full card password.</div>
      `
    },
    {
      id: 'refunds-returns',
      icon: 'refresh',
      title: 'Refunds, Returns & Cancellations',
      summary: 'How returns work and what to do when a refund is delayed or denied.',
      content: `
        <h4>Know the policy before ordering</h4>
        <p>Return and refund rules vary by platform and product category. Always check the product page and seller policy before buying.</p>
        <ul>
          <li>Look for the return window (e.g., 7/10 days) and who pays return shipping.</li>
          <li>Some items may be non-returnable (hygiene items, perishables, customised goods) but may still be replaceable if defective.</li>
          <li>Check whether you will receive a refund to the original payment method, wallet credit, or replacement.</li>
        </ul>
        <h4>If you need a refund</h4>
        <ul>
          <li>Request the return/refund through the platform's official process first.</li>
          <li>Keep screenshots of the request, tracking, and any promised refund date.</li>
          <li>If the product is damaged or wrong, attach clear photos/videos.</li>
          <li>Note the refund reference number and follow up in writing.</li>
        </ul>
        <h4>If the refund is delayed</h4>
        <ul>
          <li>Contact the seller/platform support and ask for a written timeline.</li>
          <li>Escalate to the platform grievance officer if needed.</li>
          <li>For payment failures where money was debited, contact your bank/payment provider with transaction details.</li>
        </ul>
        <div class="guide-callout"><strong>Good practice:</strong> Keep a simple timeline of dates — order, delivery, complaint, promised refund, and follow-ups.</div>
      `
    },
    {
      id: 'seller-responsibilities',
      icon: 'store',
      title: 'Seller & Platform Responsibilities',
      summary: 'What sellers and e-commerce platforms are expected to provide.',
      content: `
        <h4>What sellers must do</h4>
        <ul>
          <li>Provide accurate product descriptions, images, and specifications.</li>
          <li>Honor warranties, guarantees, and return promises shown at purchase time.</li>
          <li>Deliver the correct product in acceptable condition within the stated time.</li>
          <li>Issue bills/invoices and respond to customer grievances.</li>
        </ul>
        <h4>What e-commerce platforms should provide</h4>
        <ul>
          <li>Clear seller details, pricing, and terms and conditions.</li>
          <li>A working grievance redressal mechanism and grievance officer contact (as applicable under e-commerce rules).</li>
          <li>Transparent refund/cancellation/return policies.</li>
          <li>Fair handling of complaints and no unfair trade practices.</li>
        </ul>
        <h4>Unfair trade practices to watch for</h4>
        <ul>
          <li>False or misleading advertisements and fake discounts.</li>
          <li>Posting fake reviews or manipulating ratings.</li>
          <li>Charging for services/products not ordered.</li>
          <li>Refusing legitimate refunds or returns without valid reason.</li>
        </ul>
        <div class="guide-callout"><strong>Note:</strong> If a platform or seller ignores a valid complaint, you can escalate through official consumer channels.</div>
      `
    },
    {
      id: 'evidence',
      icon: 'folder',
      title: 'Evidence Collection for Complaints',
      summary: 'What to collect so your complaint is clear, credible, and actionable.',
      content: `
        <h4>Essential evidence to keep</h4>
        <ul>
          <li>Order confirmation page/screenshot and order ID.</li>
          <li>Tax invoice/bill and payment receipt (UPI/card/bank reference).</li>
          <li>Product listing screenshot showing price, description, and promises.</li>
          <li>Photos/videos of the product, packaging, shipping label, and defect/damage.</li>
          <li>Delivery proof, tracking history, and return/refund request screenshots.</li>
          <li>Emails, chat transcripts, and call logs with dates and names.</li>
        </ul>
        <h4>How to organize it</h4>
        <ul>
          <li>Store everything in one folder named with the order ID.</li>
          <li>Keep a simple timeline document: what happened and when.</li>
          <li>Write a short summary: what you ordered, what went wrong, and the remedy you want.</li>
        </ul>
        <div class="guide-callout"><strong>Why it matters:</strong> Clear evidence reduces back-and-forth and strengthens your case with the seller, platform, or consumer forum.</div>
      `
    },
    {
      id: 'consumer-protection',
      icon: 'landmark',
      title: 'Consumer Protection & Filing Awareness',
      summary: 'Where to complain and how consumer protection works in India.',
      content: `
        <h4>Start with the seller/platform</h4>
        <p>Most issues can be resolved by contacting the seller or platform support first. Use the in-app help, email, or grievance officer channel and keep written records.</p>
        <h4>National Consumer Helpline (NCH)</h4>
        <ul>
          <li>You can seek guidance or register a grievance through the National Consumer Helpline.</li>
          <li>Helpline: <strong>1915</strong> (or 1800-11-4000). Website: <strong>consumerhelpline.gov.in</strong>.</li>
        </ul>
        <h4>Consumer Commissions</h4>
        <ul>
          <li>Consumer disputes can be filed before the appropriate District/State/National Consumer Disputes Redressal Commission based on the claim value and rules.</li>
          <li>E-filing may be available through official portals such as <strong>edaakhil.nic.in</strong>.</li>
        </ul>
        <h4>Be precise and factual</h4>
        <ul>
          <li>State facts, dates, amounts, and the relief you want (refund, replacement, compensation as applicable).</li>
          <li>Attach supporting documents and avoid emotional or abusive language.</li>
        </ul>
        <div class="guide-callout"><strong>Important:</strong> This is general awareness information, not legal advice. Procedures and limits can change; check the official portal for current requirements.</div>
      `
    }
  ];

  const QUICK_TIPS = [
    { icon: 'receipt', title: 'Keep Every Invoice', text: 'Save order confirmations, invoices, and payment receipts for every online purchase.' },
    { icon: 'camera', title: 'Record Unboxing', text: 'For expensive or fragile items, an unboxing video can be valuable evidence.' },
    { icon: 'clock', title: 'Act Within the Window', text: 'Return and complaint windows are time-limited. Check them as soon as you receive the item.' },
    { icon: 'shield', title: 'Never Share OTP/PIN', text: 'Real support teams will never ask for your OTP, UPI PIN, CVV, or password.' }
  ];

  const NEXT_STEPS = [
    {
      title: 'Collect and Secure Evidence',
      desc: 'Before contacting anyone, gather everything that proves what you ordered, what you paid, and what went wrong.',
      items: [
        'Save order ID, invoice, payment receipt, and transaction reference.',
        'Take clear photos/videos of the product, packaging, and defect.',
        'Screenshot the product listing, price, and return policy.',
        'Keep emails, chats, and call records with dates.'
      ],
      tip: 'Create one folder per order ID so nothing gets lost when you need it.'
    },
    {
      title: 'Contact the Seller or Platform',
      desc: 'Use the official support channel of the platform or seller. Explain the issue clearly and request a specific remedy.',
      items: [
        'Use in-app help/support, official email, or the listed grievance channel.',
        'State the problem, order ID, date, and what you want (refund/replacement/repair).',
        'Ask for a complaint/ticket number and a written response timeline.',
        'Be polite but firm; stick to facts.'
      ],
      tip: 'Written communication (email/chat) is easier to use as evidence than phone calls alone.'
    },
    {
      title: 'Escalate to the Grievance Officer',
      desc: 'If support does not resolve the issue, escalate to the platform\'s grievance officer or nodal contact as published on their website.',
      items: [
        'Find the grievance officer contact in the platform\'s "Contact Us" or "Grievance" page.',
        'Send a clear email with your ticket number, timeline, and evidence.',
        'Mention the resolution you expect and a reasonable deadline.',
        'Keep a copy of the escalation.'
      ],
      tip: 'Include attachments in a common format (PDF/JPG) and keep file sizes reasonable.'
    },
    {
      title: 'Use the National Consumer Helpline',
      desc: 'If the seller/platform does not respond fairly, seek guidance or register your grievance with the National Consumer Helpline.',
      items: [
        'Call 1915 (or 1800-11-4000) or visit consumerhelpline.gov.in.',
        'Keep your evidence and a short timeline ready.',
        'Note any reference number you receive.',
        'Follow the instructions given by the helpline.'
      ],
      tip: 'The helpline can guide you on next steps; it is a good intermediate escalation.'
    },
    {
      title: 'Consider a Formal Consumer Complaint',
      desc: 'For unresolved disputes, you may file a complaint with the appropriate Consumer Disputes Redressal Commission. Check the official portal for eligibility and process.',
      items: [
        'Review the claim value and the appropriate commission (District/State/National).',
        'Prepare a clear complaint with facts, dates, evidence, and the relief sought.',
        'Use official portals (such as e-Daakhil) or seek help from a legal aid clinic/advocate.',
        'Keep copies of everything you submit.'
      ],
      tip: 'For case-specific legal strategy, deadlines, or drafting, consult a qualified advocate. This app provides general awareness only.'
    }
  ];

  const RESOURCES = [
    {
      name: 'National Consumer Helpline (NCH)',
      desc: 'Government helpline for consumer grievance guidance and registration.',
      url: 'https://consumerhelpline.gov.in/',
      urlLabel: 'consumerhelpline.gov.in',
      note: 'Helpline: 1915 / 1800-11-4000'
    },
    {
      name: 'Department of Consumer Affairs',
      desc: 'Information on consumer protection, policies, and initiatives in India.',
      url: 'https://consumeraffairs.nic.in/',
      urlLabel: 'consumeraffairs.nic.in',
      note: 'Official government portal'
    },
    {
      name: 'e-Daakhil (Consumer Case Filing)',
      desc: 'Online portal for filing consumer complaints with Consumer Commissions (availability/rules as per portal).',
      url: 'https://edaakhil.nic.in/',
      urlLabel: 'edaakhil.nic.in',
      note: 'Check current filing requirements'
    },
    {
      name: 'Consumer Protection Act (Overview)',
      desc: 'Learn about the legal framework for consumer rights and protections in India.',
      url: 'https://consumeraffairs.nic.in/acts-and-rules/consumer-protection',
      urlLabel: 'consumeraffairs.nic.in (Acts & Rules)',
      note: 'Official acts and rules'
    }
  ];
  // ---------- STATE ----------
  let state = loadState();
  let activePage = 'dashboard';
  let activeGuideId = GUIDE_TOPICS[0].id;
  let progressFilter = 'all';
  let confirmCallback = null;

  // ---------- UTILITIES ----------
  const $ = (id) => document.getElementById(id);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function uid(prefix = 'id') {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  function todayISO() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function formatMoney(n) {
    const num = Number(n);
    if (Number.isNaN(num)) return '₹0.00';
    return '₹' + num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function debounce(fn, ms = 250) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
  }

  function getStatusPillClass(status) {
    const map = {
      'Ordered': 'pill-blue',
      'Shipped': 'pill-amber',
      'Delivered': 'pill-green',
      'Cancelled': 'pill-red',
      'Returned': 'pill-violet',
      'Refunded': 'pill-green',
      'Open': 'pill-amber',
      'In Progress': 'pill-blue',
      'Escalated': 'pill-violet',
      'Resolved': 'pill-green',
      'Closed': 'pill-gray'
    };
    return map[status] || 'pill-gray';
  }

  function getPriorityPillClass(p) {
    const map = { 'Low': 'pill-green', 'Medium': 'pill-amber', 'High': 'pill-red' };
    return map[p] || 'pill-gray';
  }

  // ---------- STORAGE ----------
  function defaultState() {
    return {
      version: APP_VERSION,
      records: [],
      complaints: [],
      learning: { completed: {} } // id -> true
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return defaultState();
      return {
        version: APP_VERSION,
        records: Array.isArray(parsed.records) ? parsed.records : [],
        complaints: Array.isArray(parsed.complaints) ? parsed.complaints : [],
        learning: parsed.learning && typeof parsed.learning === 'object'
          ? { completed: parsed.learning.completed && typeof parsed.learning.completed === 'object' ? parsed.learning.completed : {} }
          : { completed: {} }
      };
    } catch (e) {
      console.warn('BUYWISE: could not load saved data, starting fresh.', e);
      return defaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function resetState() {
    state = defaultState();
    saveState();
  }
  // ---------- TOASTS ----------
  function showToast(type, title, msg) {
    const container = $('toastContainer');
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    const icons = {
      success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
      error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/></svg>',
      info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7h.01M11 11h1v5h1"/></svg>',
      warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 9v4m0 4h.01"/><path d="M10.3 4.5l-7.4 12.8A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.7l-7.4-12.8a2 2 0 0 0-3.4 0Z"/></svg>'
    };
    el.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <div class="toast-body">
        <p class="toast-title">${escapeHTML(title)}</p>
        ${msg ? `<p class="toast-msg">${escapeHTML(msg)}</p>` : ''}
      </div>
    `;
    container.appendChild(el);
    setTimeout(() => { el.remove(); }, 3800);
  }

  // ---------- NAVIGATION / ROUTING ----------
  function showPage(page) {
    activePage = page;
    $$('.page').forEach(p => p.classList.toggle('active', p.id === `page-${page}`));
    $$('.nav-item[data-page]').forEach(btn => btn.classList.toggle('active', btn.dataset.page === page));

    const titles = {
      dashboard: 'Dashboard',
      records: 'Shopping Records',
      complaints: 'Complaint Tracker',
      guide: 'Legal Awareness Guide',
      nextsteps: 'Legal Next Steps',
      progress: 'Learning Progress'
    };
    $('pageTitle').textContent = titles[page] || 'BUYWISE';

    // close mobile sidebar
    $('sidebar').classList.remove('open');
    $('sidebarOverlay').classList.remove('show');

    // update hash for deep-linking
    if (location.hash !== '#' + page) {
      history.replaceState(null, '', '#' + page);
    }

    // Refresh page content on show
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleHashChange() {
    const hash = (location.hash || '#dashboard').replace('#', '').trim();
    const allowed = ['dashboard', 'records', 'complaints', 'guide', 'nextsteps', 'progress'];
    showPage(allowed.includes(hash) ? hash : 'dashboard');
  }

  // ---------- MODAL HELPERS ----------
  function openModal(id) {
    const m = $(id);
    if (!m) return;
    m.classList.add('show');
    m.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    const m = $(id);
    if (!m) return;
    m.classList.remove('show');
    m.setAttribute('aria-hidden', 'true');
    // only unlock body if no other modals open
    if (!$('.modal.show')) document.body.style.overflow = '';
  }
  function closeAllModals() {
    $$('.modal').forEach(m => { m.classList.remove('show'); m.setAttribute('aria-hidden', 'true'); });
    document.body.style.overflow = '';
  }

  function confirmAction({ title, message, okText = 'Delete', okClass = 'btn-danger', onOk }) {
    $('confirmTitle').textContent = title;
    $('confirmMessage').textContent = message;
    const okBtn = $('confirmOk');
    okBtn.textContent = okText;
    okBtn.className = `btn ${okClass}`;
    confirmCallback = onOk;
    openModal('confirmModal');
  }

  function showDetail({ eyebrow = 'Details', title, html }) {
    $('detailEyebrow').textContent = eyebrow;
    $('detailTitle').textContent = title;
    $('detailBody').innerHTML = html;
    openModal('detailModal');
  }

  // ---------- FORM HELPERS ----------
  function clearErrors(formEl) {
    $$('.field-error', formEl).forEach(el => { el.textContent = ''; });
    $$('.input', formEl).forEach(el => { el.classList.remove('has-error'); });
  }
  function setError(fieldId, msg) {
    const err = $('err-' + fieldId);
    const input = $(fieldId);
    if (err) err.textContent = msg;
    if (input) input.classList.toggle('has-error', !!msg);
  }
  function valueOf(id) {
    const el = $(id);
    return el ? el.value.trim() : '';
  }
  // ---------- RECORDS CRUD ----------
  function openRecordModal(record = null) {
    clearErrors($('recordForm'));
    $('recordForm').reset();
    $('recordId').value = record ? record.id : '';
    $('recordModalTitle').textContent = record ? 'Edit Purchase Record' : 'Add Purchase Record';
    $('recordSaveBtn').textContent = record ? 'Update Record' : 'Save Record';
    $('recordDate').max = todayISO();
    if (record) {
      $('recordProduct').value = record.product || '';
      $('recordOrderId').value = record.orderId || '';
      $('recordSeller').value = record.seller || '';
      $('recordDate').value = record.date || '';
      $('recordPrice').value = record.price ?? '';
      $('recordStatus').value = record.status || '';
      $('recordNotes').value = record.notes || '';
    } else {
      $('recordDate').value = todayISO();
    }
    $('recordNotesCount').textContent = String($('recordNotes').value.length);
    openModal('recordModal');
  }

  function validateRecord() {
    let ok = true;
    const product = valueOf('recordProduct');
    const orderId = valueOf('recordOrderId');
    const seller = valueOf('recordSeller');
    const date = valueOf('recordDate');
    const priceRaw = valueOf('recordPrice');
    const status = valueOf('recordStatus');
    const notes = valueOf('recordNotes');

    if (!product) { setError('recordProduct', 'Product name is required.'); ok = false; }
    else if (product.length < 2) { setError('recordProduct', 'Enter a fuller product name.'); ok = false; }
    else setError('recordProduct', '');

    if (!orderId) { setError('recordOrderId', 'Order ID is required.'); ok = false; }
    else if (!/^[A-Za-z0-9\-\/#]+$/.test(orderId)) { setError('recordOrderId', 'Use letters, numbers, - / # only.'); ok = false; }
    else setError('recordOrderId', '');

    if (!seller) { setError('recordSeller', 'Seller/platform name is required.'); ok = false; }
    else setError('recordSeller', '');

    if (!date) { setError('recordDate', 'Purchase date is required.'); ok = false; }
    else if (date > todayISO()) { setError('recordDate', 'Date cannot be in the future.'); ok = false; }
    else setError('recordDate', '');

    const price = Number(priceRaw);
    if (priceRaw === '') { setError('recordPrice', 'Price is required.'); ok = false; }
    else if (Number.isNaN(price) || price < 0) { setError('recordPrice', 'Enter a valid price (0 or more).'); ok = false; }
    else if (price > 99999999) { setError('recordPrice', 'Price seems too large.'); ok = false; }
    else setError('recordPrice', '');

    if (!status) { setError('recordStatus', 'Please select an order status.'); ok = false; }
    else setError('recordStatus', '');

    return { ok, data: { product, orderId, seller, date, price: Number(price.toFixed(2)), status, notes } };
  }

  function saveRecord(e) {
    e.preventDefault();
    const { ok, data } = validateRecord();
    if (!ok) { showToast('error', 'Check the form', 'Please fix the highlighted fields.'); return; }
    const id = valueOf('recordId');
    if (id) {
      const idx = state.records.findIndex(r => r.id === id);
      if (idx === -1) { showToast('error', 'Not found', 'This record no longer exists.'); closeModal('recordModal'); return; }
      state.records[idx] = { ...state.records[idx], ...data, updatedAt: new Date().toISOString() };
      showToast('success', 'Record updated', `"${data.product}" was updated.`);
    } else {
      state.records.unshift({ id: uid('rec'), ...data, createdAt: new Date().toISOString() });
      showToast('success', 'Record added', `"${data.product}" was saved.`);
    }
    saveState();
    closeModal('recordModal');
    renderAll();
  }

  function deleteRecord(id) {
    const rec = state.records.find(r => r.id === id);
    if (!rec) return;
    confirmAction({
      title: 'Delete purchase record',
      message: `Delete "${rec.product}" (${rec.orderId})? This cannot be undone.`,
      okText: 'Delete Record',
      onOk: () => {
        state.records = state.records.filter(r => r.id !== id);
        saveState();
        renderAll();
        showToast('success', 'Record deleted', 'The purchase record was removed.');
      }
    });
  }

  function viewRecord(id) {
    const r = state.records.find(x => x.id === id);
    if (!r) return;
    showDetail({
      eyebrow: 'Shopping Record',
      title: r.product,
      html: `
        <div class="detail-grid">
          <div class="detail-item"><span class="detail-label">Product</span><div class="detail-value">${escapeHTML(r.product)}</div></div>
          <div class="detail-item"><span class="detail-label">Order ID</span><div class="detail-value">${escapeHTML(r.orderId)}</div></div>
          <div class="detail-item"><span class="detail-label">Seller / Platform</span><div class="detail-value">${escapeHTML(r.seller)}</div></div>
          <div class="detail-item"><span class="detail-label">Purchase Date</span><div class="detail-value">${escapeHTML(formatDate(r.date))}</div></div>
          <div class="detail-item"><span class="detail-label">Price</span><div class="detail-value">${escapeHTML(formatMoney(r.price))}</div></div>
          <div class="detail-item"><span class="detail-label">Status</span><div class="detail-value"><span class="pill ${getStatusPillClass(r.status)}">${escapeHTML(r.status)}</span></div></div>
          <div class="detail-item detail-block"><span class="detail-label">Notes</span><div class="detail-value">${r.notes ? escapeHTML(r.notes) : '<span class="td-muted">No notes</span>'}</div></div>
        </div>
      `
    });
  }
  // ---------- COMPLAINTS CRUD ----------
  function openComplaintModal(complaint = null) {
    clearErrors($('complaintForm'));
    $('complaintForm').reset();
    $('complaintId').value = complaint ? complaint.id : '';
    $('complaintModalTitle').textContent = complaint ? 'Edit Complaint' : 'Register Complaint';
    $('complaintSaveBtn').textContent = complaint ? 'Update Complaint' : 'Save Complaint';
    $('complaintDate').max = todayISO();
    if (complaint) {
      $('complaintProduct').value = complaint.product || '';
      $('complaintType').value = complaint.type || '';
      $('complaintDate').value = complaint.date || '';
      $('complaintPriority').value = complaint.priority || '';
      $('complaintStatus').value = complaint.status || '';
      $('complaintSeller').value = complaint.seller || '';
      $('complaintDesc').value = complaint.description || '';
    } else {
      $('complaintDate').value = todayISO();
      $('complaintStatus').value = 'Open';
      $('complaintPriority').value = 'Medium';
    }
    $('complaintDescCount').textContent = String($('complaintDesc').value.length);
    openModal('complaintModal');
  }

  function validateComplaint() {
    let ok = true;
    const product = valueOf('complaintProduct');
    const type = valueOf('complaintType');
    const date = valueOf('complaintDate');
    const priority = valueOf('complaintPriority');
    const status = valueOf('complaintStatus');
    const seller = valueOf('complaintSeller');
    const description = valueOf('complaintDesc');

    if (!product) { setError('complaintProduct', 'Product/order reference is required.'); ok = false; }
    else setError('complaintProduct', '');
    if (!type) { setError('complaintType', 'Please select a complaint type.'); ok = false; }
    else setError('complaintType', '');
    if (!date) { setError('complaintDate', 'Date filed is required.'); ok = false; }
    else if (date > todayISO()) { setError('complaintDate', 'Date cannot be in the future.'); ok = false; }
    else setError('complaintDate', '');
    if (!priority) { setError('complaintPriority', 'Please select a priority.'); ok = false; }
    else setError('complaintPriority', '');
    if (!status) { setError('complaintStatus', 'Please select a status.'); ok = false; }
    else setError('complaintStatus', '');
    if (!description) { setError('complaintDesc', 'Description is required.'); ok = false; }
    else if (description.length < 15) { setError('complaintDesc', 'Please provide a bit more detail (at least 15 characters).'); ok = false; }
    else setError('complaintDesc', '');

    return { ok, data: { product, type, date, priority, status, seller, description } };
  }

  function saveComplaint(e) {
    e.preventDefault();
    const { ok, data } = validateComplaint();
    if (!ok) { showToast('error', 'Check the form', 'Please fix the highlighted fields.'); return; }
    const id = valueOf('complaintId');
    if (id) {
      const idx = state.complaints.findIndex(c => c.id === id);
      if (idx === -1) { showToast('error', 'Not found', 'This complaint no longer exists.'); closeModal('complaintModal'); return; }
      state.complaints[idx] = { ...state.complaints[idx], ...data, updatedAt: new Date().toISOString() };
      showToast('success', 'Complaint updated', 'The complaint was updated.');
    } else {
      state.complaints.unshift({ id: uid('cmp'), ...data, createdAt: new Date().toISOString() });
      showToast('success', 'Complaint registered', 'Your complaint was saved and can be tracked here.');
    }
    saveState();
    closeModal('complaintModal');
    renderAll();
  }

  function deleteComplaint(id) {
    const c = state.complaints.find(x => x.id === id);
    if (!c) return;
    confirmAction({
      title: 'Delete complaint',
      message: `Delete complaint for "${c.product}" (${c.type})? This cannot be undone.`,
      okText: 'Delete Complaint',
      onOk: () => {
        state.complaints = state.complaints.filter(x => x.id !== id);
        saveState();
        renderAll();
        showToast('success', 'Complaint deleted', 'The complaint was removed.');
      }
    });
  }

  function viewComplaint(id) {
    const c = state.complaints.find(x => x.id === id);
    if (!c) return;
    showDetail({
      eyebrow: 'Complaint Details',
      title: c.product,
      html: `
        <div class="detail-grid">
          <div class="detail-item"><span class="detail-label">Product / Order</span><div class="detail-value">${escapeHTML(c.product)}</div></div>
          <div class="detail-item"><span class="detail-label">Complaint Type</span><div class="detail-value">${escapeHTML(c.type)}</div></div>
          <div class="detail-item"><span class="detail-label">Date Filed</span><div class="detail-value">${escapeHTML(formatDate(c.date))}</div></div>
          <div class="detail-item"><span class="detail-label">Priority</span><div class="detail-value"><span class="pill ${getPriorityPillClass(c.priority)}">${escapeHTML(c.priority)}</span></div></div>
          <div class="detail-item"><span class="detail-label">Status</span><div class="detail-value"><span class="pill ${getStatusPillClass(c.status)}">${escapeHTML(c.status)}</span></div></div>
          <div class="detail-item"><span class="detail-label">Seller / Platform</span><div class="detail-value">${c.seller ? escapeHTML(c.seller) : '<span class="td-muted">Not specified</span>'}</div></div>
          <div class="detail-item detail-block"><span class="detail-label">Description</span><div class="detail-value">${escapeHTML(c.description)}</div></div>
        </div>
      `
    });
  }
  // ---------- RENDER: DASHBOARD ----------
  function renderDashboard() {
    const records = state.records;
    const complaints = state.complaints;
    const activeComplaints = complaints.filter(c => !['Resolved', 'Closed'].includes(c.status));
    const resolved = complaints.filter(c => c.status === 'Resolved' || c.status === 'Closed');
    const totalTopics = GUIDE_TOPICS.length;
    const completedCount = GUIDE_TOPICS.filter(t => state.learning.completed[t.id]).length;
    const pct = totalTopics ? Math.round((completedCount / totalTopics) * 100) : 0;

    $('statPurchases').textContent = String(records.length);
    $('statPurchasesMeta').textContent = records.length ? `${records.filter(r => r.status === 'Delivered').length} delivered` : 'No records yet';
    $('statActive').textContent = String(activeComplaints.length);
    $('statActiveMeta').textContent = activeComplaints.length ? 'Needs attention' : 'All clear';
    $('statResolved').textContent = String(resolved.length);
    $('statResolvedMeta').textContent = resolved.length ? 'Complaints resolved' : 'No resolutions yet';
    $('statLearning').textContent = pct + '%';
    $('statLearningMeta').textContent = `${completedCount} of ${totalTopics} topics`;

    // recent purchases
    const recent = [...records].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 5);
    const tbody = $('dashRecentPurchases');
    if (!recent.length) {
      tbody.innerHTML = '<tr class="empty-row"><td colspan="5">No purchases yet. Add your first record.</td></tr>';
    } else {
      tbody.innerHTML = recent.map(r => `
        <tr>
          <td><button class="table-link" data-view-record="${r.id}">${escapeHTML(r.product)}</button></td>
          <td class="td-muted">${escapeHTML(r.orderId)}</td>
          <td class="td-muted">${escapeHTML(formatDate(r.date))}</td>
          <td class="td-bold">${escapeHTML(formatMoney(r.price))}</td>
          <td><span class="pill ${getStatusPillClass(r.status)}">${escapeHTML(r.status)}</span></td>
        </tr>
      `).join('');
    }

    // ring
    const ring = $('dashRing');
    const circumference = 2 * Math.PI * 52;
    ring.style.strokeDasharray = String(circumference.toFixed(1));
    ring.style.strokeDashoffset = String((circumference * (1 - pct / 100)).toFixed(1));
    $('dashRingValue').textContent = pct + '%';

    // snapshot list
    const snap = $('dashProgressList');
    snap.innerHTML = GUIDE_TOPICS.slice(0, 4).map(t => {
      const done = !!state.learning.completed[t.id];
      return `
        <div class="snapshot-topic ${done ? 'done' : ''}">
          <span class="snapshot-dot ${done ? 'done' : ''}"></span>
          <span>${escapeHTML(t.title)}</span>
        </div>
      `;
    }).join('') + (GUIDE_TOPICS.length > 4 ? `<div class="snapshot-topic"><span class="snapshot-dot"></span><span>+${GUIDE_TOPICS.length - 4} more topics</span></div>` : '');

    // tips
    $('dashTips').innerHTML = QUICK_TIPS.map(t => `
      <div class="tip-card">
        <div class="tip-icon">${iconSvg(t.icon)}</div>
        <p class="tip-title">${escapeHTML(t.title)}</p>
        <p class="tip-text">${escapeHTML(t.text)}</p>
      </div>
    `).join('');
  }
  // ---------- RENDER: RECORDS ----------
  function renderRecords() {
    const q = ($('recordSearch').value || '').trim().toLowerCase();
    const status = $('recordStatusFilter').value;
    let rows = [...state.records];
    if (status !== 'all') rows = rows.filter(r => r.status === status);
    if (q) {
      rows = rows.filter(r =>
        (r.product || '').toLowerCase().includes(q) ||
        (r.orderId || '').toLowerCase().includes(q) ||
        (r.seller || '').toLowerCase().includes(q) ||
        (r.status || '').toLowerCase().includes(q)
      );
    }
    rows.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || '').localeCompare(a.createdAt || ''));

    const tbody = $('recordsTableBody');
    if (!rows.length) {
      const msg = state.records.length ? 'No records match your search/filter.' : 'No shopping records yet. Click "Add Record" to get started.';
      tbody.innerHTML = `<tr class="empty-row"><td colspan="7">${escapeHTML(msg)}</td></tr>`;
    } else {
      tbody.innerHTML = rows.map(r => `
        <tr>
          <td>
            <button class="table-link" data-view-record="${r.id}">${escapeHTML(r.product)}</button>
            ${r.notes ? `<div class="td-muted" style="font-size:11px;margin-top:3px;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHTML(r.notes)}</div>` : ''}
          </td>
          <td class="td-muted">${escapeHTML(r.orderId)}</td>
          <td>${escapeHTML(r.seller)}</td>
          <td class="td-muted">${escapeHTML(formatDate(r.date))}</td>
          <td class="td-bold">${escapeHTML(formatMoney(r.price))}</td>
          <td><span class="pill ${getStatusPillClass(r.status)}">${escapeHTML(r.status)}</span></td>
          <td class="td-actions">
            <div class="action-btns">
              <button class="action-btn" data-edit-record="${r.id}" aria-label="Edit record" title="Edit">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h4l10.2-10.2a1 1 0 0 0 0-1.4l-2.6-2.6a1 1 0 0 0-1.4 0L4 16v4Z"/><path d="m12.5 6.5 3 3"/></svg>
              </button>
              <button class="action-btn action-delete" data-delete-record="${r.id}" aria-label="Delete record" title="Delete">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 7h14"/><path d="M9 7V5h6v2"/><path d="M7 7l1 12h8l1-12"/><path d="M10 11v5m4-5v5"/></svg>
              </button>
            </div>
          </td>
        </tr>
      `).join('');
    }
    $('recordsCount').textContent = `${rows.length} ${rows.length === 1 ? 'record' : 'records'}${rows.length !== state.records.length ? ` (of ${state.records.length})` : ''}`;
    $('badgeRecords').textContent = String(state.records.length);
    $('badgeRecords').dataset.empty = state.records.length ? 'false' : 'true';
  }

  // ---------- RENDER: COMPLAINTS ----------
  function renderComplaints() {
    const q = ($('complaintSearch').value || '').trim().toLowerCase();
    const status = $('complaintStatusFilter').value;
    const type = $('complaintTypeFilter').value;
    let rows = [...state.complaints];
    if (status !== 'all') rows = rows.filter(c => c.status === status);
    if (type !== 'all') rows = rows.filter(c => c.type === type);
    if (q) {
      rows = rows.filter(c =>
        (c.product || '').toLowerCase().includes(q) ||
        (c.type || '').toLowerCase().includes(q) ||
        (c.status || '').toLowerCase().includes(q) ||
        (c.description || '').toLowerCase().includes(q) ||
        (c.seller || '').toLowerCase().includes(q)
      );
    }
    rows.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.createdAt || '').localeCompare(a.createdAt || ''));

    const tbody = $('complaintsTableBody');
    if (!rows.length) {
      const msg = state.complaints.length ? 'No complaints match your search/filter.' : 'No complaints registered. Click "Register Complaint" to add one.';
      tbody.innerHTML = `<tr class="empty-row"><td colspan="7">${escapeHTML(msg)}</td></tr>`;
    } else {
      tbody.innerHTML = rows.map(c => `
        <tr>
          <td class="td-muted" style="font-size:12px;">${escapeHTML(c.id.slice(-8).toUpperCase())}</td>
          <td>
            <button class="table-link" data-view-complaint="${c.id}">${escapeHTML(c.product)}</button>
            ${c.seller ? `<div class="td-muted" style="font-size:11px;margin-top:3px;">${escapeHTML(c.seller)}</div>` : ''}
          </td>
          <td>${escapeHTML(c.type)}</td>
          <td class="td-muted">${escapeHTML(formatDate(c.date))}</td>
          <td><span class="pill ${getPriorityPillClass(c.priority)}">${escapeHTML(c.priority)}</span></td>
          <td><span class="pill ${getStatusPillClass(c.status)}">${escapeHTML(c.status)}</span></td>
          <td class="td-actions">
            <div class="action-btns">
              <button class="action-btn" data-edit-complaint="${c.id}" aria-label="Edit complaint" title="Edit">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h4l10.2-10.2a1 1 0 0 0 0-1.4l-2.6-2.6a1 1 0 0 0-1.4 0L4 16v4Z"/><path d="m12.5 6.5 3 3"/></svg>
              </button>
              <button class="action-btn action-delete" data-delete-complaint="${c.id}" aria-label="Delete complaint" title="Delete">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 7h14"/><path d="M9 7V5h6v2"/><path d="M7 7l1 12h8l1-12"/><path d="M10 11v5m4-5v5"/></svg>
              </button>
            </div>
          </td>
        </tr>
      `).join('');
    }
    $('complaintsCount').textContent = `${rows.length} ${rows.length === 1 ? 'complaint' : 'complaints'}${rows.length !== state.complaints.length ? ` (of ${state.complaints.length})` : ''}`;

    const openCount = state.complaints.filter(c => c.status === 'Open').length;
    const prog = state.complaints.filter(c => c.status === 'In Progress').length;
    const esc = state.complaints.filter(c => c.status === 'Escalated').length;
    const res = state.complaints.filter(c => c.status === 'Resolved' || c.status === 'Closed').length;
    $('complaintOpen').textContent = String(openCount);
    $('complaintProgress').textContent = String(prog);
    $('complaintEscalated').textContent = String(esc);
    $('complaintResolved').textContent = String(res);

    const active = openCount + prog + esc;
    $('badgeComplaints').textContent = String(active);
    $('badgeComplaints').dataset.empty = active ? 'false' : 'true';
  }
  // ---------- RENDER: GUIDE ----------
  function getGuideIcon(name) {
    return iconSvg(name);
  }

  function renderGuide() {
    const total = GUIDE_TOPICS.length;
    const done = GUIDE_TOPICS.filter(t => state.learning.completed[t.id]).length;
    $('guideProgressPill').textContent = `${done} / ${total} topics read`;

    const list = $('guideList');
    list.innerHTML = GUIDE_TOPICS.map(t => {
      const isDone = !!state.learning.completed[t.id];
      const active = t.id === activeGuideId;
      return `
        <button class="guide-item ${active ? 'active' : ''}" data-guide-id="${t.id}">
          <span class="guide-item-icon">${getGuideIcon(t.icon)}</span>
          <span class="guide-item-body">
            <span class="guide-item-title">${escapeHTML(t.title)}</span>
            <span class="guide-item-meta">${escapeHTML(t.summary)}</span>
          </span>
          <span class="guide-item-badge ${isDone ? '' : 'pending'}">${isDone ? 'Read' : 'To read'}</span>
        </button>
      `;
    }).join('');

    const topic = GUIDE_TOPICS.find(t => t.id === activeGuideId) || GUIDE_TOPICS[0];
    if (!topic) return;
    const isDone = !!state.learning.completed[topic.id];
    $('guideDetail').innerHTML = `
      <article class="guide-article" aria-live="polite">
        <div class="guide-article-head">
          <p class="guide-article-kicker">${getGuideIcon(topic.icon)} <span>Consumer Awareness Topic</span></p>
          <h3 class="guide-article-title">${escapeHTML(topic.title)}</h3>
          <p class="guide-article-lead">${escapeHTML(topic.summary)}</p>
        </div>
        <div class="guide-article-body">
          ${topic.content}
        </div>
        <div class="guide-article-actions">
          <button class="btn ${isDone ? 'btn-outline mark-read-btn done' : 'btn-primary mark-read-btn'}" id="btnToggleRead" data-topic-id="${topic.id}">
            ${isDone
              ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M9 12l2 2 4-5"/><circle cx="12" cy="12" r="9"/></svg> Marked as Read'
              : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" width="18" height="18"><path d="M9 12l2 2 4-5"/><circle cx="12" cy="12" r="9"/></svg> Mark as Read'}
          </button>
          <button class="btn btn-ghost" data-goto="progress">View Learning Progress</button>
        </div>
      </article>
    `;
  }

  function toggleTopicRead(topicId) {
    if (!topicId) return;
    const currently = !!state.learning.completed[topicId];
    if (currently) {
      delete state.learning.completed[topicId];
      showToast('info', 'Marked as unread', 'You can come back to this topic anytime.');
    } else {
      state.learning.completed[topicId] = true;
      showToast('success', 'Topic completed', 'Great work — your progress was saved.');
    }
    saveState();
    renderAll();
  }
  // ---------- RENDER: NEXT STEPS ----------
  function renderNextSteps() {
    $('stepsTimeline').innerHTML = NEXT_STEPS.map((s, i) => `
      <div class="step-card">
        <div class="step-marker">
          <div class="step-num">${i + 1}</div>
          <div class="step-line"></div>
        </div>
        <div class="step-content">
          <h3 class="step-title">${escapeHTML(s.title)}</h3>
          <p class="step-desc">${escapeHTML(s.desc)}</p>
          <ul class="step-list">
            ${s.items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}
          </ul>
          <div class="step-tip"><strong>Tip:</strong> ${escapeHTML(s.tip)}</div>
        </div>
      </div>
    `).join('');

    $('resourcesGrid').innerHTML = RESOURCES.map(r => `
      <div class="resource-card">
        <div class="resource-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 4 9 15 15 0 0 1-4 9 15 15 0 0 1-4-9 15 15 0 0 1 4-9Z"/></svg>
        </div>
        <div class="resource-body">
          <p class="resource-name">${escapeHTML(r.name)}</p>
          <p class="resource-desc">${escapeHTML(r.desc)}</p>
          <div class="resource-meta">
            <a class="resource-link" href="${escapeHTML(r.url)}" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5"/><path d="M10 14 19 5"/><path d="M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4"/></svg>
              <span>${escapeHTML(r.urlLabel)}</span>
            </a>
            <span class="resource-note">${escapeHTML(r.note)}</span>
          </div>
        </div>
      </div>
    `).join('');
  }
  // ---------- RENDER: LEARNING PROGRESS ----------
  function renderProgress() {
    const total = GUIDE_TOPICS.length;
    const completed = GUIDE_TOPICS.filter(t => state.learning.completed[t.id]).length;
    const pending = total - completed;
    const pct = total ? Math.round((completed / total) * 100) : 0;

    $('learnRingValue').textContent = pct + '%';
    $('learnBar').style.width = pct + '%';
    $('learnBarLabel').textContent = `${completed} of ${total} completed`;
    $('pstatCompleted').textContent = String(completed);
    $('pstatPending').textContent = String(pending);
    $('pstatTotal').textContent = String(total);

    const heading = pct === 100 ? 'All topics completed!' :
      pct >= 50 ? 'Great progress — keep going!' :
      pct > 0 ? 'Good start — keep learning!' : "Let's get started";
    const sub = pct === 100
      ? 'You’ve completed the BUYWISE consumer awareness checklist. Review topics anytime.'
      : 'Work through the topics below to strengthen your consumer awareness.';
    $('learnHeading').textContent = heading;
    $('learnSubheading').textContent = sub;

    // ring
    const ring = $('learnRing');
    const circumference = 2 * Math.PI * 60;
    ring.style.strokeDasharray = String(circumference.toFixed(1));
    ring.style.strokeDashoffset = String((circumference * (1 - pct / 100)).toFixed(1));

    // chips
    $$('.chip[data-progress-filter]').forEach(ch => {
      ch.classList.toggle('active', ch.dataset.progressFilter === progressFilter);
    });

    // checklist
    let items = GUIDE_TOPICS.map(t => ({ ...t, done: !!state.learning.completed[t.id] }));
    if (progressFilter === 'pending') items = items.filter(i => !i.done);
    if (progressFilter === 'completed') items = items.filter(i => i.done);

    const wrap = $('learningChecklist');
    if (!items.length) {
      const msg = progressFilter === 'completed'
        ? 'No completed topics yet. Mark a topic as read to see it here.'
        : 'No pending topics. You have completed everything!';
      wrap.innerHTML = `<div class="empty-state"><div class="empty-state-icon">${iconSvg('check')}</div><h3>${progressFilter === 'completed' ? 'Nothing completed yet' : 'All done'}</h3><p>${escapeHTML(msg)}</p></div>`;
      return;
    }

    wrap.innerHTML = items.map(t => `
      <div class="check-item ${t.done ? 'is-done' : ''}">
        <div class="check-box-wrap">
          <span class="check-box ${t.done ? 'checked' : ''}">
            <input type="checkbox" data-toggle-topic="${t.id}" ${t.done ? 'checked' : ''} aria-label="Mark ${escapeHTML(t.title)} as ${t.done ? 'pending' : 'completed'}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12 4 4 10-9"/></svg>
          </span>
        </div>
        <div class="check-body">
          <div class="check-title-row">
            <p class="check-title">${escapeHTML(t.title)}</p>
            <span class="check-status ${t.done ? 'done' : ''}">${t.done ? 'Completed' : 'Pending'}</span>
          </div>
          <p class="check-desc">${escapeHTML(t.summary)}</p>
          <div class="check-meta">
            <span class="check-tag">Consumer Awareness</span>
            <button class="table-link" data-guide-jump="${t.id}" style="font-size:12px;">Read topic</button>
          </div>
        </div>
      </div>
    `).join('');
  }
  // ---------- ICONS (inline SVG) ----------
  function iconSvg(name) {
    const icons = {
      shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 20 6v5c0 5.5-3.5 8.5-8 10-4.5-1.5-8-4.5-8-10V6l8-3Z"/><path d="m9 12 2 2 4-5"/></svg>',
      lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/></svg>',
      refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M7 12h10"/></svg>',
      store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l1.5-4.5h15L21 9"/><path d="M3 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 3 0"/><path d="M5 11.5V20h14v-8.5"/><path d="M9 20v-5h6v5"/></svg>',
      folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>',
      landmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10h16"/><path d="m12 4 8 6H4l8-6Z"/><path d="M6 10v7m4-7v7m4-7v7m4-7v7"/><path d="M4 20h16"/></svg>',
      receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 3h10v18l-2-1.5L13 21l-2-1.5L9 21l-2-1.5V3Z"/><path d="M9 8h6m-6 4h6m-6 4h3"/></svg>',
      camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 7l1.5-2h3L15 7h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3Z"/><circle cx="12" cy="13" r="3"/></svg>',
      clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
      check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 12l2 2 4-5"/><circle cx="12" cy="12" r="9"/></svg>'
    };
    return icons[name] || icons.shield;
  }
  // ---------- SEARCH ----------
  function handleGlobalSearch() {
    const q = ($('globalSearch').value || '').trim().toLowerCase();
    const box = $('searchResults');
    if (!q) {
      box.classList.remove('show');
      box.innerHTML = '';
      return;
    }

    const results = [];

    // records
    state.records.forEach(r => {
      const hay = `${r.product} ${r.orderId} ${r.seller} ${r.status} ${r.notes || ''}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: 'Record',
          typeClass: 'type-record',
          title: r.product,
          sub: `Order ${r.orderId} • ${r.seller} • ${formatDate(r.date)}`,
          action: () => { showPage('records'); setTimeout(() => viewRecord(r.id), 100); }
        });
      }
    });

    // complaints
    state.complaints.forEach(c => {
      const hay = `${c.product} ${c.type} ${c.status} ${c.description} ${c.seller || ''}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: 'Complaint',
          typeClass: 'type-complaint',
          title: c.product,
          sub: `${c.type} • ${c.status} • ${formatDate(c.date)}`,
          action: () => { showPage('complaints'); setTimeout(() => viewComplaint(c.id), 100); }
        });
      }
    });

    // guide topics
    GUIDE_TOPICS.forEach(t => {
      const hay = `${t.title} ${t.summary}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: 'Guide',
          typeClass: 'type-guide',
          title: t.title,
          sub: t.summary,
          action: () => { activeGuideId = t.id; showPage('guide'); }
        });
      }
    });

    // next steps
    NEXT_STEPS.forEach((s, idx) => {
      const hay = `${s.title} ${s.desc} ${s.items.join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: 'Steps',
          typeClass: 'type-guide',
          title: `Step ${idx + 1}: ${s.title}`,
          sub: s.desc,
          action: () => { showPage('nextsteps'); }
        });
      }
    });

    if (!results.length) {
      box.innerHTML = `<div class="search-empty">No results for "<strong>${escapeHTML(q)}</strong>". Try a product name, order ID, complaint type, or topic.</div>`;
      box.classList.add('show');
      return;
    }

    box.innerHTML = `<div class="search-results-head">${results.length} result${results.length === 1 ? '' : 's'}</div>` +
      results.slice(0, 12).map((r, i) => `
        <button class="search-result-item" data-search-idx="${i}">
          <span class="search-result-type ${r.typeClass}">${escapeHTML(r.type)}</span>
          <span class="search-result-body">
            <span class="search-result-title">${escapeHTML(r.title)}</span>
            <span class="search-result-sub">${escapeHTML(r.sub)}</span>
          </span>
        </button>
      `).join('');
    box.classList.add('show');

    // bind actions (temporary)
    box._actions = results.slice(0, 12).map(r => r.action);
  }

  function closeSearch() {
    $('searchResults').classList.remove('show');
  }
  // ---------- EXPORT / BACKUP ----------
  function downloadBlob(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function csvEscape(value) {
    const s = String(value ?? '');
    if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportRecordsCSV() {
    if (!state.records.length) { showToast('warn', 'Nothing to export', 'Add at least one shopping record first.'); return; }
    const header = ['Product', 'Order ID', 'Seller', 'Purchase Date', 'Price (INR)', 'Status', 'Notes'];
    const rows = state.records.map(r => [r.product, r.orderId, r.seller, r.date, r.price, r.status, r.notes || '']);
    const csv = [header, ...rows].map(row => row.map(csvEscape).join(',')).join('\n');
    downloadBlob('\uFEFF' + csv, `buywise_shopping_records_${todayISO()}.csv`, 'text/csv;charset=utf-8;');
    showToast('success', 'CSV exported', `${state.records.length} shopping record(s) exported.`);
  }

  function exportComplaintsCSV() {
    if (!state.complaints.length) { showToast('warn', 'Nothing to export', 'Add at least one complaint first.'); return; }
    const header = ['ID', 'Product/Order', 'Type', 'Date Filed', 'Priority', 'Status', 'Seller', 'Description'];
    const rows = state.complaints.map(c => [c.id, c.product, c.type, c.date, c.priority, c.status, c.seller || '', c.description]);
    const csv = [header, ...rows].map(row => row.map(csvEscape).join(',')).join('\n');
    downloadBlob('\uFEFF' + csv, `buywise_complaints_${todayISO()}.csv`, 'text/csv;charset=utf-8;');
    showToast('success', 'CSV exported', `${state.complaints.length} complaint(s) exported.`);
  }

  function backupData() {
    const payload = {
      app: 'BUYWISE',
      version: APP_VERSION,
      exportedAt: new Date().toISOString(),
      data: state
    };
    downloadBlob(JSON.stringify(payload, null, 2), `buywise_backup_${todayISO()}.json`, 'application/json');
    showToast('success', 'Backup downloaded', 'Your BUYWISE data was exported as a JSON backup.');
  }

  function restoreData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const data = parsed && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        if (!data || ( !Array.isArray(data.records) && !Array.isArray(data.complaints) && !data.learning )) {
          throw new Error('Invalid backup format');
        }
        confirmAction({
          title: 'Restore backup',
          message: 'This will replace your current BUYWISE data on this device with the backup file. Continue?',
          okText: 'Restore Backup',
          okClass: 'btn-primary',
          onOk: () => {
            state = {
              version: APP_VERSION,
              records: Array.isArray(data.records) ? data.records : [],
              complaints: Array.isArray(data.complaints) ? data.complaints : [],
              learning: data.learning && typeof data.learning === 'object'
                ? { completed: (data.learning.completed && typeof data.learning.completed === 'object') ? data.learning.completed : {} }
                : { completed: {} }
            };
            saveState();
            renderAll();
            showToast('success', 'Backup restored', 'Your data was restored successfully.');
          }
        });
      } catch (err) {
        console.error(err);
        showToast('error', 'Restore failed', 'The selected file is not a valid BUYWISE backup.');
      } finally {
        $('restoreInput').value = '';
      }
    };
    reader.readAsText(file);
  }
  // ---------- RENDER ALL ----------
  function renderAll() {
    renderDashboard();
    renderRecords();
    renderComplaints();
    renderGuide();
    renderNextSteps();
    renderProgress();
  }

  // ---------- EVENT BINDING ----------
  function bindEvents() {
    // Sidebar / nav
    $('hamburger').addEventListener('click', () => {
      $('sidebar').classList.add('open');
      $('sidebarOverlay').classList.add('show');
    });
    $('sidebarClose').addEventListener('click', () => {
      $('sidebar').classList.remove('open');
      $('sidebarOverlay').classList.remove('show');
    });
    $('sidebarOverlay').addEventListener('click', () => {
      $('sidebar').classList.remove('open');
      $('sidebarOverlay').classList.remove('show');
    });

    $$('.nav-item[data-page]').forEach(btn => {
      btn.addEventListener('click', () => showPage(btn.dataset.page));
    });

    // any element with data-goto
    document.body.addEventListener('click', (e) => {
      const go = e.target.closest('[data-goto]');
      if (go) { showPage(go.dataset.goto); return; }

      const viewRec = e.target.closest('[data-view-record]');
      if (viewRec) { viewRecord(viewRec.dataset.viewRecord); return; }
      const editRec = e.target.closest('[data-edit-record]');
      if (editRec) {
        const rec = state.records.find(r => r.id === editRec.dataset.editRecord);
        if (rec) openRecordModal(rec);
        return;
      }
      const delRec = e.target.closest('[data-delete-record]');
      if (delRec) { deleteRecord(delRec.dataset.deleteRecord); return; }

      const viewCmp = e.target.closest('[data-view-complaint]');
      if (viewCmp) { viewComplaint(viewCmp.dataset.viewComplaint); return; }
      const editCmp = e.target.closest('[data-edit-complaint]');
      if (editCmp) {
        const c = state.complaints.find(x => x.id === editCmp.dataset.editComplaint);
        if (c) openComplaintModal(c);
        return;
      }
      const delCmp = e.target.closest('[data-delete-complaint]');
      if (delCmp) { deleteComplaint(delCmp.dataset.deleteComplaint); return; }

      const guideItem = e.target.closest('[data-guide-id]');
      if (guideItem) { activeGuideId = guideItem.dataset.guideId; renderGuide(); return; }

      const guideJump = e.target.closest('[data-guide-jump]');
      if (guideJump) { activeGuideId = guideJump.dataset.guideJump; showPage('guide'); return; }

      const searchItem = e.target.closest('[data-search-idx]');
      if (searchItem) {
        const idx = Number(searchItem.dataset.searchIdx);
        const fn = $('searchResults')._actions && $('searchResults')._actions[idx];
        closeSearch();
        $('globalSearch').value = '';
        if (typeof fn === 'function') fn();
        return;
      }
    });

    // Record modal
    $('btnAddRecord').addEventListener('click', () => openRecordModal(null));
    $('recordModalClose').addEventListener('click', () => closeModal('recordModal'));
    $('recordModalBackdrop').addEventListener('click', () => closeModal('recordModal'));
    $('recordCancel').addEventListener('click', () => closeModal('recordModal'));
    $('recordForm').addEventListener('submit', saveRecord);
    $('recordNotes').addEventListener('input', () => { $('recordNotesCount').textContent = String($('recordNotes').value.length); });

    // Complaint modal
    $('btnAddComplaint').addEventListener('click', () => openComplaintModal(null));
    $('complaintModalClose').addEventListener('click', () => closeModal('complaintModal'));
    $('complaintModalBackdrop').addEventListener('click', () => closeModal('complaintModal'));
    $('complaintCancel').addEventListener('click', () => closeModal('complaintModal'));
    $('complaintForm').addEventListener('submit', saveComplaint);
    $('complaintDesc').addEventListener('input', () => { $('complaintDescCount').textContent = String($('complaintDesc').value.length); });

    // Confirm modal
    $('confirmClose').addEventListener('click', () => { closeModal('confirmModal'); confirmCallback = null; });
    $('confirmBackdrop').addEventListener('click', () => { closeModal('confirmModal'); confirmCallback = null; });
    $('confirmCancel').addEventListener('click', () => { closeModal('confirmModal'); confirmCallback = null; });
    $('confirmOk').addEventListener('click', () => {
      const fn = confirmCallback;
      confirmCallback = null;
      closeModal('confirmModal');
      if (typeof fn === 'function') fn();
    });

    // Detail modal
    $('detailClose').addEventListener('click', () => closeModal('detailModal'));
    $('detailBackdrop').addEventListener('click', () => closeModal('detailModal'));
    $('detailOk').addEventListener('click', () => closeModal('detailModal'));

    // Escape to close modals / search
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeSearch();
        // close topmost modal
        const open = $$('.modal.show');
        if (open.length) closeModal(open[open.length - 1].id);
      }
      // focus search on /
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        if (!['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) && !document.activeElement.isContentEditable) {
          e.preventDefault();
          $('globalSearch').focus();
        }
      }
    });

    // Search
    $('globalSearch').addEventListener('input', debounce(handleGlobalSearch, 180));
    $('globalSearch').addEventListener('focus', () => { if ($('globalSearch').value.trim()) handleGlobalSearch(); });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrap') && !e.target.closest('.search-results')) closeSearch();
    });

    // Filters
    $('recordSearch').addEventListener('input', debounce(renderRecords, 150));
    $('recordStatusFilter').addEventListener('change', renderRecords);
    $('complaintSearch').addEventListener('input', debounce(renderComplaints, 150));
    $('complaintStatusFilter').addEventListener('change', renderComplaints);
    $('complaintTypeFilter').addEventListener('change', renderComplaints);

    // Export / backup
    $('btnExportRecords').addEventListener('click', exportRecordsCSV);
    $('btnExportComplaints').addEventListener('click', exportComplaintsCSV);
    $('btnBackup').addEventListener('click', backupData);
    $('restoreInput').addEventListener('change', (e) => restoreData(e.target.files && e.target.files[0]));

    // Progress filter
    $$('.chip[data-progress-filter]').forEach(ch => {
      ch.addEventListener('click', () => { progressFilter = ch.dataset.progressFilter; renderProgress(); });
    });

    // Checklist toggle (delegated for checkbox)
    document.body.addEventListener('change', (e) => {
      const t = e.target;
      if (t && t.matches('[data-toggle-topic]')) {
        toggleTopicRead(t.dataset.toggleTopic);
      }
    });

    // Guide mark-read button (delegated because re-rendered)
    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('#btnToggleRead');
      if (btn) toggleTopicRead(btn.dataset.topicId);
    });

    // Reset progress
    $('btnResetProgress').addEventListener('click', () => {
      confirmAction({
        title: 'Reset learning progress',
        message: 'This will mark all topics as pending. Your shopping records and complaints will not be affected.',
        okText: 'Reset Progress',
        okClass: 'btn-danger',
        onOk: () => {
          state.learning.completed = {};
          saveState();
          renderAll();
          showToast('success', 'Progress reset', 'All learning topics were set to pending.');
        }
      });
    });

    window.addEventListener('hashchange', handleHashChange);
  }
  // ---------- PWA / SERVICE WORKER ----------
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    // Service workers require http/https (not file://)
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('BUYWISE: service worker registration failed:', err);
      });
    });
  }

  // ---------- SAMPLE DATA (for first run) ----------
  function maybeSeedDemo() {
    if (state.records.length || state.complaints.length) return;
    const seeded = localStorage.getItem('buywise_seeded');
    if (seeded) return;
    // Seed a small, realistic example so the dashboard isn't empty on first open
    state.records = [
      { id: uid('rec'), product: 'Wireless Earbuds', orderId: 'OD3102456789', seller: 'Amazon', date: todayISO(), price: 1499, status: 'Delivered', notes: 'Keep invoice for warranty.', createdAt: new Date().toISOString() },
      { id: uid('rec'), product: 'Cotton Bedsheet Set', orderId: 'FK2039981122', seller: 'Flipkart', date: todayISO(), price: 899, status: 'Shipped', notes: '', createdAt: new Date().toISOString() }
    ];
    state.complaints = [
      { id: uid('cmp'), product: 'Phone Charger (OD1099223344)', type: 'Wrong Product', date: todayISO(), priority: 'Medium', status: 'Open', seller: 'Myntra', description: 'Received a different charger model than what was ordered. Requested replacement through the app.', createdAt: new Date().toISOString() }
    ];
    saveState();
    localStorage.setItem('buywise_seeded', '1');
  }

  // ---------- INIT ----------
  function init() {
    bindEvents();
    maybeSeedDemo();
    handleHashChange();
    renderAll();
    registerSW();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
