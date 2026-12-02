/* MODE DEMO — tidak terhubung ke server mana pun.
   Alamat di bawah PALSU (bukan Web App sungguhan). Semua permintaan ke alamat ini dicegat js/demo.js
   dan dijawab oleh js/demo-backend.js di browser, sehingga tidak ada yang dikirim ke Google. */
window.SP_CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/DEMO-tanpa-server-data-di-browser/exec',
  DEMO: true
};
(window.__SP_F__ = window.__SP_F__ || {}).config = 1;
