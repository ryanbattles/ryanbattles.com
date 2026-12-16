import Link from "next/link";

export default function MusingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav aria-label="Musings" className="mb-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <Link href="/musings" className="font-semibold tracking-wide">Musings</Link>
        <Link href="/musings/support" className="underline-offset-4 hover:underline">Support</Link>
        <Link href="/musings/privacy" className="underline-offset-4 hover:underline">Privacy</Link>
      </nav>
      {children}
    </>
  );
}
