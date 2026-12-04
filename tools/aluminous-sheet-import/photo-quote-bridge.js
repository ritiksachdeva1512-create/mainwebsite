/**
 * Injects "Quote from photo" FAB on Aluminous Quotation app pages (same origin).
 * Loaded via /photo-quote-bridge.js on quotation.aluminous.in
 */
(function () {
  const IMPORT_PATH = "/quote-from-photo";
  const FAB_ID = "alu-photo-quote-fab";
  const SHOW_ON = /^\/(dashboard|quotations|designer|crm)(\/|$)/;

  if (!SHOW_ON.test(window.location.pathname)) return;
  if (document.getElementById(FAB_ID)) return;

  const fab = document.createElement("a");
  fab.id = FAB_ID;
  fab.href = IMPORT_PATH;
  fab.setAttribute("aria-label", "Make quotation from photo");
  fab.textContent = "Quote from photo";
  fab.style.cssText = [
    "position:fixed",
    "bottom:1.25rem",
    "right:1.25rem",
    "z-index:99999",
    "background:#1158a4",
    "color:#fff",
    "font:600 14px/1 system-ui,sans-serif",
    "padding:0.65rem 1rem",
    "border-radius:999px",
    "box-shadow:0 4px 14px rgba(0,0,0,.2)",
    "text-decoration:none",
  ].join(";");
  document.body.appendChild(fab);
})();