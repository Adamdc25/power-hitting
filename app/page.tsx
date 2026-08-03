export default function Home() {
  return (
    <main className="bg-bg text-ink font-display min-h-screen flex items-center">
      <div className="mx-auto max-w-[720px] px-4">
        <h1 className="text-4xl font-800 mb-4">Julian Wood Power Hitting</h1>
        <p className="text-base text-muted mb-8">
          Cricket has never taught batsmen how to generate force. Baseball has done nothing else for a century.
        </p>
        <a href="/system" className="text-ink font-600 underline hover:text-primary transition-colors">
          View the system →
        </a>
      </div>
    </main>
  );
}
