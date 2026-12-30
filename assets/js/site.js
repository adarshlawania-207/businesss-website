/* ============================================================
   APNA NUMBER YAHAN DAALEIN (sabse important setting)
   Neeche wali line mein apna WhatsApp number likhein.
   Example: var WHATSAPP_NUMBER = "919876543210";
   (91 = India ka code, uske baad 10 digit ka mobile number, beech mein space nahi)
   ============================================================ */
var WHATSAPP_NUMBER = "91XXXXXXXXXX"; /* <-- YAHAN APNA NUMBER DAALEIN */

(function () {
  "use strict";

  function waUrl(message) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }
  window.waUrl = waUrl;

  var numberValid = /^91\d{10}$/.test(WHATSAPP_NUMBER);

  /* Jahan number dikhana hai, wahan ye apne-aap bhar jayega */
  document.querySelectorAll("[data-phone-display]").forEach(function (el) {
    el.textContent = numberValid
      ? "+91 " + WHATSAPP_NUMBER.slice(2, 7) + " " + WHATSAPP_NUMBER.slice(7)
      : "+91 XXXXX XXXXX";
  });

  /* Call buttons ko sahi number par lagao */
  document.querySelectorAll("[data-call]").forEach(function (el) {
    if (numberValid) el.setAttribute("href", "tel:+" + WHATSAPP_NUMBER);
  });

  /* WhatsApp buttons: data-wa-msg mein ready message likha hota hai */
  document.querySelectorAll("[data-wa-msg]").forEach(function (el) {
    el.setAttribute("href", waUrl(el.getAttribute("data-wa-msg")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* QR counter standee — QR website ke address se apne-aap banta hai,
     taaki jahan bhi website live ho, scan karke sample khule. */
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
      } catch (e) { /* neeche link fallback hai */ }
    }
    var link = el.parentNode.querySelector("[data-qr-link]");
    if (link) link.setAttribute("href", path === "/demo/mithai" ? "demo/mithai/" : path.replace(/^\//, ""));
  });
})();
