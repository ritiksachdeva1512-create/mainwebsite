/** Optional: registers bridge script on navigations after first visit to import page. */
const BRIDGE = "/photo-quote-bridge.js";
const INJECT_PATHS = ["/dashboard", "/quotations", "/designer"];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open("alu-bridge-v1").then((c) => c.add(BRIDGE)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || event.request.mode !== "navigate") return;
  if (!INJECT_PATHS.some((p) => url.pathname === p || url.pathname.startsWith(p + "/"))) return;

  event.respondWith(
    fetch(event.request).then(async (res) => {
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("text/html")) return res;
      let html = await res.text();
      if (!html.includes(BRIDGE)) {
        const tag = `<script src="${BRIDGE}" defer></script>`;
        html = html.includes("</body>") ? html.replace("</body>", `${tag}</body>`) : html + tag;
      }
      return new Response(html, {
        status: res.status,
        statusText: res.statusText,
        headers: res.headers,
      });
    }),
  );
});