import type { ReactNode } from "react";

export default function LegalLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="min-h-full bg-bg text-ink font-display">
      <div className="p-8 md:p-12">
        <div className="max-w-[720px] mx-auto prose prose-invert">
          {children}
        </div>
      </div>
    </div>
  );
}
