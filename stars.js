// Scatters gold stars around the edges of each section that has a .stars layer.
// Positions are random but repeatable, so the page looks the same on every visit.
(function () {
  var files = [];
  for (var i = 1; i <= 12; i++) files.push("assets/stars/star-" + (i < 10 ? "0" + i : i) + ".png");

  var seed = 7;
  function rand() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }

  document.querySelectorAll(".stars").forEach(function (layer) {
    var count = parseInt(layer.dataset.count || "8", 10);
    var small = window.innerWidth < 700;
    if (small) count = Math.ceil(count / 3);
    for (var n = 0; n < count; n++) {
      var img = document.createElement("img");
      img.src = files[Math.floor(rand() * files.length)];
      img.alt = "";
      img.className = "star";
      // keep stars to the outer edges so they frame the content, not cover it
      var side = layer.dataset.side || "edges";
      var left;
      if (side === "left") left = rand() * 30;
      else if (side === "edges-hero") left = rand() < 0.5 ? rand() * 5 : 92 + rand() * 6;
      else left = rand() < 0.5 ? rand() * 16 : 84 + rand() * 13;
      if (small) left = rand() < 0.5 ? rand() * 3 : 92 + rand() * 4;
      var size = small ? 14 + rand() * 12 : 18 + rand() * 38;
      img.style.left = left + "%";
      img.style.top = (rand() * 92) + "%";
      img.style.width = size + "px";
      img.style.setProperty("--r", (rand() * 50 - 25) + "deg");
      img.style.animationDelay = (rand() * 5) + "s";
      layer.appendChild(img);
    }
  });
})();
