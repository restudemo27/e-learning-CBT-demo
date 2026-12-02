/* ============================================================
   SMAPATISPA LEARNING — MODE DEMO (halaman)
   - Semua permintaan ke server diarahkan ke backend tiruan di Web Worker (js/demo-backend.js).
     Tidak ada data yang keluar dari browser: tidak ada Apps Script, Sheets, Drive, email, atau WhatsApp asli.
   - Menampilkan label DEMO, daftar akun demo, dan tombol reset data.
   ============================================================ */
(function () {
  'use strict';
  var CFG = window.SP_CONFIG || (window.SP_CONFIG = {});
  var URL0 = CFG.GAS_URL || 'https://script.google.com/macros/s/DEMO-tanpa-server-data-di-browser/exec';
  var PASS = 'demo123';
  var AKUN = [
    { u: 'admin', r: 'Admin', d: 'Administrator Sekolah — semua menu admin, WhatsApp & Email, Kapasitas Data' },
    { u: 'suwandi', r: 'Guru + Wali Kelas', d: 'Drs. H. Suwandi — guru Fisika, wali kelas XI-2 MIPA' },
    { u: 'dewi', r: 'Guru', d: 'Dewi Lestari — guru mata pelajaran' },
    { u: '222310148', r: 'Siswa', d: 'Rina Lestari — XI-2 MIPA' },
    { u: '222310142', r: 'Siswa', d: 'Ahmad Fauzi — XI-2 MIPA (punya nilai sementara)' }
  ];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var V = (document.currentScript && /[?&]v=([\w]+)/.exec(document.currentScript.src) || [])[1] || '';

  // ── Backend di Web Worker ──
  var worker = null, seq = 0, pend = {}, storageOk = true, fatal = null, readyRes;
  var ready = new Promise(function (res) { readyRes = res; });
  try {
    worker = new Worker('js/demo-backend.js' + (V ? '?v=' + V : ''));
    worker.onmessage = function (ev) {
      var m = ev.data || {};
      if (m.type === 'res' && pend[m.id]) { pend[m.id](m.body); delete pend[m.id]; }
      else if (m.type === 'ready') { storageOk = m.storage !== false; readyRes(); }
      else if (m.type === 'storage') storageOk = m.ok;
      else if (m.type === 'fatal') { fatal = m.message; readyRes(); }
      else if (m.type === 'resetDone') { clearLocal(true); location.reload(); }
    };
    worker.onerror = function (e) { fatal = (e && e.message) || 'Backend demo gagal dimuat.'; readyRes(); };
  } catch (e) { fatal = 'Browser ini tidak mendukung Web Worker.'; readyRes(); }
  var json = function (o) { return new Response(typeof o === 'string' ? o : JSON.stringify(o), { status: 200, headers: { 'Content-Type': 'application/json' } }); };
  var origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : input && input.url;
    if (!url || url.indexOf(URL0) !== 0) return origFetch(input, init);
    init = init || {};
    var u = new URL(url), method = String(init.method || 'GET').toUpperCase();
    if (u.searchParams.get('ping')) return Promise.resolve(json({ ok: true, demo: true }));
    var params = {}; u.searchParams.forEach(function (v, k) { params[k] = v; });
    return ready.then(function () {
      if (fatal) return json({ success: false, message: 'Mode demo tidak bisa berjalan: ' + fatal, code: 'ERR' });
      return new Promise(function (res) { var id = ++seq; pend[id] = res; worker.postMessage({ type: 'req', id: id, method: method, params: params, body: typeof init.body === 'string' ? init.body : '' }); }).then(json);
    });
  };
  if (navigator.sendBeacon) { var ob = navigator.sendBeacon.bind(navigator); navigator.sendBeacon = function (url, data) { if (String(url).indexOf(URL0) === 0) { window.fetch(url, { method: 'POST', body: typeof data === 'string' ? data : '' }); return true; } return ob(url, data); }; }
  window.addEventListener('pagehide', function () { if (worker) worker.postMessage({ type: 'flush' }); });

  // ── Berkas unggahan (gambar/PDF) ditampilkan dari penyimpanan browser lewat service worker ──
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(function () { /* gambar unggahan tidak tampil */ });
  var LOCAL = new URL('__demo_file/', location.href).href;
  var driveId = function (s) { var m = /drive\.google\.com\/(?:file\/d\/([^/?#]+)|(?:uc|thumbnail|open)\?(?:[^#]*&)?id=([^&#]+))/.exec(s || ''); return m ? decodeURIComponent(m[1] || m[2]) : ''; };
  function fixLinks(root) {
    (root.querySelectorAll ? root : document).querySelectorAll('iframe[src*="drive.google.com"],a[href*="drive.google.com"]').forEach(function (el) {
      var attr = el.tagName === 'A' ? 'href' : 'src', v = el.getAttribute(attr), id = driveId(v);
      if (id && id.indexOf('fl') === 0) el.setAttribute(attr, LOCAL + encodeURIComponent(id) + (/export=download/.test(v) ? '?dl=1' : ''));
    });
  }

  // ── Tampilan DEMO ──
  var css = '#dmChip{position:fixed;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:9000;display:flex;align-items:center;gap:6px;padding:8px 12px 8px 10px;border-radius:999px;border:0;background:#B45309;color:#fff;font:700 12px/1 Inter,system-ui,sans-serif;letter-spacing:.06em;box-shadow:0 6px 18px rgba(15,23,42,.25);cursor:pointer}' +
    '#dmChip:hover{background:#92400E}#dmChip svg{width:14px;height:14px}' +
    '@media (max-width:899px){#dmChip{bottom:calc(78px + env(safe-area-inset-bottom));right:10px;padding:7px 10px 7px 8px}}' +
    'body:has(#exam:not([hidden])) #dmChip{display:none}body:has(#shell[hidden]) #dmChip{bottom:calc(16px + env(safe-area-inset-bottom))}' +
    '#dmBack{position:fixed;inset:0;z-index:9001;background:rgba(15,23,42,.5);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '#dmPanel{width:100%;max-width:520px;max-height:calc(100vh - 32px);overflow:auto;background:var(--surface,#fff);color:var(--text,#0F172A);border-radius:18px;box-shadow:0 24px 60px rgba(15,23,42,.35);font:14px/1.55 Inter,system-ui,sans-serif}' +
    '#dmPanel .dm-hd{display:flex;align-items:flex-start;gap:12px;padding:18px 18px 8px}#dmPanel .dm-hd b{font-size:16px}#dmPanel .dm-x{margin-left:auto;border:0;background:transparent;font-size:22px;line-height:1;cursor:pointer;color:inherit;opacity:.6}' +
    '#dmPanel .dm-bd{padding:4px 18px 18px}#dmPanel .dm-tag{display:inline-block;background:#FEF3C7;color:#92400E;font:700 11px/1 Inter,sans-serif;padding:4px 7px;border-radius:6px;letter-spacing:.06em}' +
    '.dm-acc{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border,#E2E8F0);border-radius:12px;margin-top:8px}.dm-acc .dm-t{flex:1;min-width:0}.dm-acc .dm-r{font-weight:700;font-size:13px}.dm-acc .dm-d{font-size:12px;opacity:.7}' +
    '.dm-acc code,.dm-login code{font:600 12px "JetBrains Mono",monospace;background:var(--surface-2,#F1F5F9);padding:2px 6px;border-radius:6px}' +
    '.dm-btn{border:0;border-radius:10px;padding:8px 12px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer;background:#12873C;color:#fff;white-space:nowrap}.dm-btn.dm-o{background:transparent;color:#B91C1C;border:1px solid #FCA5A5}' +
    '.dm-note{font-size:12.5px;opacity:.8;margin-top:12px}.dm-note li{margin:3px 0}' +
    '.dm-login{margin-top:18px;border:1px dashed #F59E0B;background:#FFFBEB;border-radius:14px;padding:12px 14px;color:#78350F}.dm-login b{color:#92400E}.dm-login .dm-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}' +
    '.dm-login .dm-pick{border:1px solid #FCD34D;background:#fff;color:#78350F;border-radius:999px;padding:6px 10px;font:600 12px Inter,system-ui,sans-serif;cursor:pointer}.dm-login .dm-pick:hover{background:#FEF3C7}' +
    '[data-theme="dark"] .dm-login{background:#2A1F0B;color:#FDE68A;border-color:#B45309}[data-theme="dark"] .dm-login .dm-pick{background:#1F2937;color:#FDE68A;border-color:#92400E}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  document.title = document.title.replace(/( · DEMO)?$/, ' · DEMO');

  function clearLocal(all) {
    try { Object.keys(localStorage).forEach(function (k) { if (/^sp_/.test(k) && (all || (k !== 'sp_theme' && k !== 'sp_cfg'))) localStorage.removeItem(k); }); } catch (e) { /* diblokir */ }
    try { sessionStorage.removeItem('spdemo_as'); } catch (e) { /* diblokir */ }
  }
  function loginAs(u) {
    var lu = document.getElementById('lu'), lp = document.getElementById('lp'), f = document.getElementById('loginForm');
    if (lu && lp && f && document.getElementById('shell') && document.getElementById('shell').hidden) {
      lu.value = u; lp.value = PASS; closePanel();
      if (f.requestSubmit) f.requestSubmit(); else document.getElementById('loginBtn').click();
      return;
    }
    clearLocal(false);
    try { sessionStorage.setItem('spdemo_as', u); } catch (e) { /* diblokir */ }
    location.reload();
  }
  function closePanel() { var b = document.getElementById('dmBack'); if (b) b.remove(); }
  function openPanel() {
    closePanel();
    var b = document.createElement('div'); b.id = 'dmBack';
    b.innerHTML = '<div id="dmPanel" role="dialog" aria-modal="true" aria-label="Akun dan data demo"><div class="dm-hd"><div><span class="dm-tag">MODE DEMO</span><div class="mt4"><b>Akun & data demo</b></div><div style="font-size:12.5px;opacity:.75">Versi percobaan SMAPATISPA LEARNING. Tidak terhubung ke data sekolah yang asli.</div></div><button class="dm-x" aria-label="Tutup">×</button></div>' +
      '<div class="dm-bd"><div style="font-size:13px">Semua akun memakai kata sandi <code style="font:600 12px monospace;background:#F1F5F9;padding:2px 6px;border-radius:6px">' + PASS + '</code></div>' +
      AKUN.map(function (a) { return '<div class="dm-acc"><div class="dm-t"><div class="dm-r">' + esc(a.r) + ' · <code>' + esc(a.u) + '</code></div><div class="dm-d">' + esc(a.d) + '</div></div><button class="dm-btn" data-u="' + esc(a.u) + '">Masuk</button></div>'; }).join('') +
      '<ul class="dm-note" style="padding-left:18px"><li>Data tersimpan hanya di browser ini. Perangkat lain melihat data awal.</li><li>WhatsApp & email tidak benar-benar dikirim. Login Google tidak tersedia.</li><li>Jangan memasukkan data asli.</li>' +
      (storageOk ? '' : '<li style="color:#B91C1C"><b>Penyimpanan browser diblokir</b> — perubahan hilang saat halaman ditutup.</li>') + '</ul>' +
      '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><button class="dm-btn dm-o" id="dmReset">Reset data demo</button><div style="flex:1"></div><button class="dm-btn" style="background:#475569" id="dmClose">Tutup</button></div></div></div>';
    document.body.appendChild(b);
    b.addEventListener('click', function (e) { if (e.target === b) closePanel(); });
    b.querySelector('.dm-x').onclick = closePanel; b.querySelector('#dmClose').onclick = closePanel;
    b.querySelectorAll('[data-u]').forEach(function (x) { x.onclick = function () { loginAs(x.getAttribute('data-u')); }; });
    b.querySelector('#dmReset').onclick = function () {
      if (!confirm('Kembalikan semua data demo ke awal? Semua perubahan Anda di demo ini dihapus.')) return;
      this.disabled = true; this.textContent = 'Mereset…';
      if (worker) worker.postMessage({ type: 'reset' }); else { clearLocal(true); location.reload(); }
    };
  }
  function chip() {
    if (document.getElementById('dmChip')) return;
    var c = document.createElement('button'); c.id = 'dmChip'; c.type = 'button'; c.title = 'Akun & data demo';
    c.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/></svg>DEMO';
    c.onclick = openPanel; document.body.appendChild(c);
  }
  function loginHelp() {
    var f = document.getElementById('loginForm');
    if (!f || document.getElementById('dmLogin')) return;
    var d = document.createElement('div'); d.id = 'dmLogin'; d.className = 'dm-login';
    d.innerHTML = '<div><b>Mode demo.</b> Pilih akun untuk langsung masuk (kata sandi semua akun: <code>' + PASS + '</code>).</div><div class="dm-row">' +
      AKUN.map(function (a) { return '<button type="button" class="dm-pick" data-u="' + esc(a.u) + '">' + esc(a.r) + ' · ' + esc(a.u) + '</button>'; }).join('') + '</div>';
    f.parentNode.insertBefore(d, f.nextSibling);
    d.querySelectorAll('[data-u]').forEach(function (x) { x.onclick = function () { loginAs(x.getAttribute('data-u')); }; });
    var as = null; try { as = sessionStorage.getItem('spdemo_as'); sessionStorage.removeItem('spdemo_as'); } catch (e) { as = null; }
    if (as) setTimeout(function () { loginAs(as); }, 50);
    var lp = document.getElementById('lp'); if (lp && !lp.value) lp.placeholder = 'Sandi demo: ' + PASS;
  }
  function tick() { chip(); loginHelp(); fixLinks(document); }
  var mo = new MutationObserver(function () { tick(); });
  document.addEventListener('DOMContentLoaded', function () { tick(); mo.observe(document.body, { childList: true, subtree: true }); });
  window.SP_DEMO = { open: openPanel, ready: ready, stats: function () { return new Promise(function (res) { var id = ++seq; var h = function (ev) { if (ev.data && ev.data.type === 'stats') { worker.removeEventListener('message', h); res(ev.data); } }; worker.addEventListener('message', h); worker.postMessage({ type: 'stats', id: id }); }); } };
})();
