import { useEffect } from "react";

/**
 * Sets document.title and the meta description for the current page, then restores the previous values
 * when the page unmounts. The static index.html keeps the site-wide defaults for the home page.
 */
export function usePageMeta(title: string | undefined, description: string | undefined) {
  useEffect(() => {
    if (!title) return;

    const previousTitle = document.title;
    document.title = title;

    let meta = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    const created = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    const previousDescription = meta.content;
    if (description) meta.content = description;

    return () => {
      document.title = previousTitle;
      if (created) meta?.remove();
      else if (meta) meta.content = previousDescription;
    };
  }, [title, description]);
}
