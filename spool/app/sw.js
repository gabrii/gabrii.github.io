// The app from the network, and as it was kept (index.html) when nothing comes from there: on a stage, say.
addEventListener("install", () => skipWaiting());
// (loom8control: what was kept when the app was LOOM-8 Control, at another address of this site)
addEventListener("activate", e => e.waitUntil(Promise.all([caches.delete("loom8control"), clients.claim()])));
addEventListener("fetch", e => {
  if (e.request.method === "GET" && e.request.url.startsWith(registration.scope)) e.respondWith(answer(e.request));
});
async function answer(request) {
  const kept = await caches.open("spool8");
  const old = await kept.match(request, { ignoreSearch: true });
  if (old && /\/[0-9a-f]{16,}\.wasm$/.test(request.url)) return old; // (its name is another when what is in it is)
  try {
    const fresh = await fetch(request);
    if (fresh.ok) await kept.put(request, fresh.clone());
    return fresh;
  } catch (none) {
    if (old) return old;
    throw none;
  }
}
