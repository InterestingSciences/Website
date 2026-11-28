/* Shared header and footer. Every page includes this file, so edit them only here. */
(function () {
  "use strict";
  var S = window.SITE;
  var page = document.body.getAttribute("data-page");

  function link(item, cls) {
    /* "section" marks the menu item while reading a single post or digest issue */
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
      '<div><h2>Follow us</h2><ul><li><a href="' + S.youtube + '">YouTube</a></li><li><a href="' + S.x + '">X (@SciInteresting)</a></li></ul></div>' +
    "</div>" +
    '<div class="wrap footer-end"><p>© ' + new Date().getFullYear() + " " + S.name + "</p>" +
      link({ id: "privacy", label: "Privacy Policy", href: "privacy.html" }) + "</div>";
})();
