import { useEffect } from "react";

export default function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    for (const selector of [
      'meta[name="description"]',
      'meta[property="og:description"]',
    ]) {
      document.querySelector(selector)?.setAttribute("content", description);
    }
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", title);
  }, [title, description]);
}
