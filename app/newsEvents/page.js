"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Antiguo archivo de noticias (todas en una página con anclas #slug).
// Cada noticia tiene ahora su propia página en /news/<slug>:
// se redirige allí para que los enlaces antiguos sigan funcionando.
const NewsEventsRedirect = () => {
  const router = useRouter();

  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    router.replace(slug ? `/news/${slug}` : "/news");
  }, [router]);

  return null;
};

export default NewsEventsRedirect;
