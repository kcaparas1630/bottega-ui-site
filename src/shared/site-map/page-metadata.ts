import type { Metadata } from "next";

type DescribedPage = {
  title: string;
  description: string | undefined;
  path: string;
};

export function pageMetadata({
  title,
  description,
  path,
}: DescribedPage): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "bottega-ui",
      url: path,
      title,
      description,
    },
    twitter: { card: "summary", title, description },
  };
}
