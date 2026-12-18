import slugify from "@sindresorhus/slugify";

const trSlug = (s) => slugify(String(s || ""), { customReplacements: [["ı", "i"], ["İ", "i"], ["ü", "u"], ["Ü", "u"], ["ö", "o"], ["Ö", "o"]] });

// Bu klasördeki tüm yazılar için ortak ayarlar
export default {
  layout: "layouts/yazi.njk",
  yaziMi: true,
  // Yazı içeriği şablon olarak işlenmez: "{{" gibi karakterler sorun çıkarmaz
  templateEngineOverride: "md",
  eleventyComputed: {
    permalink: (d) => {
      if (d.taslak && process.env.ELEVENTY_RUN_MODE !== "serve") return false;
      return `/blog/${trSlug(d.page.fileSlug)}/`;
    },
  },
};
