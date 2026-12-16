// Documentos descargables de una noticia, siempre como array.
// Formato actual:  documents: [{ text, url, download }, ...]
// También acepta el formato antiguo con un solo objeto: document: { text, url, download }
export const getDocuments = (news) => {
  const docs = news?.documents ?? news?.document;
  if (!docs) return [];
  return (Array.isArray(docs) ? docs : [docs]).filter((doc) => doc?.url);
};
