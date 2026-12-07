"use client";
import React from "react";
import Heading from "@/components/ui/Heading";
import { useTranslation } from "react-i18next";
import NewsEventsCard from "@/components/cards/NewsEventsCard";
import { newsEvents } from "@/constants/newsEvents";


//SEO
import SEO from "@/components/SEOWrapper";
import { getPageMetadata } from "@/constants/metadata";

//Schema
import StructuredData from "@/components/StructuredData";
import { eventsPageSchema } from "@/constants/schemas";


const NewsEvents = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const metadata = getPageMetadata("events", currentLang);

  return (
    <div className="standard_margin">
       <SEO
              title={metadata.title}
              description={metadata.description}
              keywords={metadata.keywords}
            />
            <StructuredData data={eventsPageSchema} />
      <Heading level="h3" className="mt-3">
        {t("newsEvents.titleArchive")}
      </Heading>
      <div>
        {" "}
        {newsEvents.map(
          (
            {
              className,
              title_en,
              title_es,
              description_en,
              description_es,
              date,
              time,
              location,
              category,
              route,
              keywords_en,
              keywords_es,
              img,
              slug,
              agenda,
              link,
              document,
              eventInscription,
              article,
              videos,
              links,
            },
            key
          ) => {
            return (
              <NewsEventsCard
                type="expanded"
                className={className}
                key={key}
                date={date}
                time={time}
                category={category}
                title_en={title_en}
                title_es={title_es}
                description_en={description_en}
                description_es={description_es}
                location={location}
                route={route}
                keywords_en={keywords_en}
                keywords_es={keywords_es}
                img={img}
                slug={slug}
                agenda={agenda}
                link={link}
                document={document}
                eventInscription={eventInscription}
                article={article}
                videos={videos}
                links={links}
              ></NewsEventsCard>
            );
          }
        )}
      </div>
    </div>
  );
};

export default NewsEvents;
