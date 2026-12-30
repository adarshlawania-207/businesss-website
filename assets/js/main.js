/* Main page: live preview, navbar, scroll reveal, FAQ, enquiry form */
(function () {
  "use strict";

  /* ---------- Live preview ---------- */
  var TYPES = {
    restaurant: {
      label: "Restaurant",
      img: "assets/img/restaurant-hero.jpg",
      alt: "Modern Indian restaurant dishes — butter chicken, biryani and garlic naan",
      tag: "Modern Indian dining · Agra",
      offer: "Chef's special: Butter Chicken",
      rows: [["Butter Chicken", "₹340"], ["Veg Biryani", "₹240"]],
      cta: "Order on WhatsApp",
      demoPath: "demo/restaurant/",
      theme: "theme-restaurant"
    },
    coaching: {
      label: "Coaching Institute",
      img: "assets/img/coaching.jpg",
      alt: "Students studying in a coaching classroom",
      tag: "Classes 6–12 · Maths & Science",
      offer: "Class 10 batch — 5 PM batch open",
      rows: [["Classes 9–10", "₹1,200/mo"], ["Classes 11–12 (PCM)", "₹2,000/mo"]],
      cta: "Book a free demo class",
      demoPath: "demo/coaching/",
      theme: "theme-coaching"
    },
    salon: {
      label: "Salon",
      img: "assets/img/salon-interior.jpg",
      alt: "Inside a bright modern salon",
      tag: "Hair · Skin · Bridal makeup",
      offer: "Haircut starting at ₹199",
      rows: [["Hair Spa", "₹599 onwards"], ["Signature Facial", "₹799 onwards"]],
      cta: "Book appointment",
      demoPath: "demo/salon/",
      theme: "theme-salon"
    }
  };

  var state = { name: "", type: "restaurant" };
  var input = document.getElementById("shopName");
  var phone = document.getElementById("phonePreview");
  var pName = document.getElementById("pName");
  var pImg = document.getElementById("pImg");
  var pTag = document.getElementById("pTag");
  var pOffer = document.getElementById("pOffer");
  var pRows = document.getElementById("pRows");
  var pCta = document.getElementById("pCta");
  var heroWa = document.getElementById("heroWa");
  var sampleBtn = document.getElementById("heroSample");

  function currentName() { return state.name.trim() || "Your Business"; }

  function fitText(el, text, base, steps) {
    el.textContent = text;
    var size = base;
    if (text.length > 30) size = steps[2];
    else if (text.length > 19) size = steps[1];
    else if (text.length > 13) size = steps[0];
    el.style.fontSize = size + "px";
  }

  function render(pop) {
    var t = TYPES[state.type];
    var name = currentName();

    phone.className = "phone " + t.theme + (pop ? " pop" : "");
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
      "Hi Adarsh, I'd like a free website demo for " + name + " (" + t.label + ")."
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

  /* ---------- Navbar shadow on scroll ---------- */
  var topbar = document.querySelector(".topbar");
  function onScroll() { topbar.classList.toggle("scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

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
      "Hi Adarsh, I'd like a website for my business.",
      "Name: " + document.getElementById("fName").value.trim(),
      "Business name: " + document.getElementById("fBiz").value.trim(),
      "Business type: " + document.getElementById("fType").value,
      "What I need: " + document.getElementById("fNeed").value.trim()
    ];
    window.open(window.waUrl(lines.join("\n")), "_blank");
  });
})();
