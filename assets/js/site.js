/* ============================================================
   SET YOUR WHATSAPP NUMBER HERE (most important setting)
   Example: var WHATSAPP_NUMBER = "919876543210";
   (91 = India code + your 10-digit mobile number, no spaces)
   ============================================================ */
var WHATSAPP_NUMBER = "91XXXXXXXXXX"; /* <-- PUT YOUR NUMBER HERE */

(function () {
  "use strict";

  function waUrl(message) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }
  window.waUrl = waUrl;

  var numberValid = /^91\d{10}$/.test(WHATSAPP_NUMBER);

  document.querySelectorAll("[data-phone-display]").forEach(function (el) {
    el.textContent = numberValid
      ? "+91 " + WHATSAPP_NUMBER.slice(2, 7) + " " + WHATSAPP_NUMBER.slice(7)
      : "+91 XXXXX XXXXX";
  });

  document.querySelectorAll("[data-call]").forEach(function (el) {
    if (numberValid) el.setAttribute("href", "tel:+" + WHATSAPP_NUMBER);
  });

  document.querySelectorAll("[data-wa-msg]").forEach(function (el) {
    el.setAttribute("href", waUrl(el.getAttribute("data-wa-msg")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* QR card — generated from the current site address, so scanning
     works wherever the site is live. Falls back to a plain link. */
  document.querySelectorAll("[data-qr]").forEach(function (el) {
    var path = el.getAttribute("data-qr");
    var url = window.location.origin + path;
    if (window.location.protocol === "file:") url = path;
    if (typeof qrcode === "function") {
      try {
        var qr = qrcode(0, "M");
        qr.addData(url);
        qr.make();
        el.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 6, scalable: true });
      } catch (e) { /* link fallback below */ }
    }
    var link = el.parentNode.querySelector("[data-qr-link]");
    if (link) link.setAttribute("href", path.replace(/^\//, "") + "/");
  });
})();
