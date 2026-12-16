import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Musings Support",
  description: "Get help using Musings for Mac and contact the developer.",
  alternates: { canonical: "/musings/support" },
};

export default function MusingsSupportPage() {
  return (
    <main className="space-y-8">
      <header className="space-y-4">
        <h1 className="font-serif text-4xl tracking-tight">Musings Support</h1>
        <p className="leading-relaxed text-muted-foreground">
          For help, feedback, or bug reports, <Link href="/contact" className="underline underline-offset-4">contact Ryan Battles</Link> and mention Musings. For a bug, include your macOS version and what you were doing when it happened. Keep passwords and private writing out of your message.
        </p>
      </header>
      <section className="space-y-6" aria-label="Frequently asked questions">
        <div className="space-y-2">
          <h2 className="font-semibold">What if I forget my journal password?</h2>
          <p className="leading-relaxed text-muted-foreground">
            Musings can’t recover a forgotten password or unlock the encrypted journal without it. You can reset the journal from the password screen and start over. Resetting replaces the encrypted journal and erases access to its entries. Files you previously exported are still readable.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="font-semibold">How do I find or export an entry?</h2>
          <p className="leading-relaxed text-muted-foreground">
            Open Archive to search and revisit your writing. Use Download to export an entry as PDF, Word, or Markdown. To export all writings, use Export all in Archive.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="font-semibold">Where are my entries saved?</h2>
          <p className="leading-relaxed text-muted-foreground">
            Musings keeps your encrypted journal in its own storage on your Mac, outside the app bundle. See the <Link href="/musings/privacy" className="underline underline-offset-4">Musings privacy policy</Link> for details.
          </p>
        </div>
      </section>
    </main>
  );
}
