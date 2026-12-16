"use client";

import clsx from "clsx";
import * as React from "react";
import Link from "next/link";

// Data
import { useTranslation } from "react-i18next";

// Components
import { Mybadge, badgeVariants } from "../ui/mybadge";
import Text from "../ui/Text";
import { Button, ButtonVariants } from "../ui/button";
import Image from "../ui/image";
import {
  CustomCard,
  CardBody,
  CardContent,
  CardTitle,
  CardFooter,
  CardDescription
} from "@/components/ui/customCard";

// Icons
import { ArrowRightIcon } from "@radix-ui/react-icons";

import { newsSlug } from "@/lib/newsSlug";
import { formatDate } from "@/lib/formatDate";
import { stripRichText } from "@/lib/richText";

const deleteSpaces = (string) => {
  let cleanStr = "";
  for (const char of [...string]) {
    if (char != " ") {
      cleanStr += char;
    }
  }
  return cleanStr;
};

const Card = React.forwardRef((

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
    keywords_en,
    keywords_es,
    img,
    type,
    agenda,
    link,
    article,
    eventInscription,
    videos,
    links,
    slug,
    showImage = true,
    plain = false
  },
  key
) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const keywords = currentLang === "es" ? keywords_es : keywords_en;
  const anchor = newsSlug(slug, title_en);
  const singleHref = `/news/${anchor}`;

  const compactCard = (
    <div>
      <CustomCard
        className={clsx(
          "p-0 whitespace-nowrap rounded-md font-body text-sm text-text border-none transition-all overflow-hidden",
          plain
            ? "bg-black/30 shadow-none hover:bg-black/40"
            : "bg-background-300 shadow-md hover:scale-[101%]"
        )}
      >
        {showImage && (
          <Image
            className="min-w-24 max-h-40 bg-blue-400 p-0 rounded-md"
            src={img}
            fit="cover"
            alt={currentLang === "es"
              ? title_es
              : title_en}
          ></Image>
        )}

        <CardBody className={clsx("px-4 py-0", !showImage && "pt-4")}>
          <CardContent className="gap-1">
            <Link href={singleHref}>
              <CardTitle level="h5" className="text-pretty hover:underline hover:text-primary-200 underline-offset-4">
                {currentLang === "es"
                  ? title_es
                  : title_en}
              </CardTitle>
            </Link>
            <div className="flex">
              <Text type="small" className="font-bold text-sm ">
                {t(`newsEvents.newsEventsCard.category.${category}`)}
              </Text>
              <span className="mx-2 mb-2">·</span>
              <Text type="small">{date && formatDate(date)}</Text>
            </div>
            <Text type="small" className="mb-2 line-clamp-3 text-white/70" >
              {stripRichText(currentLang === "es"
                ? description_es
                : description_en)}
            </Text>
            <div className="flex flex-wrap gap-1.5">
              {Array.isArray(keywords)
                ? keywords.map((keyword, index) => {
                  return (
                    <Mybadge
                      key={index}
                      size="sm"
                      className="bg-[#000000] border-none text-gray-300 capitalize"
                    >
                      {keyword}
                    </Mybadge>
                  );
                })
                : null}
            </div>
          </CardContent>
        </CardBody>
        <CardFooter className=" p-4 pt-0">
          <Button asChild variant="link" size="sm" radius="rounded_sm">
            <Link href={singleHref}>
              {t("newsEvents.newsEventsCard.readMore")}

              <ArrowRightIcon />
            </Link>
          </Button>
        </CardFooter>
        {/*
          {console.log(date && date[0])} */}
      </CustomCard>
    </div>
  );

  return compactCard;
}
);

Card.displayName = "NewsEventsCard";

export default Card;
