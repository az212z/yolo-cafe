/* ===== Yolo Cafe - interactions ===== */
(function () {
  "use strict";
  var WA_NUMBER = "966548345445";

  /* ---------- Mobile menu (full-screen overlay) ---------- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobile-menu");
  var menuClose = document.getElementById("menu-close");

  function openMenu() {
    if (!menu) return;
    menu.hidden = false;
    requestAnimationFrame(function () { menu.classList.add("open"); });
    if (burger) burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("open");
    if (burger) burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    setTimeout(function () { menu.hidden = true; }, 280);
  }
  if (burger) burger.addEventListener("click", openMenu);
  if (menuClose) menuClose.addEventListener("click", closeMenu);
  if (menu) {
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu && !menu.hidden) closeMenu();
  });

  /* ---------- Scroll reveal (with safety fallback) ---------- */
  var revealEls = document.querySelectorAll(
    ".section-head, .menu-card, .why-item, .gallery-item, .order-form, .location-grid > *, .final-cta > .container > *"
  );
  revealEls.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    // Safety: ensure everything shows even if observer misbehaves
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt) {
    if (!lightbox) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
    requestAnimationFrame(function () { lightbox.classList.add("open"); });
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(function () { lightbox.hidden = true; lightboxImg.src = ""; }, 260);
  }
  document.querySelectorAll(".gallery-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = btn.querySelector("img");
      openLightbox(btn.getAttribute("data-full"), img ? img.alt : "");
    });
  });
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  /* ---------- Toast ---------- */
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    if (msg) document.getElementById("toast-msg").textContent = msg;
    toast.hidden = false;
    requestAnimationFrame(function () { toast.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () { toast.hidden = true; }, 360);
    }, 4000);
  }

  /* ---------- Order form ---------- */
  var form = document.getElementById("order-form");
  if (form) {
    var submitBtn = document.getElementById("submit-btn");

    function setError(id, msg) {
      var field = document.getElementById(id).closest(".field");
      var err = document.getElementById("err-" + id);
      if (msg) {
        field.classList.add("invalid");
        if (err) err.textContent = msg;
      } else {
        field.classList.remove("invalid");
        if (err) err.textContent = "";
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var item = form.item.value;
      var notes = form.notes.value.trim();
      var ok = true;

      if (!name) { setError("name", "اكتب اسمك من فضلك"); ok = false; } else setError("name", "");
      if (!/^0?5\d{8}$/.test(phone.replace(/\s/g, ""))) {
        setError("phone", "أدخل رقم جوال سعودي صحيح"); ok = false;
      } else setError("phone", "");
      if (!item) { setError("item", "اختر طلبك"); ok = false; } else setError("item", "");

      if (!ok) {
        var firstInvalid = form.querySelector(".field.invalid input, .field.invalid select");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Loading state
      submitBtn.disabled = true;
      submitBtn.querySelector(".btn-label").textContent = "جاري التجهيز...";
      submitBtn.querySelector(".btn-spin").hidden = false;

      // Save demo order locally
      try {
        var orders = JSON.parse(localStorage.getItem("yolo_orders") || "[]");
        orders.push({ name: name, phone: phone, item: item, notes: notes, at: new Date().toISOString() });
        localStorage.setItem("yolo_orders", JSON.stringify(orders));
      } catch (err) {}

      // Build WhatsApp message
      var msg = "مرحباً يولو كافيه 👋\n";
      msg += "اسم: " + name + "\n";
      msg += "جوال: " + phone + "\n";
      msg += "الطلب: " + item + "\n";
      if (notes) msg += "ملاحظات: " + notes + "\n";
      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);

      setTimeout(function () {
        showToast("تم تجهيز طلبك، يفتح واتساب الحين");
        window.open(url, "_blank");
        submitBtn.disabled = false;
        submitBtn.querySelector(".btn-label").textContent = "أرسل عبر واتساب";
        submitBtn.querySelector(".btn-spin").hidden = true;
        form.reset();
      }, 650);
    });
  }
})();
