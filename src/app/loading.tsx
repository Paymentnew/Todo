import { calculatorKeys } from '@/lib/calculator-keys';

export default function Loading() {
  return (
    <main className="bg-background flex min-h-screen items-center justify-center px-4 py-8">
      <section aria-label="Loading calculator" className="w-full max-w-sm">
        <div className="rounded-control bg-muted mb-5 h-8 animate-pulse" />
        <div className="rounded-container border-border bg-card border p-6">
          <div className="rounded-control bg-muted mb-5 h-28 animate-pulse" />
          <div className="grid grid-cols-4 gap-3">
            {calculatorKeys.map((key) => (
              <div
                aria-hidden="true"
                className={`rounded-control bg-muted h-14 animate-pulse ${key.layout === 'wide' ? 'col-span-2' : ''} ${key.layout === 'tall' ? 'row-span-2' : ''}`}
                key={key.label}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
