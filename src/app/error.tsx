'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="bg-background text-foreground flex min-h-screen items-center justify-center px-4 py-8">
      <section aria-labelledby="error-title" className="w-full max-w-sm text-center">
        <h1 className="font-heading text-2xl font-semibold" id="error-title">
          Something went wrong
        </h1>
        <p className="text-muted-foreground mt-3">The calculator could not be displayed.</p>
        <button
          className="rounded-control bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring mt-6 min-h-11 px-5 font-medium transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          onClick={reset}
          type="button"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
