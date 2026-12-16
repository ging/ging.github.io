// Identificador estable de cada noticia: se usa como ancla (#slug)
// en el archivo y como ruta de su página individual (/news/slug)
export const newsSlug = (slug, title) =>
  slug ||
  (title || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
