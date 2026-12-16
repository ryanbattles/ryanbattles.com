import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Musings Privacy Policy",
  description: "How Musings for Mac handles your writing and preferences.",
  alternates: { canonical: "/musings/privacy" },
};

export default function MusingsPrivacyPage() {
  return (
    <main className="space-y-8">
      <header className="space-y-4">
        <h1 className="font-serif text-4xl tracking-tight">Musings Privacy Policy</h1>
        <p className="leading-relaxed text-muted-foreground">
          Musings for Mac is an offline journal developed by Ryan Battles. The app doesn’t collect or send journal contents, usage analytics, or advertising data. It doesn’t require an account or sync your journal to a server.
        </p>
      </header>
      <section className="space-y-2">
        <h2 className="font-semibold">What Musings stores on your Mac</h2>
        <p className="leading-relaxed text-muted-foreground">
          Musings stores your entries and journal settings in an encrypted local vault. It keeps the desk and byline preferences separately so it can show them on the password screen. Your journal password is used to unlock the vault.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-semibold">Exports and deletion</h2>
        <p className="leading-relaxed text-muted-foreground">
          When you export writing, Musings creates a readable file where you choose to save it. You can delete entries or reset the journal in the app. Resetting replaces the local vault. You manage previously exported copies wherever you saved them.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="font-semibold">Support and this website</h2>
        <p className="leading-relaxed text-muted-foreground">
          If you <Link href="/contact" className="underline underline-offset-4">contact Ryan Battles</Link>, the website contact form sends the details you submit through FormSubmit so Ryan can respond. This website uses Google Analytics to measure visits. These website services operate separately from the Musings app.
        </p>
      </section>
    </main>
  );
}
