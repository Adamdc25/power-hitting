export function FooterSection() {
  return (
    <section className="mb-32 first:mt-0 last:mb-0 scroll-mt-16">
      <div className="mb-6 text-sm font-mono text-muted">
        12
        <span className="ml-2">/</span>
      </div>
      <div className="border-t border-line pt-8 mt-16">
        <div className="mb-8 text-sm text-muted">
          <p className="mb-2">[COMPANY NAME]</p>
          <p>Registration: [REGISTRATION NUMBER]</p>
        </div>

        <div className="mb-8 text-sm">
          <nav className="flex flex-wrap gap-4">
            <a href="/terms" className="text-ink hover:text-primary transition-colors">
              Terms
            </a>
            <span className="text-muted">·</span>
            <a href="/privacy" className="text-ink hover:text-primary transition-colors">
              Privacy
            </a>
            <span className="text-muted">·</span>
            <a href="/cookies" className="text-ink hover:text-primary transition-colors">
              Cookies
            </a>
            <span className="text-muted">·</span>
            <a href="/refunds" className="text-ink hover:text-primary transition-colors">
              Refunds
            </a>
            <span className="text-muted">·</span>
            <a href="/disclaimer" className="text-ink hover:text-primary transition-colors">
              Disclaimer
            </a>
          </nav>
        </div>

        <div className="text-sm">
          <a
            href="https://twitter.com/jwpowerhitting"
            className="text-ink hover:text-primary transition-colors"
          >
            @jwpowerhitting
          </a>
        </div>
      </div>
    </section>
  );
}
