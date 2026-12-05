import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Illustrations, animations, and storybook sequences by Jillianne Sibal (chilovesyuu), illustrator and animator.",
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
