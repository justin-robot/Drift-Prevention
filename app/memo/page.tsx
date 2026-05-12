import Link from "next/link";

export default function MemoPage() {
  return (
    <div className="min-h-screen bg-background">
      <article className="max-w-2xl mx-auto px-6 py-12 md:py-20">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-accent-light hover:text-accent transition-colors text-sm mb-12"
        >
          &larr; Back to demo
        </Link>

        {/* Title */}
        <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-12 leading-tight">
          Drift Prevention: <br className="hidden md:block" />
          <em>A Check-In Flow for Date Drop</em>
        </h1>

        {/* The Problem */}
        <section className="mb-10">
          <h2 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-4">
            The Problem
          </h2>
          <p className="text-foreground mb-4">
            Date Drop&apos;s matching model needs outcome data, but that data is
            likely thin — captured in week 1-2 if at all. The richest signal
            lives at week 5+, when matches have resolved into something real,
            fizzled quietly, or drifted apart. That data is invisible.
          </p>
          <p className="text-foreground">
            A second problem: matches with real potential sometimes drift
            because nobody reached out first. Both people are waiting. The gap
            grows. The connection fades.
          </p>
        </section>

        {/* The Constraint */}
        <section className="mb-10">
          <h2 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-4">
            The Constraint
          </h2>
          <p className="text-foreground">
            Interactions happen off-platform — texts, calls, dates. The company
            can&apos;t observe drift directly. Any solution has to route through
            user self-reflection, not surveillance.
          </p>
        </section>

        {/* The Design */}
        <section className="mb-10">
          <h2 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-4">
            The Design
          </h2>
          <p className="text-foreground mb-4">
            A single check-in email at week 5 with three options: &ldquo;Still
            building something,&rdquo; &ldquo;Drifted, but I&apos;d like to
            reconnect,&rdquo; and &ldquo;Ran its course.&rdquo; The three-option
            structure is essential — it creates a path for drift that
            doesn&apos;t exist in a binary &ldquo;going well / not going
            well&rdquo; frame.
          </p>
          <p className="text-foreground">
            The drift option triggers a reach-out assist: an AI-generated
            message, editable, that the user can send. The message is warm,
            specific (references shared interests from the original match), and
            low-pressure. It makes the awkward thing easy.
          </p>
        </section>

        {/* The Byproduct */}
        <section className="mb-10">
          <h2 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-4">
            The Byproduct
          </h2>
          <p className="text-foreground">
            Every response is a training signal. &ldquo;Still building&rdquo;
            and &ldquo;ran its course&rdquo; are outcome labels. &ldquo;Drifted
            but reconnecting&rdquo; is a leading indicator of re-engagement.
            This data feeds back into the matching model — captured at the
            moment it matters most.
          </p>
        </section>

        {/* Where This Leads */}
        <section className="mb-10">
          <h2 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-4">
            Where This Leads
          </h2>
          <p className="text-foreground">
            The same pattern applies beyond romantic matches. Friend matches,
            mentor matches, collaborator matches — all have the same drift
            dynamic. This flow is a wedge into a broader relationship-tending
            product line.
          </p>
        </section>

        {/* Signoff */}
        <p className="font-serif italic text-muted mt-16">— Justin</p>
      </article>
    </div>
  );
}
