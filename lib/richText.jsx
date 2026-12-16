import React from "react";

// Marcado mínimo para los textos de las noticias:
//   **texto**      => negrita
//   [texto](url)   => enlace (se puede combinar: **[texto](url)** o [**texto**](url))
// Una marca sin pareja se deja tal cual.
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

const isExternal = (url) => /^https?:\/\//.test(url);

// Devuelve el texto como nodos de React, con negritas y enlaces
export const renderRichText = (text, keyPrefix = "") => {
  if (!text) return text;
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const key = `${keyPrefix}${match.index}`;
    if (match[1] !== undefined) {
      parts.push(
        <strong key={key} className="font-bold">
          {renderRichText(match[1], `${key}-`)}
        </strong>
      );
    } else {
      const url = match[3];
      parts.push(
        <a
          key={key}
          href={url}
          className="underline underline-offset-2 hover:text-primary transition-colors"
          {...(isExternal(url) && { target: "_blank", rel: "noopener noreferrer" })}
        >
          {renderRichText(match[2], `${key}-`)}
        </a>
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
};

// Alias por compatibilidad
export const renderBold = renderRichText;

// Quita las marcas (** y enlaces) para usos en texto plano (extractos, metadatos SEO)
export const stripRichText = (text) => {
  if (!text) return text;
  let prev;
  do {
    prev = text;
    text = text.replace(TOKEN, (m, bold, linkText) => bold ?? linkText);
  } while (text !== prev);
  return text;
};
export const stripBold = stripRichText;
