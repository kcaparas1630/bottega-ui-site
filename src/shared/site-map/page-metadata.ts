import type { Metadata } from "next";

type DescribedPage = {
  title: string;
  description: string | undefined;
  path: string;
  hasSocialCard?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  hasSocialCard = false,
}: DescribedPage): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "bottega-ui",
      url: path,
      title,
      description,
    },
    twitter: {
      card: hasSocialCard ? "summary_large_image" : "summary",
      title,
      description,
    },
  };
}
