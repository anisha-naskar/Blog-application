export const MAX_WORDS = 1000;

export const countWords = (text = "") => {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
};

// Keep only the first `max` words but preserve the original spacing/line breaks.
export const truncateWords = (text, max = MAX_WORDS) => {
  const re = /\S+/g;
  let count = 0;
  let m;
  while ((m = re.exec(text))) {
    count += 1;
    if (count === max) return text.slice(0, m.index + m[0].length);
  }
  return text;
};

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const readTime = (text) => Math.max(1, Math.round(countWords(text) / 200));

export const excerpt = (text, n = 28) => {
  const words = text.trim().split(/\s+/);
  return words.length > n ? words.slice(0, n).join(" ") + "…" : text;
};

// Turn a YouTube / Vimeo link into an embeddable URL. Returns null for other links.
export const toEmbedUrl = (url = "") => {
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  if (yt) return `https://www.youtube.com/embed/${yt[1]}`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return null;
};

export const ACCENTS = ["coral", "sun", "mint", "violet", "sky"];
