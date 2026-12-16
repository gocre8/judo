import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Judo / Jiujitsu Study",
  description: "Personal judo and jiujitsu study tool.",
  // Private study tool: ask search engines not to list it (people with the link can still open it).
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <Link href="/" className="brand-mark">
              <strong>Judo / Jiujitsu</strong>
            </Link>
            <nav className="site-nav" aria-label="Primary">
              <Link href="/library">Library</Link>
              <Link href="/flows">Flows</Link>
              <Link href="/quiz">Quiz</Link>
              <Link href="/media">Media</Link>
              <Link href="/progress">Progress</Link>
              <Link href="/guide">Guide</Link>
            </nav>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
