import type { Metadata } from "next";
import { SITE_URL } from "@/content/site";

export function pageMetadata(
  title: string,
  description: string,
  path = "",
): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Peace Initiative Bhutan",
      type: "website",
      images: [{ url: `${SITE_URL}/images/landscape/hero-taktsang.webp` }],
    },
  };
}

