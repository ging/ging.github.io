import { newsEvents } from "@/constants/newsEvents";
import { newsSlug } from "@/lib/newsSlug";
import NewsSingle from "@/components/news/NewsSingle";

// Export estático: se genera una página por noticia en /news/<slug>
export const dynamicParams = false;

export function generateStaticParams() {
  return newsEvents.map(({ slug, title_en }) => ({
    slug: newsSlug(slug, title_en),
  }));
}

export default async function NewsPage({ params }) {
  const { slug } = await params;
  return <NewsSingle slug={slug} />;
}
