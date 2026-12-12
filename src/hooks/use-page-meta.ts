import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyMetaToDocument, getPageMeta } from "@/lib/seo";

/**
 * Keeps the document's title, description, canonical link, robots tag and link-preview tags in step with
 * the current route. Mount it once inside the router. The values come from `getPageMeta` (src/lib/seo.ts),
 * so pages need no head code of their own. Unknown paths and unknown project slugs get the not-found
 * metadata, which is noindex.
 */
export function useRouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    applyMetaToDocument(getPageMeta(pathname));
  }, [pathname]);
}
