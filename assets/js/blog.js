/* Blog page: search and category filter */
(function () {
  "use strict";
  var U = window.Util, posts = (window.SITE_DATA || {}).posts;
  var search = document.getElementById("search"), status = document.getElementById("result-count");
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-category]"));
  var category = U.param("category") || "All";
  if (!buttons.some(function (b) { return b.dataset.category === category; })) category = "All";
  search.value = U.param("q") || "";

  function show() {
    var words = search.value.toLocaleLowerCase().split(/\s+/).filter(Boolean);
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.category === category)); });
    U.fill("post-list", posts, function (all) {
      var found = U.newestFirst(all).filter(function (p) {
        var text = [p.title, p.summary, p.author, p.category, U.bodyText(p)].join(" ").toLocaleLowerCase();
        return (category === "All" || p.category === category) && words.every(function (w) { return text.indexOf(w) > -1; });
      });
      status.textContent = found.length + (found.length === 1 ? " post" : " posts");
      return found.length ? found.map(function (p) { return U.postCard(p, "h2"); }).join("")
        : '<p class="empty">No posts match. Try a different word or choose All.</p>';
    });
  }
  function remember() {   /* keeps the filter in the address, so it can be shared */
    var q = new URLSearchParams();
    if (category !== "All") q.set("category", category);
    if (search.value) q.set("q", search.value);
    try { history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "")); } catch (e) { /* not essential */ }
  }
  search.addEventListener("input", function () { show(); remember(); });
  search.form.addEventListener("submit", function (e) { e.preventDefault(); });
  buttons.forEach(function (b) { b.addEventListener("click", function () { category = b.dataset.category; show(); remember(); }); });
  show();
})();
