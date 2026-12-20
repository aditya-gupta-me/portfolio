import type { Metadata } from "next";
import { profile } from "@/data/profile";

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
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
    },
  };
}
