// Annenin Yol Haritası — küçük etkileşimler (kütüphane gerektirmez)
(function () {
  "use strict";
  var kok = document.documentElement;

  // --- Açık / koyu tema ---
  var temaBtn = document.getElementById("tema-btn");
  if (temaBtn) {
    temaBtn.addEventListener("click", function () {
      var simdikiKoyu = kok.dataset.tema
        ? kok.dataset.tema === "koyu"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      var yeni = simdikiKoyu ? "acik" : "koyu";
      kok.dataset.tema = yeni;
      localStorage.setItem("tema", yeni);
    });
  }

  // --- Mobil menü ---
  var menuBtn = document.getElementById("menu-btn");
  var menu = document.getElementById("menu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var acik = menu.classList.toggle("acik");
      menuBtn.setAttribute("aria-expanded", acik ? "true" : "false");
    });
  }

  // --- YouTube: tıklanınca yüklenir (sayfa hızlı açılır, gizlilik dostu) ---
  document.querySelectorAll(".yt[data-yt]").forEach(function (kutu) {
    var btn = kutu.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var id = encodeURIComponent(kutu.dataset.yt);
      kutu.innerHTML =
        '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
        '?autoplay=1&rel=0" title="YouTube videosu" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    });
  });

  // --- Bağlantı kopyala ---
  document.querySelectorAll(".kopyala").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var metin = btn.textContent;
      navigator.clipboard.writeText(btn.dataset.url).then(function () {
        btn.textContent = "Kopyalandı ✓";
        setTimeout(function () { btn.textContent = metin; }, 1800);
      });
    });
  });

  // --- Fotoğraf galerisi (ışık kutusu) ---
  var kutu = document.getElementById("isik-kutusu");
  var ogeler = Array.prototype.slice.call(document.querySelectorAll(".galeri-oge"));
  if (kutu && ogeler.length && typeof kutu.showModal === "function") {
    var alan = kutu.querySelector(".ik-gorsel");
    var sira = 0;
    var goster = function (i) {
      sira = (i + ogeler.length) % ogeler.length;
      var resim = ogeler[sira].querySelector("picture, img").cloneNode(true);
      resim.querySelectorAll("source, img").forEach(function (el) {
        if (el.hasAttribute("sizes")) el.setAttribute("sizes", "92vw");
        el.removeAttribute("loading");
      });
      alan.replaceChildren(resim);
    };
    ogeler.forEach(function (oge, i) {
      oge.addEventListener("click", function () { goster(i); kutu.showModal(); });
    });
    kutu.querySelector(".ik-kapat").addEventListener("click", function () { kutu.close(); });
    kutu.querySelector(".ik-onceki").addEventListener("click", function () { goster(sira - 1); });
    kutu.querySelector(".ik-sonraki").addEventListener("click", function () { goster(sira + 1); });
    kutu.addEventListener("click", function (e) { if (e.target === kutu) kutu.close(); });
    kutu.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") goster(sira - 1);
      if (e.key === "ArrowRight") goster(sira + 1);
    });
    var basX = null;
    kutu.addEventListener("touchstart", function (e) { basX = e.touches[0].clientX; }, { passive: true });
    kutu.addEventListener("touchend", function (e) {
      if (basX === null) return;
      var fark = e.changedTouches[0].clientX - basX;
      if (Math.abs(fark) > 50) goster(sira + (fark < 0 ? 1 : -1));
      basX = null;
    });
  }

  // --- Arama ---
  var aramaGirdi = document.getElementById("arama-girdi");
  var aramaSonuc = document.getElementById("arama-sonuc");
  if (aramaGirdi && aramaSonuc) {
    var dizin = null;
    var kucult = function (s) { return (s || "").toLocaleLowerCase("tr-TR"); };
    var kacis = function (s) {
      return String(s || "").replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    };
    var ara = function () {
      var q = kucult(aramaGirdi.value.trim());
      if (!dizin) return;
      if (!q) { aramaSonuc.innerHTML = ""; return; }
      var kelimeler = q.split(/\s+/);
      var bulunan = dizin.filter(function (y) {
        var hepsi = kucult([y.baslik, y.ozet, y.kategori, y.konum, y.metin].join(" "));
        return kelimeler.every(function (k) { return hepsi.indexOf(k) !== -1; });
      });
      aramaSonuc.innerHTML = bulunan.length
        ? bulunan.map(function (y) {
            return '<li><a href="' + kacis(y.url) + '"><strong>' + kacis(y.baslik) + "</strong><small>" +
              kacis([y.kategori, y.konum].filter(Boolean).join(" · ")) + "</small><p>" + kacis(y.ozet) + "</p></a></li>";
          }).join("")
        : "<li><p>Sonuç bulunamadı. Başka bir kelime dene: şehir adı, ülke ya da “bavul” gibi.</p></li>";
    };
    fetch(aramaGirdi.dataset.dizin)
      .then(function (r) { return r.json(); })
      .then(function (veri) {
        dizin = veri;
        var p = new URLSearchParams(location.search).get("q");
        if (p) aramaGirdi.value = p;
        ara();
      });
    aramaGirdi.addEventListener("input", ara);
  }
})();
