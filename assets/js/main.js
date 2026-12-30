/* Main page: live preview (signboard + phone), FAQ, enquiry form */
(function () {
  "use strict";

  /* ---------- Live preview ---------- */
  var TYPES = {
    mithai: {
      label: "Mithai shop",
      img: "assets/img/mithai-hero.jpg",
      alt: "Mithai ki dukaan — kaju katli, laddu aur gulab jamun",
      tag: "Shuddh mithai · Roz taazi",
      offer: "Aaj ki khaas: Kaju Katli",
      rows: [["Kaju Katli", "₹880/kg"], ["Motichur Laddu", "₹420/kg"]],
      cta: "WhatsApp par order karein",
      demoPath: "demo/mithai/",
      theme: "theme-mithai"
    },
    coaching: {
      label: "Coaching centre",
      img: "assets/img/coaching.jpg",
      alt: "Coaching centre ki class — bacche padhai kar rahe hain",
      tag: "Class 6–12 · Maths aur Science",
      offer: "Class 10 Maths — shaam 5 baje batch",
      rows: [["Class 9–10", "₹1,200/mahina"], ["Class 11–12 (PCM)", "₹2,000/mahina"]],
      cta: "Free demo class poochhein",
      demoPath: "demo/coaching/",
      theme: "theme-coaching"
    },
    salon: {
      label: "Salon",
      img: "assets/img/salon-interior.jpg",
      alt: "Salon ke andar — styling chair aur aaina",
      tag: "Hair · Facial · Bridal makeup",
      offer: "Haircut ₹199 se shuru",
      rows: [["Hair Spa", "₹599 se"], ["Facial", "₹799 se"]],
      cta: "Appointment lein",
      demoPath: "demo/salon/",
      theme: "theme-salon"
    }
  };

  var state = { name: "", type: "mithai" };
  var input = document.getElementById("shopName");
  var signName = document.getElementById("signName");
  var signSub = document.getElementById("signSub");
  var signboard = document.getElementById("signboard");
  var phone = document.getElementById("phonePreview");
  var pName = document.getElementById("pName");
  var pImg = document.getElementById("pImg");
  var pTag = document.getElementById("pTag");
  var pOffer = document.getElementById("pOffer");
  var pRows = document.getElementById("pRows");
  var pCta = document.getElementById("pCta");
  var heroWa = document.getElementById("heroWa");
  var sampleBtn = document.getElementById("heroSample");

  function currentName() {
    return state.name.trim() || "Aapki Dukaan";
  }

  function fitText(el, text, base, steps) {
    el.textContent = text;
    var size = base;
    if (text.length > 30) size = steps[2];
    else if (text.length > 19) size = steps[1];
    else if (text.length > 13) size = steps[0];
    el.style.fontSize = size + "px";
  }

  function render(swing) {
    var t = TYPES[state.type];
    var name = currentName();

    fitText(signName, name, 30, [26, 22, 18]);
    signSub.textContent = t.label + " · Sikandra, Agra";
    if (swing && signboard) {
      signboard.classList.remove("swing");
      void signboard.offsetWidth; /* animation phir se chalane ke liye */
      signboard.classList.add("swing");
    }

    phone.className = "phone " + t.theme;
    fitText(pName, name, 21, [19, 16, 14]);
    pImg.src = t.img;
    pImg.alt = t.alt;
    pTag.textContent = t.tag;
    pOffer.textContent = t.offer;
    pRows.innerHTML = t.rows.map(function (r) {
      return '<div class="phone-row"><span>' + r[0] + "</span><b>" + r[1] + "</b></div>";
    }).join("");
    if (pCta) pCta.textContent = t.cta;

    heroWa.setAttribute("href", window.waUrl(
      "Namaste Adarsh, mujhe " + name + " ke liye free demo chahiye. (" + t.label + ")"
    ));
    sampleBtn.setAttribute("href", t.demoPath);
  }

  input.addEventListener("input", function () {
    state.name = input.value;
    render(false);
  });

  document.querySelectorAll(".type-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (state.type === btn.dataset.type) return;
      state.type = btn.dataset.type;
      document.querySelectorAll(".type-btn").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      render(true);
    });
  });

  render(false);

  /* ---------- FAQ ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    btn.addEventListener("click", function () {
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* ---------- Enquiry form -> WhatsApp ---------- */
  var form = document.getElementById("enquiryForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var lines = [
      "Namaste Adarsh, mujhe website banwani hai.",
      "Naam: " + document.getElementById("fName").value.trim(),
      "Business ka naam: " + document.getElementById("fBiz").value.trim(),
      "Business type: " + document.getElementById("fType").value,
      "Kya chahiye: " + document.getElementById("fNeed").value.trim()
    ];
    window.open(window.waUrl(lines.join("\n")), "_blank");
  });
})();
