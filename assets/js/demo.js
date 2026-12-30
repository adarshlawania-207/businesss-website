/* Sample websites: form WhatsApp par bhejna + mithai order list */
(function () {
  "use strict";

  /* Saare demo form: fields bharo -> WhatsApp par ready message khulega */
  document.querySelectorAll("[data-wa-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lines = [form.getAttribute("data-intro") || "Namaste!"];
      form.querySelectorAll("[data-label]").forEach(function (field) {
        var v = field.value.trim();
        if (v) lines.push(field.getAttribute("data-label") + ": " + v);
      });
      window.open(window.waUrl(lines.join("\n")), "_blank");
    });
  });

  /* Mithai shop: order list (250 gram ke hisaab se) */
  var orderListEl = document.getElementById("orderList");
  if (!orderListEl) return;

  var cart = new Map(); /* naam -> {price (250g ka), qty (250g wale dabbe)} */

  function money(n) { return "₹" + n.toLocaleString("en-IN"); }

  function render() {
    var total = 0;
    var html = "";
    cart.forEach(function (item, name) {
      var amt = item.price * item.qty;
      total += amt;
      html +=
        '<div class="order-item">' +
          '<span class="o-name">' + name + "</span>" +
          '<button type="button" class="qty-btn" data-dec="' + name + '" aria-label="' + name + ' kam karein">−</button>' +
          '<span class="o-qty">' + (item.qty * 250) + " gram</span>" +
          '<button type="button" class="qty-btn" data-inc="' + name + '" aria-label="' + name + ' badhayein">+</button>' +
          "<b>" + money(amt) + "</b>" +
          '<button type="button" class="remove-btn" data-remove="' + name + '">Hatao</button>' +
        "</div>";
    });

    if (cart.size === 0) {
      orderListEl.innerHTML = '<p class="order-empty">Abhi order list khaali hai. Upar se mithai chunein — har dabba 250 gram ka hai.</p>';
    } else {
      orderListEl.innerHTML = html +
        '<div class="order-total"><span>Kul lagbhag</span><span>' + money(total) + "</span></div>";
    }

    var btn = document.getElementById("orderWa");
    if (btn) {
      var lines = ["Namaste! Mujhe mithai order karna hai:"];
      cart.forEach(function (item, name) {
        lines.push("• " + name + " — " + item.qty * 250 + " gram (" + money(item.price * item.qty) + ")");
      });
      lines.push("Kul: " + money(total));
      btn.setAttribute("href", window.waUrl(lines.join("\n")));
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener");
    }

    /* Neeche sticky wala button: order ho to seedha WhatsApp, warna order list tak scroll */
    var bar = document.getElementById("orderWaBar");
    if (bar && btn) {
      if (cart.size > 0) {
        bar.setAttribute("href", btn.getAttribute("href"));
        bar.setAttribute("target", "_blank");
        bar.setAttribute("rel", "noopener");
      } else {
        bar.setAttribute("href", "#orderSection");
        bar.removeAttribute("target");
      }
    }

    document.querySelectorAll("[data-add]").forEach(function (b) {
      var inCart = cart.has(b.getAttribute("data-add"));
      b.classList.toggle("added", inCart);
      b.textContent = inCart ? "Jod diya ✓" : b.getAttribute("data-add-label");
    });
  }

  document.querySelectorAll("[data-add]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.getAttribute("data-add");
      var price = parseInt(btn.getAttribute("data-price"), 10);
      if (cart.has(name)) {
        cart.get(name).qty += 1;
      } else {
        cart.set(name, { price: price, qty: 1 });
      }
      render();
      document.getElementById("orderSection").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  orderListEl.addEventListener("click", function (e) {
    var inc = e.target.closest("[data-inc]");
    var dec = e.target.closest("[data-dec]");
    var rem = e.target.closest("[data-remove]");
    if (inc) cart.get(inc.getAttribute("data-inc")).qty += 1;
    if (dec) {
      var item = cart.get(dec.getAttribute("data-dec"));
      item.qty -= 1;
      if (item.qty <= 0) cart.delete(dec.getAttribute("data-dec"));
    }
    if (rem) cart.delete(rem.getAttribute("data-remove"));
    if (inc || dec || rem) render();
  });

  render();
})();
