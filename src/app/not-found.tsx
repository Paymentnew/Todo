import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="bg-background text-foreground flex min-h-screen items-center justify-center px-4 py-8">
      <section aria-labelledby="not-found-title" className="w-full max-w-sm text-center">
        <h1 className="font-heading text-2xl font-semibold" id="not-found-title">
          Page not found
        </h1>
        <p className="text-muted-foreground mt-3">The page you requested does not exist.</p>
        <Link
          className="rounded-control bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring mt-6 inline-flex min-h-11 items-center px-5 font-medium transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          href="/"
        >
          Go to calculator
        </Link>
      </section>
    </main>
  );
}
