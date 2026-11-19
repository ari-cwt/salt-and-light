import type { Metadata } from "next";
import { redirect } from "next/navigation";
import fs from "fs/promises";
import path from "path";
import AboutSection from "@/components/AboutSection";
import HeroSection from "@/components/HeroSection";
import OurClients from "@/components/OurClients";
import PortofolioPage from "@/components/Portofolio";
import ImageGallery, { type GalleryMedia } from "@/components/ImageGallery";
import WhatWeDo from "@/components/WhatWeDo";
import DecorPricelistSection from "@/components/DecorPriceList";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

function formatReadableName(rawName: string): string {
  const withoutExtension = rawName.replace(/\.[^/.]+$/, "");
  return withoutExtension.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
}

async function fetchDecorMedia(): Promise<GalleryMedia[]> {
  const mediaList: GalleryMedia[] = [];
  const baseDir = path.join(process.cwd(), "public", "dekorasi");

  try {
    const items = await fs.readdir(baseDir, { withFileTypes: true });

    for (const item of items) {
      if (item.isDirectory()) {
        const eventName = item.name;
        const readableEvent = formatReadableName(eventName);
        const folderPath = path.join(baseDir, eventName);
        const files = await fs.readdir(folderPath);

        for (const file of files) {
          if (file.startsWith(".")) continue;
          const isVideo = /\.(mp4|webm|ogg|mov)$/i.test(file);
          const readableFile = formatReadableName(file);

          mediaList.push({
            id: `${eventName}-${file}`,
            src: `/dekorasi/${eventName}/${file}`,
            alt: `Dekorasi ${readableEvent} - ${readableFile}`,
            eventName,
            type: isVideo ? "video" : "image",
          });
        }
      } else {
        if (item.name.startsWith(".")) continue;
        const isVideo = /\.(mp4|webm|ogg|mov)$/i.test(item.name);
        const readableFile = formatReadableName(item.name);

        mediaList.push({
          id: `umum-${item.name}`,
          src: `/dekorasi/${item.name}`,
          alt: `Dekorasi Koleksi Umum - ${readableFile}`,
          eventName: "Koleksi Umum",
          type: isVideo ? "video" : "image",
        });
      }
    }
  } catch (error) {
    console.error("Error reading local public directory:", error);
    return [];
  }

  return mediaList;
}

type HomeProps = {
  searchParams: Promise<{ home?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;

  if (params.home !== "1") {
    redirect("/dekorasi");
  }

  const media = await fetchDecorMedia();

  return (
    <main className="flex min-h-screen flex-col w-full items-center">
      <HeroSection />
      <AboutSection />
      <WhatWeDo />
      <OurClients />
      <PortofolioPage />
      <DecorPricelistSection />
      {/* <ImageGallery items={media} isShowHeader={true} /> */}
    </main>
  );
}
