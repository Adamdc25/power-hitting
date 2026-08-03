export function FooterSection() {
  return (
    <section className="mb-0 first:mt-0 last:mb-0 scroll-mt-16">
      <div className="border-t border-line mb-6"></div>
      <div className="mono-label text-muted mb-6">
        15
        <span className="ml-2">/</span>
      </div>
      <footer className="pt-8">
        <div className="mb-8">
          <p className="mb-2">[COMPANY NAME]</p>
          <p>Registration: [REGISTRATION NUMBER]</p>
        </div>

        <div className="mb-8">
          <nav className="flex flex-wrap gap-4">
            <a href="/terms">
              Terms
            </a>
            <span className="text-muted">·</span>
            <a href="/privacy">
              Privacy
            </a>
            <span className="text-muted">·</span>
            <a href="/cookies">
              Cookies
            </a>
            <span className="text-muted">·</span>
            <a href="/refunds">
              Refunds
            </a>
            <span className="text-muted">·</span>
            <a href="/disclaimer">
              Disclaimer
            </a>
          </nav>
        </div>

        <div>
          <a href="https://twitter.com/jwpowerhitting">
            @jwpowerhitting
          </a>
        </div>
      </footer>
    </section>
  );
}
