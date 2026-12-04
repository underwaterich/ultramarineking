// Builds the Music, Art and Live & Video sections from content.js.
// You shouldn't need to edit this file.
(function () {
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // ---------- music + player ----------
  var names = { everywhere: "All platforms", spotify: "Spotify", apple: "Apple Music", bandcamp: "Bandcamp", youtube: "YouTube" };
  var music = document.getElementById("albums");
  var audio = new Audio(); audio.preload = "none";
  var current = null; // {rows, i}
  function fmt(s) { if (!isFinite(s)) return "0:00"; s = Math.floor(s); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }

  (window.ALBUMS || []).forEach(function (a) {
    var card = el("article", "album-card");
    var links = Object.keys(names).filter(function (k) { return a.links && a.links[k]; })
      .map(function (k) { return '<a class="btn ' + (k === "everywhere" ? "" : "btn-outline") + '" href="' + esc(a.links[k]) + '" target="_blank" rel="noopener">' + names[k] + "</a>"; }).join("");
    card.innerHTML =
      '<img class="album-cover" src="' + esc(a.cover) + '" alt="' + esc(a.title) + ' cover" loading="lazy">' +
      '<div class="album-info">' +
        '<p class="eyebrow">' + esc(a.label || ("Out now · " + [a.type, a.year].filter(Boolean).join(" · "))) + "</p>" +
        '<h3 class="gold-script">' + esc(a.title) + "</h3>" +
        (a.blurb ? "<p>" + esc(a.blurb) + "</p>" : "") +
        '<ol class="player"></ol>' +
        '<div class="now" hidden><span class="now-title"></span><div class="bar"><div class="fill"></div></div><span class="now-time">0:00</span></div>' +
        (links ? '<div class="links links-left">' + links + "</div>" : "") +
      "</div>";
    var list = card.querySelector(".player"), now = card.querySelector(".now");
    var rows = [];
    (a.tracks || []).forEach(function (t, i) {
      var tr = typeof t === "string" ? { title: t, file: "" } : t;
      var li = el("li", "track" + (tr.file ? "" : " no-file"));
      li.innerHTML = (tr.file ? '<button class="pbtn" aria-label="Play ' + esc(tr.title) + '"><span class="icon">▶</span></button>' : '<span class="pbtn pbtn-off"></span>') +
        '<span class="tnum">' + (i + 1) + '</span><span class="ttitle">' + esc(tr.title) + "</span>";
      list.appendChild(li);
      rows.push({ li: li, t: tr });
      if (tr.file) li.querySelector(".pbtn").addEventListener("click", function () { play(rows, i, now); });
    });
    var bar = now.querySelector(".bar");
    bar.addEventListener("click", function (e) {
      if (!audio.duration) return;
      var r = bar.getBoundingClientRect();
      audio.currentTime = (e.clientX - r.left) / r.width * audio.duration;
    });
    music.appendChild(card);
  });

  function setIcons() {
    document.querySelectorAll(".track").forEach(function (li) { li.classList.remove("playing"); var ic = li.querySelector(".icon"); if (ic) ic.textContent = "▶"; });
    if (current) {
      var li = current.rows[current.i].li;
      li.classList.add("playing");
      li.querySelector(".icon").textContent = audio.paused ? "▶" : "❚❚";
    }
  }
  function play(rows, i, now) {
    if (current && current.rows === rows && current.i === i) {
      if (audio.paused) audio.play(); else audio.pause();
      return;
    }
    document.querySelectorAll(".now").forEach(function (n) { n.hidden = true; });
    current = { rows: rows, i: i, now: now };
    audio.src = rows[i].t.file;
    now.hidden = false;
    now.querySelector(".now-title").textContent = rows[i].t.title;
    audio.play();
  }
  audio.addEventListener("play", setIcons);
  audio.addEventListener("pause", setIcons);
  audio.addEventListener("timeupdate", function () {
    if (!current) return;
    current.now.querySelector(".fill").style.width = (audio.duration ? audio.currentTime / audio.duration * 100 : 0) + "%";
    current.now.querySelector(".now-time").textContent = fmt(audio.currentTime) + " / " + fmt(audio.duration);
  });
  audio.addEventListener("ended", function () {
    if (!current) return;
    for (var j = current.i + 1; j < current.rows.length; j++) {
      if (current.rows[j].t.file) { play(current.rows, j, current.now); return; }
    }
    current = null; setIcons();
  });
  // pause the music if a video starts
  document.addEventListener("play", function (e) { if (e.target.tagName === "VIDEO") audio.pause(); }, true);

  // ---------- art ----------
  var grid = document.getElementById("art-grid");
  var email = window.EMAIL || "";
  (window.ARTWORKS || []).forEach(function (w) {
    var status = (w.status || "").toLowerCase();
    var badge = status === "available" ? '<span class="badge badge-avail">Available' + (w.price ? " · " + esc(w.price) : "") + "</span>"
      : status === "sold" ? '<span class="badge badge-sold">Sold</span>'
      : '<span class="badge">Not for sale</span>';
    var details = [w.medium, w.size, w.year].filter(Boolean).map(esc).join(" · ");
    var enquire = status === "available" && email
      ? '<a class="enquire" href="#contact" data-topic="Artwork enquiry">Enquire</a>' : "";
    var card = el("figure", "art-card");
    card.innerHTML =
      '<button class="art-img" aria-label="View ' + esc(w.title) + ' larger"><img src="' + esc(w.image) + '" alt="' + esc(w.title) + '" loading="lazy"></button>' +
      "<figcaption><b>" + esc(w.title) + "</b><span>" + details + "</span>" + badge + enquire + "</figcaption>";
    card.querySelector(".art-img").addEventListener("click", function () { openLightbox(w.image, w.title + (details ? " — " + details : "")); });
    grid.appendChild(card);
  });

  // ---------- lightbox ----------
  var box = el("div", "lightbox");
  box.innerHTML = '<button class="lb-close" aria-label="Close">×</button><img alt=""><p></p>';
  document.body.appendChild(box);
  function openLightbox(src, caption) {
    box.querySelector("img").src = src;
    box.querySelector("p").textContent = caption;
    box.classList.add("open");
  }
  box.addEventListener("click", function (e) { if (e.target === box || e.target.classList.contains("lb-close")) box.classList.remove("open"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.classList.remove("open"); });

  // ---------- live & video ----------
  var media = document.getElementById("media-grid");
  (window.MEDIA || []).forEach(function (m) {
    var card = el("article", "media-card");
    var frame = el("div", "media-frame");
    if (m.video) {
      card.classList.add("is-video");
      frame.innerHTML = '<video controls playsinline preload="none"' + (m.poster ? ' poster="' + esc(m.poster) + '"' : "") + '><source src="' + esc(m.video) + '" type="video/mp4"></video>';
      frame.querySelector("video").addEventListener("play", function () {
        document.querySelectorAll("video").forEach(function (v) { if (v !== this) v.pause(); }, this);
      });
    } else if (m.youtube) {
      // show a thumbnail first; load the real player only when clicked (faster page)
      frame.innerHTML = '<button class="play" aria-label="Play ' + esc(m.title) + '"><img src="https://i.ytimg.com/vi/' + esc(m.youtube) + '/hqdefault.jpg" alt="" loading="lazy"><span class="play-icon">▶</span></button>';
      frame.querySelector(".play").addEventListener("click", function () {
        frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(m.youtube) + '?autoplay=1" title="' + esc(m.title) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      });
    } else {
      frame.innerHTML = '<img src="' + esc(m.photo) + '" alt="' + esc(m.title) + '" loading="lazy">';
    }
    card.appendChild(frame);
    card.appendChild(el("div", "media-info",
      "<h3>" + esc(m.title) + "</h3>" + (m.date ? '<p class="eyebrow">' + esc(m.date) + "</p>" : "") + (m.note ? "<p>" + esc(m.note) + "</p>" : "")));
    media.appendChild(card);
  });

  // ---------- pre-order packages ----------
  var pk = document.getElementById("packages");
  (window.PREORDER || []).forEach(function (p) {
    var card = el("article", "package" + (p.featured ? " featured" : "") + (p.mega ? " mega" : ""));
    var items = (p.includes || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
    var href = p.link || "#order";
    var btn = '<a class="btn" href="' + esc(href) + '"' + (p.link ? ' target="_blank" rel="noopener"' : ' data-package="' + esc(p.name + " (" + p.price + ")") + '"') + '>Pre-order</a>';
    card.innerHTML = (p.featured ? '<span class="ribbon">Most popular</span>' : "") +
      '<h3>' + esc(p.name) + '</h3><p class="price">' + esc(p.price) + "</p>" +
      '<ul class="star-list">' + items + "</ul>" + btn;
    pk.appendChild(card);
  });

  document.querySelectorAll("[data-payid]").forEach(function (s) { s.textContent = window.PAYID || email; });

  // ---------- order + message forms ----------
  var sel = document.getElementById("order-package");
  (window.PREORDER || []).forEach(function (p) {
    var o = document.createElement("option"); o.textContent = p.name + " (" + p.price + ")"; sel.appendChild(o);
  });
  document.querySelectorAll("[data-package]").forEach(function (b) {
    b.addEventListener("click", function () { sel.value = b.getAttribute("data-package"); });
  });
  var topic = document.getElementById("message-topic");
  document.querySelectorAll("[data-topic]").forEach(function (b) {
    b.addEventListener("click", function () { topic.value = b.getAttribute("data-topic"); });
  });
  var base = location.href.split("#")[0].split("?")[0].replace(/index\.html$/, "");
  document.getElementById("order-next").value = base + "thanks.html?order";
  document.getElementById("message-next").value = base + "thanks.html";
  document.getElementById("order-autoresponse").value =
    "Thank you so much for pre-ordering STAND STRONG. You are wonderful! You are magnificent! YOU make art come alive!\n\n" +
    "To finish your pre-order, please pay by PayID to " + (window.PAYID || email) + " using your name as the reference.\n\n" +
    "Vinyl records are hand-numbered in the order they're sold, and I'll confirm your number by email. " +
    "If I don't reach my pre-order target by August 2027, everyone will be refunded in full.\n\n" +
    "With love,\nUltramarine King";

  // ---------- email ----------
  document.querySelectorAll("[data-email-plain]").forEach(function (a) {
    a.href = "mailto:" + email + "?subject=" + encodeURIComponent("Stand Strong pre-order");
    if (a.hasAttribute("data-email-show")) a.textContent = email;
  });
  var cb = document.getElementById("commission-btn");
  if (cb) cb.href = "mailto:" + email + "?subject=" + encodeURIComponent("Commission enquiry");
  document.querySelectorAll("[data-email]").forEach(function (a) {
    a.href = "mailto:" + email;
    a.textContent = email;
  });
})();
