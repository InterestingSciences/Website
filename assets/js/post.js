/* Single blog post: post.html?id=... */
(function () {
  "use strict";
  var U = window.Util, posts = (window.SITE_DATA || {}).posts, id = U.param("id");
  var post = posts && posts.filter(function (p) { return p.id === id; })[0];

  /* Posters shown exactly as they are (no cropping) at the very top of a post.
     To add one to another post: add a line  "post-id": { src, alt, w, h }  */
  var POSTERS = {
    "geminid-meteor-shower-2026": {
      src: "assets/images/blog/geminid-2026/poster.png",
      alt: "Poster: A Night of Stars, Science & Discovery. Geminid Meteor Shower, 14 December 2026, 8:00 PM onwards, PM SHRI Jawahar Navodaya Vidyalaya, Samiti, Dehgam, Gujarat.",
      w: 1448, h: 1086
    },
    "winter-solstice-moon-pleiades-2026": {
      src: "assets/images/blog/solstice-2026/poster.png",
      alt: "Poster: Winter Solstice, 21 December 2026. Shortest day, longest night, beginning of winter. Tropic of Cancer Science Park, Salal Village, Sabarkantha, Gujarat.",
      w: 1448, h: 1086
    }
  };
  function poster(p) {
    var src = U.safeUrl(p.src);
    return src ? '<figure class="poster"><a href="' + src + '"><img src="' + src + '" alt="' + U.esc(p.alt) + '" width="' + p.w + '" height="' + p.h + '" decoding="async"></a></figure>' : "";
  }

  function block(b) {
    if (typeof b === "string") return b.indexOf("## ") === 0 ? "<h2>" + U.esc(b.slice(3)) + "</h2>" : "<p>" + U.esc(b) + "</p>";
    if (Array.isArray(b)) return "<ul>" + b.map(function (i) { return "<li>" + U.esc(i) + "</li>"; }).join("") + "</ul>";
    if (b.gallery) return gallery(b.gallery);
    return figure(b);
  }
  /* A row of small portraits, each with its name and credit */
  function gallery(items) {
    return '<div class="gallery">' + items.map(function (img) {
      var src = U.safeUrl(img.src);
      return "<figure>" + (src ? '<img src="' + src + '" alt="' + U.esc(img.alt) + '" loading="lazy" decoding="async">'
                               : '<div class="placeholder">[Image]</div>') +
        "<figcaption>" + U.esc(img.caption) + (img.credit ? "<span>Credit: " + U.esc(img.credit) + "</span>" : "") + "</figcaption></figure>";
    }).join("") + "</div>";
  }
  function figure(img) {
    var src = U.safeUrl(img.src);
    return "<figure>" +
      (src ? '<a href="' + src + '"><img src="' + src + '" alt="' + U.esc(img.alt) + '" loading="lazy" decoding="async"></a>'
           : '<div class="placeholder">[Image] ' + U.esc(img.alt) + "</div>") +
      "<figcaption>" + U.esc(img.caption) + (img.credit ? "<span>Credit: " + U.esc(img.credit) + "</span>" : "") + "</figcaption></figure>";
  }
  function missing() {
    var meta = document.createElement("meta"); meta.name = "robots"; meta.content = "noindex"; document.head.appendChild(meta);
    return '<h1>Post not found</h1><p>This post may have been moved or removed.</p><p><a class="button" href="blog.html">See all posts</a></p>';
  }

  U.fill("post", posts, function () {
    if (!post) return missing();
    document.title = post.title + " | Interesting Sciences";
    document.querySelector('meta[name="description"]').content = post.summary;
    var refs = (post.references || []).map(function (r) {
      var url = U.safeUrl(r.url);
      return "<li>" + (url ? '<a href="' + url + '">' + U.esc(r.text) + "</a>" : U.esc(r.text)) + "</li>";
    }).join("");
    var url = encodeURIComponent(location.href), title = encodeURIComponent(post.title);
    return '<p class="card-top"><a class="category" href="blog.html?category=' + encodeURIComponent(post.category) + '">' + U.esc(post.category) + "</a>" +
        (post.sample ? U.SAMPLE : "") + "</p>" +
      "<h1>" + U.esc(post.title) + "</h1>" +
      '<p class="byline"><span>By ' + U.esc(post.author) + "</span><span>" + U.formatDate(post.date) + "</span><span>" + U.esc(U.readingTime(post)) + "</span></p>" +
      (POSTERS[post.id] ? poster(POSTERS[post.id]) : "") +
      (post.cover ? figure(post.cover) : "") +
      (post.body || []).map(block).join("") +
      (refs ? '<h2>References</h2><ol class="references">' + refs + "</ol>" : "") +
      '<section class="share" aria-labelledby="share-title"><h2 id="share-title">Share this post</h2><p class="actions">' +
        '<a class="button button-outline" href="https://wa.me/?text=' + title + "%20" + url + '">WhatsApp</a>' +
        '<a class="button button-outline" href="https://x.com/intent/post?text=' + title + "&amp;url=" + url + '">X</a>' +
        '<button type="button" class="button button-outline" id="copy-link">Copy link</button>' +
      '</p><p id="share-status" role="status"></p></section>';
  });

  var copy = document.getElementById("copy-link");
  if (copy) copy.addEventListener("click", function () {
    var status = document.getElementById("share-status");
    function failed() { status.textContent = "The link could not be copied. Copy it from your browser's address bar."; }
    if (!navigator.clipboard) return failed();
    navigator.clipboard.writeText(location.href).then(function () { status.textContent = "Link copied."; }, failed);
  });

  var related = post ? U.newestFirst(posts).filter(function (p) { return p.id !== post.id; })
    .sort(function (a, b) { return (b.category === post.category) - (a.category === post.category); }).slice(0, 3) : [];
  if (related.length) {
    document.getElementById("related-section").hidden = false;
    U.fill("related", related, function (list) { return list.map(function (p) { return U.postCard(p); }).join(""); });
  }
})();