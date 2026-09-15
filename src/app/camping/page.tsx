import type { Metadata } from "next";

const title = "Camping";
const description = "A camping video from Ryan Battles.";
const url = "https://ryanbattles.com/camping";
const image = "https://ryanbattles.com/assets/img/camping-og.jpeg";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    title,
    description,
    url,
    siteName: "Ryan Battles",
    type: "website",
    images: [
      {
        url: image,
        width: 667,
        height: 299,
        alt: "Campsite by a covered bridge",
      },
    ],
  },
  twitter: {
    title,
    description,
    card: "summary_large_image",
    images: [image],
  },
};

export default function CampingPage() {
  return (
    <main className="fixed inset-0 z-50 bg-black">
      <iframe
        className="h-dvh w-dvw border-0"
        src="https://www.youtube.com/embed/iqu132vTl5Y?si=KjogHK4ZAhbBE5Vz&start=59&autoplay=1"
        title="Camping"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </main>
  );
}
