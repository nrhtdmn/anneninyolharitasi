import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import slugify from "@sindresorhus/slugify";

// GitHub Actions bu iki değeri otomatik verir (bkz. .github/workflows/yayinla.yml).
const SITE_URL = (process.env.SITE_URL || "http://localhost:8080").replace(/\/$/, "");
const PATH_PREFIX = process.env.PATH_PREFIX || "/";
const YOL_ON = PATH_PREFIX.replace(/\/$/, "");
// "npm start" ile önizlerken taslaklar da görünür; yayında görünmez.
const TASLAK_GOSTER = process.env.ELEVENTY_RUN_MODE === "serve";

const yayinda = (p) => TASLAK_GOSTER || !p.data.taslak;
const yeniden = (a, b) => b.date - a.date;
const trSlug = (s) => slugify(String(s || ""), { customReplacements: [["ı", "i"], ["İ", "i"], ["ü", "u"], ["Ü", "u"], ["ö", "o"], ["Ö", "o"]] });

export default function (eleventyConfig) {
  eleventyConfig.addGlobalData("siteUrl", SITE_URL);
  eleventyConfig.addGlobalData("yolOn", YOL_ON);
  eleventyConfig.addGlobalData("taslakGoster", TASLAK_GOSTER);
  eleventyConfig.addGlobalData("yil", new Date().getFullYear());

  // Dosyaları olduğu gibi kopyala
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets", "src/images": "images", "src/favicon.ico": "favicon.ico" });

  // Fotoğrafları otomatik küçült ve WebP'ye çevir (telefon fotoğrafları 5 MB olsa bile site hızlı açılır)
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "auto"],
    widths: [480, 960, 1600],
    failOnError: false,
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async", sizes: "(max-width: 860px) 100vw, 860px" },
    },
  });
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // ---------- Koleksiyonlar ----------
  const yazilariAl = (api) => api.getFilteredByGlob("src/posts/**/*.md").filter(yayinda).sort(yeniden);

  eleventyConfig.addCollection("yazilar", yazilariAl);

  eleventyConfig.addCollection("kategoriler", (api) => {
    const harita = new Map();
    for (const p of yazilariAl(api)) {
      const k = p.data.kategori || "Genel";
      if (!harita.has(k)) harita.set(k, []);
      harita.get(k).push(p);
    }
    return [...harita].map(([ad, yazilar]) => ({ ad, slug: trSlug(ad), yazilar }));
  });

  // ---------- Filtreler ----------
  eleventyConfig.addFilter("trSlug", trSlug);
  eleventyConfig.addFilter("baslar", (s, on) => typeof s === "string" && s.startsWith(on));

  eleventyConfig.addFilter("tarih", (d) =>
    new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("isoTarih", (d) => new Date(d).toISOString());

  eleventyConfig.addFilter("okumaSuresi", (html) => {
    const kelime = String(html || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(kelime / 200));
  });

  eleventyConfig.addFilter("mutlakUrl", (yol) => {
    if (!yol) return SITE_URL + "/";
    if (/^https?:\/\//.test(yol)) return yol;
    return SITE_URL + (yol.startsWith("/") ? yol : "/" + yol);
  });

  // JavaScript'e verilen adresler için (GitHub proje sitesinde /depo-adi/ önekini ekler)
  eleventyConfig.addFilter("onekli", (yol) => YOL_ON + yol);

  eleventyConfig.addFilter("ilk", (dizi, n) => (dizi || []).slice(0, n));
  eleventyConfig.addFilter("atla", (dizi, n) => (dizi || []).slice(n));

  eleventyConfig.addFilter("ilgiliYazilar", (yazilar, url, kategori) => {
    const digerleri = (yazilar || []).filter((p) => p.url !== url);
    const ayni = digerleri.filter((p) => p.data.kategori === kategori);
    return [...ayni, ...digerleri.filter((p) => p.data.kategori !== kategori)].slice(0, 3);
  });

  eleventyConfig.addFilter("haritaNoktalari", (yazilar) =>
    (yazilar || [])
      .filter((p) => p.data.koordinat)
      .map((p) => {
        const [lat, lng] = String(p.data.koordinat).split(",").map((x) => parseFloat(x.trim()));
        return { baslik: p.data.title, konum: p.data.konum || "", url: YOL_ON + p.url, lat, lng };
      })
      .filter((n) => Number.isFinite(n.lat) && Number.isFinite(n.lng))
  );

  eleventyConfig.addFilter("konumSayisi", (yazilar) => new Set((yazilar || []).map((p) => p.data.konum).filter(Boolean)).size);

  // <script> içine güvenli JSON
  eleventyConfig.addFilter("jsonGuvenli", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
    pathPrefix: PATH_PREFIX,
  };
}
