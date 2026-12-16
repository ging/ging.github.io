"use client";

import React from "react";
import clsx from "clsx";
import { Mybadge } from "./mybadge";

// Las rutas relativas ("assets/img/...") se resuelven desde la URL actual, así que
// en /news/ o /news/<slug> apuntarían a /news/assets/... y no cargarían.
// Se convierten en absolutas desde la raíz del sitio.
const absoluteSrc = (src) =>
  !src || /^([a-z]+:|\/)/i.test(src) ? src : `/${src}`;

const Image = ({
  fit = "cover",
  src,
  alt = "",
  className,
  layout = "top-right",
  badgeVariant = "",
  badgeSize = "",
  badgeContent = "",
  svgCode,  // SVG en formato de código
}) => {

  /**----------------------------------
   * Component Styles
   * ----------------------------------
   */
  const imageContainerClasses = " relative flex w-full h-full overflow-hidden " + className;

  const imageClasses = clsx(
    "w-full h-full flex items-center justify-center", 
    {
      "object-cover": fit === "cover",
      "object-contain": fit === "contain",
    }
  );

  const badgeLayout = clsx(
    "absolute", 
    {
      "top-2 left-2": layout === "top-left",
      "top-2 right-2": layout === "top-right",
      "bottom-2 left-2": layout === "bottom-left",
      "bottom-2 right-2": layout === "bottom-right",
      "top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2": layout === "center",
    }
  );

  return (
    <div className={imageContainerClasses}>
      {/* Se pinta si hay código svg */}
      {svgCode && (
        <div
          className={imageClasses + ""}
          dangerouslySetInnerHTML={{ __html: svgCode }} // Renderizamos SVG
        />
      )}
      {/* Se pinta si hay una ruta de imagen */}
      { src && (
        <img src={absoluteSrc(src)} alt={alt} className={imageClasses} />
      )}
      {badgeContent && (
        <Mybadge className={badgeLayout} variant={badgeVariant} size={badgeSize}>
          {badgeContent}
        </Mybadge>
      )}
    </div>
  );
};

export default Image;
