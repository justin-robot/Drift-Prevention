import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header / Wordmark */}
      <header className="pt-12 pb-8 text-center">
        <h1 className="font-serif text-sm tracking-[0.3em] uppercase text-foreground">
          The Relationship Company
        </h1>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Check-In & <em>Drift Prevention</em>
          </h2>

          <p className="text-muted text-lg mb-12 max-w-md mx-auto">
            This is a prototype of a longitudinal check-in flow for Date Drop.
            Click through to see the experience.
          </p>

          {/* CTAs */}
          <div className="flex flex-col items-center gap-6">
            <Link
              href="/checkin"
              className="inline-block bg-accent text-white rounded-full px-8 py-3 font-medium transition-colors duration-300 hover:bg-accent/90"
            >
              Open the check-in
            </Link>

            <Link
              href="/memo"
              className="text-accent-light underline underline-offset-4 transition-colors duration-300 hover:text-accent"
            >
              Read the memo
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-footer-bg text-white/80 py-8 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-sm mb-2">
            Built by Justin &middot;{" "}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 hover:text-white transition-colors duration-300 underline underline-offset-2"
            >
              GitHub
            </a>
          </p>
          <p className="text-xs text-white/60">
            &copy; 2026 The Relationship Company
          </p>
        </div>
      </footer>
    </div>
  );
}
