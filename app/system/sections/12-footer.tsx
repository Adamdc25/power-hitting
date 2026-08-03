export function FooterSection() {
  return (
    <footer className="w-screen -mx-[50vw] relative px-[50vw] bg-bg">
      <div className="max-w-full px-4 sm:px-6">
        <div className="pt-20 sm:pt-32 pb-20 sm:pb-32 max-w-[720px] mx-auto">
          <div className="border-t border-line pt-8 mt-0">
            <div className="mb-8 text-sm text-muted">
              <p className="mb-2">[COMPANY NAME]</p>
              <p>Registration: [REGISTRATION NUMBER]</p>
            </div>

            <div className="mb-8 text-sm">
              <nav className="flex flex-wrap gap-4">
                <a href="/legal/terms" className="text-ink hover:underline transition-colors">
                  Terms
                </a>
                <span className="text-muted">·</span>
                <a href="/legal/privacy" className="text-ink hover:underline transition-colors">
                  Privacy
                </a>
                <span className="text-muted">·</span>
                <a href="/legal/cookies" className="text-ink hover:underline transition-colors">
                  Cookies
                </a>
                <span className="text-muted">·</span>
                <a href="/legal/refunds" className="text-ink hover:underline transition-colors">
                  Refunds
                </a>
                <span className="text-muted">·</span>
                <a href="/legal/disclaimer" className="text-ink hover:underline transition-colors">
                  Disclaimer
                </a>
              </nav>
            </div>

            <div className="text-sm">
              <a
                href="https://twitter.com/jwpowerhitting"
                className="text-ink hover:underline transition-colors"
              >
                @jwpowerhitting
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
