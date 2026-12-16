"use client";
import React from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowLeftIcon,
  ArrowTopRightIcon,
  CalendarIcon,
  ClockIcon,
  DownloadIcon,
  SewingPinFilledIcon,
} from "@radix-ui/react-icons";

import { Button } from "@/components/ui/button";
import { Mybadge } from "@/components/ui/mybadge";
import Heading from "@/components/ui/Heading";
import Text from "@/components/ui/Text";
import Image from "@/components/ui/image";
import NewsEventsCard from "@/components/cards/NewsEventsCard";
import { newsEvents } from "@/constants/newsEvents";
import { newsSlug } from "@/lib/newsSlug";
import { formatDate } from "@/lib/formatDate";
import { renderRichText, stripRichText } from "@/lib/richText";
import { getDocuments } from "@/lib/newsDocuments";

//SEO
import SEO from "@/components/SEOWrapper";

// Las rutas de imagen de las noticias son relativas ("assets/..."):
// desde /news/<slug> hay que hacerlas absolutas para que resuelvan bien
const absolutePath = (src) =>
  !src || /^(https?:)?\/\//.test(src) || src.startsWith("/") ? src : `/${src}`;

const MetaItem = ({ icon, children }) => (
  <span className="flex items-center gap-1.5 text-sm text-white/70">
    {icon}
    {children}
  </span>
);

// Botón externo: { text, url } con la clave de traducción en "text"
const ExternalButton = ({ item, variant = "outline", icon = <ArrowTopRightIcon /> }) => {
  const { t } = useTranslation();
  return (
    <Link
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      download={item.download}
    >
      <Button variant={variant}>
        {t(`newsEvents.newsEventsCard.buttons.${item.text}`)}
        {icon}
      </Button>
    </Link>
  );
};

// Párrafo "[[doc:1]]" o "[[doc:1,2]]": botones de esos documentos (1 = el primero
// de "documents") en ese punto del texto. Devuelve los índices (base 0) o null.
const DOC_MARKER = /^\[\[doc:\s*(\d+(?:\s*,\s*\d+)*)\s*\]\]$/;
const docMarker = (line) => {
  const match = DOC_MARKER.exec(line.trim());
  return match ? match[1].split(",").map((n) => parseInt(n, 10) - 1) : null;
};

// Las noticias más próximas en fecha a la actual (las que no tienen fecha, al final)
const RELATED_COUNT = 2;
const relatedNews = (current) => {
  const time = (n) => (n.date ? Date.parse(n.date) : NaN);
  const ref = time(current);
  const distance = (n) => {
    const d = Math.abs(time(n) - ref);
    return Number.isNaN(d) ? Infinity : d;
  };
  return newsEvents
    .filter((n) => n !== current)
    .map((n, index) => ({ n, index, d: distance(n) }))
    .sort((a, b) => a.d - b.d || a.index - b.index)
    .slice(0, RELATED_COUNT)
    .map(({ n }) => n);
};

const NewsSingle = ({ slug }) => {
  const { t, i18n } = useTranslation();
  const isEs = i18n.language === "es";
  const item = newsEvents.find((n) => newsSlug(n.slug, n.title_en) === slug);

  if (!item) return null;

  const {
    title_es,
    title_en,
    description_es,
    description_en,
    keywords_es,
    keywords_en,
    date,
    time,
    location,
    img,
    agenda,
    videos,
    link,
    eventInscription,
    article,
    links,
  } = item;

  const title = isEs ? title_es : title_en;
  const description = (isEs ? description_es : description_en) || "";
  const keywords = isEs ? keywords_es : keywords_en;
  const related = relatedNews(item);
  const paragraphs = description.split("\n\n");
  const documents = getDocuments(item);
  // Los documentos ya colocados en el texto no se repiten en los botones del final
  const inlineDocs = new Set(paragraphs.flatMap((line) => docMarker(line) || []));
  const docButton = (doc, key) => (
    <ExternalButton key={key} item={doc} variant="secondary" icon={<DownloadIcon />} />
  );

  return (
    <div className="standard_margin">
      <SEO
        title={title}
        description={stripRichText(description).slice(0, 160)}
        keywords={keywords?.join(", ")}
      />

      <Button asChild variant="outline">
        <Link href="/news">
          <ArrowLeftIcon />
          {t("newsEvents.backToNews")}
        </Link>
      </Button>

      <article className="standard_margin max-w-5xl !mx-auto">
        {/* Cabecera: imagen a la izquierda; titular, datos y tags a la derecha */}
        <header className="md:grid grid-cols-10 gap-6 md:gap-10 items-stretch">
          {/* La imagen no marca la altura: se estira a la del titular + tags
              (celda de la rejilla) y se recorta con object-cover */}
          <div className=" mb-6 md:mb-0 md:flex md:col-span-3 lg:w-full relative min-h-32">
            <Image className="!absolute  md:flex inset-0 rounded-md" src={absolutePath(img)} fit="cover" alt={title} />
          </div>
          <div className="col-span-7 flex flex-col gap-4">
            <Heading level="h3" className="!mb-0 !text-wrap">
              {title}
            </Heading>
            {(time || date || location) && (
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                {date && <MetaItem icon={<CalendarIcon />}>{formatDate(date)}</MetaItem>}
                {time && <MetaItem icon={<ClockIcon />}>{time}</MetaItem>}
                {location && <MetaItem icon={<SewingPinFilledIcon />}>{location}</MetaItem>}
              </div>
            )}
            {Array.isArray(keywords) && keywords.length > 0 && (
              <div className="flex flex-wrap gap-2 w-3/4">
                {keywords.map((keyword, index) => (
                  <Mybadge
                    key={index}
                    size="lg"
                    className="bg-[#000000] border-none text-gray-300 capitalize"
                  >
                    {keyword}
                  </Mybadge>
                ))}
              </div>
            )}
          </div>
        </header>

        <hr className="my-8 md:my-10 border-gray-500" />

        {/* Cuerpo del artículo (3/4) y noticias relacionadas (1/4),
            con el mismo ancho que la cabecera */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            {/* Párrafos separados por saltos de línea dobles.
                "## " al inicio => subtítulo subrayado; "• " => viñeta sangrada;
                "[[doc:1]]" => botón del documento 1 de "documents" */}
            {paragraphs.map((line, index) => {
              const docIndexes = docMarker(line);
              if (docIndexes) {
                return (
                  <div className="flex flex-wrap gap-3 my-3" key={index}>
                    {docIndexes
                      .filter((i) => documents[i])
                      .map((i) => docButton(documents[i], i))}
                  </div>
                );
              }
              if (line.startsWith("## ")) {
                return (
                  <Heading
                    level="h5"
                    key={index}
                    className="!mt-6 !mb-3 text-pretty underline decoration-primary-200 decoration-2 underline-offset-[6px]"
                  >
                    {renderRichText(line.slice(3))}
                  </Heading>
                );
              }
              if (line.startsWith("• ")) {
                return (
                  <Text type="p" className="mb-1 pl-6 -indent-4" key={index}>
                    {renderRichText(line)}
                  </Text>
                );
              }
              return (
                <Text type="p" className="mb-2" key={index}>
                  {renderRichText(line)}
                </Text>
              );
            })}
          </div>

          {agenda && (
            <div className="bg-background-300 p-4 rounded-md w-full">
              <Heading level="h5" className="mb-3">Agenda</Heading>
              {Object.values(agenda).map((activity, index) => (
                <div className="grid grid-cols-[3rem_1fr] gap-x-3 mt-3" key={index}>
                  <Text type="p" className="mb-1 font-bold">
                    {activity.time}
                  </Text>
                  <Text type="p" className="mb-1 text-white/70">
                    {activity.description}
                  </Text>
                </div>
              ))}
            </div>
          )}

          {Array.isArray(videos) && videos.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
              {videos.map((video, index) => {
                const videoTitle = isEs ? video.title_es : video.title_en;
                return (
                  <figure key={index} className="flex flex-col gap-2">
                    <div className="relative w-full aspect-video overflow-hidden rounded-md">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                        title={videoTitle}
                        loading="lazy"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                    <Text type="small" className="text-white/70">{videoTitle}</Text>
                  </figure>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {link && <ExternalButton item={link} icon={null} />}
            {eventInscription && <ExternalButton item={eventInscription} />}
            {documents.map((doc, index) =>
              inlineDocs.has(index) ? null : docButton(doc, index)
            )}
            {article && <ExternalButton item={article} />}
            {Array.isArray(links) &&
              links.map((extraLink, index) => <ExternalButton key={index} item={extraLink} />)}
          </div>
        </div>

        {related.length > 0 && (
          <aside className="md:col-span-1 flex flex-col gap-4">
            <Heading level="h5" className="!mb-0">
              {t("newsEvents.relatedArticles")}
            </Heading>
            {related.map((news, index) => (
              <NewsEventsCard
                key={index}
                type="compact"
                {...news}
                showImage={false}
                plain
              />
            ))}
          </aside>
        )}
        </div>
      </article>
    </div>
  );
};

export default NewsSingle;
