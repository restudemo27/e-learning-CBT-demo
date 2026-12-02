/* Mode demo: menyajikan berkas unggahan (gambar soal, logo, PDF) dari penyimpanan browser.
   Alamat Google Drive milik berkas demo dialihkan ke salinan lokal; tidak ada yang dikirim ke Google. */
const CACHE = 'spdemo-files';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
const ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" rx="16" fill="#ECF5EF"/><text x="160" y="96" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#0F6F31">Berkas contoh (mode demo)</text><text x="160" y="120" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#5B7065">tidak tersedia di demo</text></svg>';
function fromCache(id, dl) {
  return caches.open(CACHE).then((c) => c.match(new URL('__demo_file/' + encodeURIComponent(id), self.registration.scope).href)).then((r) => {
    if (!r) return new Response(ICON, { headers: { 'Content-Type': 'image/svg+xml' } });
    if (!dl) return r;
    const name = decodeURIComponent(r.headers.get('X-Name') || 'berkas');
    return r.blob().then((b) => new Response(b, { headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream', 'Content-Disposition': 'attachment; filename="' + name.replace(/"/g, '') + '"' } }));
  });
}
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (u.origin === self.location.origin && u.pathname.indexOf('/__demo_file/') >= 0) {
    const id = decodeURIComponent(u.pathname.split('/__demo_file/')[1] || '');
    e.respondWith(fromCache(id, u.searchParams.get('dl') === '1'));
    return;
  }
  if (u.hostname !== 'drive.google.com') return;
  const m = u.pathname.match(/^\/file\/d\/([^/]+)/), id = m ? m[1] : u.searchParams.get('id');
  if (!id || id.indexOf('fl') !== 0) return;
  e.respondWith(fromCache(id, u.pathname === '/uc'));
});
