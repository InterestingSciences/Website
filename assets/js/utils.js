/* Shared helpers for the pages that show content from the data folder. */
window.Util = (function () {
  "use strict";
  var SAMPLE = '<span class="sample">Sample</span>';

  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* Allows web links and files inside the site; anything else is ignored. */
  function safeUrl(url) {
    url = String(url || "").trim();
    return /^https?:\/\//i.test(url) || (url && !/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url)) ? esc(url) : "";
  }
  function isDate(value) { return /^\d{4}-\d{2}-\d{2}$/.test(value); }
  function formatDate(value) {
    var d = new Date(value + "T00:00:00Z");
    if (!isDate(value) || isNaN(d)) return esc(value);   /* shows placeholders as written */
    return '<time datetime="' + value + '">' +
      d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) + "</time>";
  }
  /* Newest first. Entries without a real date stay in file order, after dated ones. */
  function newestFirst(list) {
    return list.slice().sort(function (a, b) {
      var x = isDate(a.date) ? a.date : "", y = isDate(b.date) ? b.date : "";
      return y.localeCompare(x);
    });
  }
  function today() { return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }); }
  function isUpcoming(event) {
    if (event.when === "past") return false;   /* `past` always wins, so you can move an event as soon as it ends */
    return isDate(event.date) ? event.date >= today() : event.when === "upcoming";
  }
  function soonestFirst(a, b) { return (isDate(a.date) ? a.date : "9999").localeCompare(isDate(b.date) ? b.date : "9999"); }

  /* Puts content into the element with this id, or explains what went wrong. */
  function fill(id, list, render) {
    var box = document.getElementById(id);
    var error = '<p class="empty">This content could not be loaded. Check the matching file in the data folder for a missing comma or backtick.</p>';
    if (!list) { box.innerHTML = error; return; }
    try { box.innerHTML = render(list); } catch (e) { box.innerHTML = error; console.error(e); }
  }
  function param(name) { return new URLSearchParams(window.location.search).get(name); }

  function bodyText(post) {
    return (post.body || []).map(function (b) { return typeof b === "string" ? b : Array.isArray(b) ? b.join(" ") : (b.caption || ""); }).join(" ");
  }
  function readingTime(post) {
    if (post.readingTime) return post.readingTime;
    return Math.max(1, Math.ceil(bodyText(post).split(/\s+/).filter(Boolean).length / 200)) + " min read";
  }
  function postCard(p, heading) {
    var h = heading || "h3", cover = p.cover && safeUrl(p.cover.src);
    return '<article class="card">' +
      (cover ? '<img class="cover" src="' + cover + '" alt="' + esc(p.cover.alt) + '" width="640" height="427" loading="lazy" decoding="async">' : "") +
      '<p class="card-top"><span class="category">' + esc(p.category) + "</span>" + (p.sample ? SAMPLE : "") + "</p>" +
      "<" + h + ' class="card-title"><a href="post.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.title) + "</a></" + h + ">" +
      "<p>" + esc(p.summary) + "</p>" +
      (cover && p.cover.credit ? '<p class="muted">Image: ' + esc(p.cover.credit) + "</p>" : "") +
      '<dl class="meta"><div><dt class="visually-hidden">Author</dt><dd>' + esc(p.author) + "</dd></div>" +
      '<div><dt class="visually-hidden">Published</dt><dd>' + formatDate(p.date) + "</dd></div>" +
      '<div><dt class="visually-hidden">Reading time</dt><dd>' + esc(readingTime(p)) + "</dd></div></dl></article>";
  }
  function eventCard(e) {
    var photos = (e.photos || []).filter(function (p) { return safeUrl(p.src); }).map(function (p) {
      return '<figure><a href="' + safeUrl(p.src) + '"><img src="' + safeUrl(p.src) + '" alt="' + esc(p.alt) + '" width="320" height="240" loading="lazy" decoding="async"></a>' +
             (p.credit ? "<figcaption>" + esc(p.credit) + "</figcaption>" : "") + "</figure>";
    }).join("");
    var upcoming = isUpcoming(e);
    var live = upcoming ? safeUrl(e.liveUrl) : "";
    var recording = safeUrl(e.recordingUrl) || (!upcoming ? safeUrl(e.liveUrl) : "");
    var more = safeUrl(e.moreUrl);
    var flyerSrc = e.flyer && safeUrl(e.flyer.src);
    var flyer = flyerSrc ? '<figure class="flyer"><a href="' + flyerSrc + '"><img src="' + flyerSrc + '" alt="' + esc(e.flyer.alt) + '" width="480" height="480" loading="lazy" decoding="async"></a></figure>' : "";
    return '<article class="event" id="' + esc(e.id) + '">' +
      '<div class="event-date"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>' +
        "<p><strong>" + formatDate(e.date) + "</strong>" + (e.time ? "<span>" + esc(e.time) + "</span>" : "") + "</p></div>" +
      "<div><h3>" + esc(e.title) + "</h3><p>" + esc(e.description) + "</p>" +
        (e.place ? '<p class="muted">' + esc(e.place) + "</p>" : "") +
        flyer +
        (photos ? '<div class="photos">' + photos + "</div>" : "") +
        (live ? '<p class="actions"><a class="button" href="' + live + '">Watch live on YouTube<span class="visually-hidden">: ' + esc(e.title) + "</span></a></p>" : "") +
        (recording ? '<p class="actions"><a class="button" href="' + recording + '">Watch the recording<span class="visually-hidden">: ' + esc(e.title) + "</span></a></p>" : "") +
        (more ? '<p class="actions"><a class="button button-outline" href="' + more + '">Read more<span class="visually-hidden">: ' + esc(e.title) + "</span></a></p>" : "") +
      "</div></article>";
  }
  /* The two Weekly Digest buttons. allHref is where "All issues" leads. */
  function digestButtons(latest, allHref) {
    var pdf = safeUrl(latest.pdf);
    return '<p class="actions digest-actions">' +
      (pdf ? '<a class="button" href="' + pdf + '">Read this issue<span class="visually-hidden"> (PDF)</span></a>'
           : '<span>[PDF not added yet]</span>') +
      '<a class="button button-outline" href="' + allHref + '">All issues</a></p>';
  }

  return { SAMPLE: SAMPLE, esc: esc, safeUrl: safeUrl, isDate: isDate, formatDate: formatDate,
    newestFirst: newestFirst, isUpcoming: isUpcoming, soonestFirst: soonestFirst, fill: fill, param: param, bodyText: bodyText,
    readingTime: readingTime, postCard: postCard, eventCard: eventCard, digestButtons: digestButtons };
})();