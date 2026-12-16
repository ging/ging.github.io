"use client";

import * as React from "react";

import Heading from "../ui/Heading";
import Text from "../ui/Text";
import { Button, ButtonVariants } from "../ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "../ui/image";

// la imagen de fondo del banner está enganchada en tailwind.config

const Banner = React.forwardRef(({ className, ...props }, ref) => (
  <section
    ref={ref}
    className={cn(
      " md:min-h-[85vh]",
      "text-snow",
      // "gap-6 xl:gap-12",
      "flex justify-start items-center h-[85vh]",
      className
    )}
    {...props}
  />
));
Banner.displayName = "Banner";

const BannerContent = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("h-fit pt-4 pb-12 md:pt-12 px-8 xs:px-10 md:pl-20 xl:pl-40 w-full md:w-2/3 2xl:w-1/2 z-10 ", className)}
    {...props}
  />
));
BannerContent.displayName = "BannerContent";


const BannerLogo = React.forwardRef(({ className, ...props }, ref) => (
  <Image
      className="w-36 md:w-48 mb-6 md:mb-6 max-w-40"
      src="/ging_logo.png"
      alt="Ging logo"
      fit="contain"
    />
));
BannerLogo.displayName = "BannerLogo";

const BannerTitle = React.forwardRef(({ className, ...props }, ref) => (
  // NO CAMBIAR H1 por Heading, está puesto así para SEO
  <Heading level="h3"
    className={cn("text-snow !mb-2 md:mb-6 font-medium", className)}
    {...props}
  />
));
BannerTitle.displayName = "BannerTitle";

const BannerDescription = React.forwardRef(({ className, ...props }, ref) => (
    <Heading
    ref={ref}
    level="subtitle"
    className= {cn("text-snow mb-4", className)}
    {...props} />
    ))
BannerDescription.displayName = "BannerDescription"

const BannerButton = React.forwardRef(({ className, ...props }, ref) => (
  <Button
    href="#"
    className={`${ButtonVariants({
      variant: "primary",
      size: "default",
      radius: "rounded_sm",
    })}`}
    {...props}
  ></Button>
));
BannerButton.displayName = "BannerButton";

const BannerImg = React.forwardRef(({ className, ...props }, ref) => (
  // <div ref={ref} className={cn("hidden md:flex relative w-1/2 h-full overflow-hidden  justify-center", className)}>
  //   <img
  //     className="w-80 h-80 p-8 rounded-full bg-background-200  flex items-center justify-center object-contain"
  //     src="/ging_logo.png"
  //     alt="icon"
  //   />
  // </div>
  <div className={
 
   "relative top-0 md:relative flex w-full z-0 h-[85vh]"}>
    <Image
      className="md:h-[85vh] opacity-80"
      src="assets/img/backgrounds/landing_4.svg"
      alt="background illustration Next Generation Internet Research Group"
      fit="cover"
    />
    

</div>
));
BannerImg.displayName = "BannerImg";

export {
  Banner,
  BannerTitle,
  BannerDescription,
  BannerContent,
  BannerImg,
  BannerButton,
  BannerLogo
};
