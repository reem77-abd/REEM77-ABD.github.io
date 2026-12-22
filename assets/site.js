// Turns the contact texts into links when config.js is filled. The pages also work without it.
(function () {
  var site = window.SITE || {};
  var email = String(site.email || "").trim();
  var phone = String(site.whatsapp || "").replace(/\D/g, "");

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.querySelectorAll("[data-email]").forEach(function (el) {
      var link = document.createElement("a");
      link.href = "mailto:" + email;
      link.textContent = email;
      el.replaceChildren(link);
    });
  }
  if (phone.length >= 8 && phone.length <= 15) {
    document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
      el.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent("Hello");
      el.hidden = false;
    });
  }
})();
