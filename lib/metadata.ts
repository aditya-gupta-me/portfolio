import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

interface PageMetadataOptions {
  title?: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
}

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetadataOptions): Metadata {
  const ogTitle = title ?? profile.title;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      type,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: ogTitle,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
