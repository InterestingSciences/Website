/* Shared header and footer. Every page includes this file, so edit them only here. */
(function () {
  "use strict";
  var S = window.SITE;
  var page = document.body.getAttribute("data-page");

  function link(item, cls) {
    /* "section" marks the menu item while reading a single post */
    var section = document.body.getAttribute("data-section");
    var current = item.id === page ? ' aria-current="page"' : item.id === section ? ' aria-current="true"' : "";
    return '<a href="' + item.href + '"' + (cls ? ' class="' + cls + '"' : "") + current + ">" + item.label + "</a>";
  }
  function brand() {
    return '<a class="brand" href="index.html"><img src="' + S.logo + '" alt="" width="48" height="48">' +
           "<span>" + S.name + "</span></a>";
  }

  var header = document.getElementById("site-header");
  header.innerHTML =
    '<div class="wrap header-bar">' + brand() +
    '<button class="menu-button" type="button" aria-expanded="false" aria-controls="site-nav">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="icon-open" d="M3 6h18M3 12h18M3 18h18"/><path class="icon-close" d="M5 5l14 14M19 5L5 19"/></svg>' +
      '<span class="visually-hidden">Menu</span></button>' +
    '<nav id="site-nav" class="site-nav" aria-label="Main"><ul>' +
      S.nav.map(function (i) { return "<li>" + link(i) + "</li>"; }).join("") +
      '<li class="nav-join">' + link(S.join, "button") + "</li>" +
    "</ul></nav></div>";

  var button = header.querySelector(".menu-button");
  var nav = header.querySelector(".site-nav");
  function setMenu(open) {
    button.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }
  button.addEventListener("click", function () {
    setMenu(button.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && button.getAttribute("aria-expanded") === "true") { setMenu(false); button.focus(); }
  });
  document.addEventListener("click", function (e) { if (!header.contains(e.target)) setMenu(false); });
  header.addEventListener("focusout", function (e) {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
  });
  window.matchMedia("(min-width: 1100px)").addEventListener("change", function () { setMenu(false); });

  document.getElementById("site-footer").innerHTML =
    '<div class="wrap footer-grid">' +
      "<div>" + brand() + '<p class="footer-tagline">' + S.tagline + "</p><p>" + S.statement + "</p></div>" +
      '<nav aria-label="Footer"><h2>Quick links</h2><ul class="footer-links">' +
        S.nav.concat(S.join).map(function (i) { return "<li>" + link(i) + "</li>"; }).join("") + "</ul></nav>" +
      '<div><h2>Follow us</h2><ul class="social-links">' +
        '<li><a href="' + S.youtube + '"><svg class="icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>YouTube</a></li>' +
        '<li><a href="' + S.x + '"><svg class="icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>X (@SciInteresting)</a></li>' +
        '<li><a href="' + S.linkedin + '" rel="noopener"><svg class="icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>LinkedIn</a></li></ul></div>' +
    "</div>" +
    '<div class="wrap footer-end"><p>© ' + new Date().getFullYear() + " " + S.name + "</p>" +
      link({ id: "privacy", label: "Privacy Policy", href: "privacy.html" }) + "</div>";
})();