import { useEffect } from "react";

interface PageMeta {
  title: string;
  description: string;
  twitterCard?: "summary" | "summary_large_image";
  noindex?: boolean;
}

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.append(tag);
  }
  tag.content = content;
}

/** Sets the tab title and meta tags for a page. The defaults live in index.html. */
export function usePageMeta({
  title,
  description,
  twitterCard = "summary_large_image",
  noindex = false,
}: PageMeta) {
  useEffect(() => {
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("name", "twitter:card", twitterCard);
    if (!noindex) return;
    setMeta("name", "robots", "noindex");
    return () => document.head.querySelector('meta[name="robots"]')?.remove();
  }, [title, description, twitterCard, noindex]);
}
