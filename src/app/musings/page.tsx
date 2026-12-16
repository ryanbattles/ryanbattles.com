import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Musings for Mac",
  description: "A private, offline journal for Mac with fullscreen writing, a customizable desk, and pages that turn as you write.",
  alternates: { canonical: "/musings" },
  openGraph: {
    title: "Musings for Mac",
    description: "A private journal that opens like a book.",
    url: "/musings",
    images: ["/assets/img/musings/writing-desk.webp"],
  },
};

const features = [
  {
    title: "Make the desk your own",
    description: "Choose a desk surface, book cover, and paper shade independently. See each change as you make it, and choose the book size that fits your window.",
    image: "customize-desk.webp",
    alt: "Customize panel showing desk surfaces, book covers, and paper beside an open journal on white marble",
  },
  {
    title: "Give your writing a style",
    description: "Set the type size, line spacing, and ink. Choose a serif, sans serif, handwriting style, or a font already on your Mac. Add drop caps, ornaments, scene breaks, and page numbers.",
    image: "customize-type.webp",
    alt: "Typography controls beside a story with a large blue drop cap",
  },
  {
    title: "Find a place to begin",
    description: "Start with a blank page, write your own prompt, or choose a collection like Journal Prompts, The Stoics, On Writing, Being Present, The Poets, or New Beginnings. Give entries a default title or let the date stand on its own. Make the journal yours with a display name and an optional byline.",
    image: "writing-inspiration.webp",
    alt: "Journal prompt collections and new-entry preferences in the Customize panel",
  },
  {
    title: "Return to what you wrote",
    description: "Search your archive and revisit earlier entries grouped by month. Export one entry or your entire journal as PDF, Word, or Markdown.",
    image: "writing-archive.webp",
    alt: "Searchable archive of past entries grouped by month beside an open journal",
  },
  {
    title: "Keep it private",
    description: "Musings works offline and encrypts your journal on your Mac. Unlock it with a journal password you choose. If you forget it, you can reset Musings and start a fresh journal.",
    image: "locked-journal.webp",
    alt: "Musings password screen on a dark green glass desk",
  },
];

export default function MusingsPage() {
  return (
    <main className="space-y-12 sm:space-y-16">
      <header className="space-y-4">
        <p className="text-sm font-medium text-muted-foreground">Musings for Mac</p>
        <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">A private journal that opens like a book.</h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          Go fullscreen and settle into distraction-free writing at your own desk. Keep a daily journal, draft a story, or make a quick list. Your words flow from page to page, and Musings saves as you write.
        </p>
      </header>
      <Image
        src="/assets/img/musings/writing-desk.webp"
        alt="Musings showing an open journal with two written pages on a walnut desk"
        width={1440}
        height={900}
        sizes="(max-width: 672px) 100vw, 624px"
        className="h-auto w-full rounded-xl border shadow-sm"
        priority
      />
      {features.map(({ title, description, image, alt }) => (
        <section key={title} className="space-y-4">
          <h2 className="font-serif text-2xl tracking-tight sm:text-3xl">{title}</h2>
          <p className="leading-relaxed text-muted-foreground">{description}</p>
          <Image
            src={`/assets/img/musings/${image}`}
            alt={alt}
            width={1440}
            height={900}
            sizes="(max-width: 672px) 100vw, 624px"
            className="h-auto w-full rounded-xl border shadow-sm"
          />
        </section>
      ))}
      <Link href="/musings/support" className="inline-block text-sm font-medium underline underline-offset-4">Get help with Musings</Link>
    </main>
  );
}
