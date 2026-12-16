"use client";
import React from "react";
import { useTranslation } from "react-i18next";
import Heading from "@/components/ui/Heading";
import NewsEventsCard from "@/components/cards/NewsEventsCard";
import { newsEvents } from "@/constants/newsEvents";

//SEO
import SEO from "@/components/SEOWrapper";
import { getPageMetadata } from "@/constants/metadata";

//Schema
import StructuredData from "@/components/StructuredData";
import { eventsPageSchema } from "@/constants/schemas";

const News = () => {
  const { t, i18n } = useTranslation();
  const metadata = getPageMetadata("events", i18n.language);

  return (
    <div className="standard_margin">
      <SEO
        title={metadata.title}
        description={metadata.description}
        keywords={metadata.keywords}
      />
      <StructuredData data={eventsPageSchema} />
      <Heading level="h3" className="mt-3">
        {t("nav.news")}
      </Heading>
      <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-3 4xl:grid-cols-4 gap-3 2xl:gap-6">
        {newsEvents.map((item, key) => (
          <NewsEventsCard key={key} type="compact" {...item} />
        ))}
      </div>
    </div>
  );
};

export default News;
