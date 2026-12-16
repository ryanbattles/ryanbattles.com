import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Musings for Mac",
  description: "A private, offline journal that opens like a book.",
  alternates: { canonical: "/musings" },
  openGraph: {
    title: "Musings for Mac",
    description: "A private journal that opens like a book.",
    url: "/musings",
    images: ["/assets/img/musings/writing-desk.webp"],
  },
};

export default function MusingsPage() {
  return (
    <main className="space-y-9">
      <header className="space-y-4">
        <p className="text-sm font-medium text-muted-foreground">Musings for Mac</p>
        <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">A private journal that opens like a book.</h1>
        <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          Sit down at a quiet desk, turn the pages, and write. Choose your book cover, paper, and ink to make the space your own.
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
      <div className="grid gap-6 sm:grid-cols-2">
        <section className="space-y-2">
          <h2 className="font-semibold">A page of your own</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Begin with a blank page or a prompt, or take a moment with the Stoics and excerpts from classic poetry.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-semibold">Private and offline</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Your journal is encrypted on your Mac and opens with a password you choose, separate from your Mac login.
          </p>
        </section>
      </div>
      <Link href="/musings/support" className="inline-block text-sm font-medium underline underline-offset-4">Get help with Musings</Link>
    </main>
  );
}
