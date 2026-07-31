import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  robots: { index: false },
};

export default function TermsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-800">Terms of Service</h1>
      <p className="text-muted font-400">[CONTENT TO BE SUPPLIED]</p>
    </div>
  );
}
