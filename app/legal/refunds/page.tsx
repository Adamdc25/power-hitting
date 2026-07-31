import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refunds Policy",
  robots: { index: false },
};

export default function RefundsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-800">Refunds Policy</h1>
      <p className="text-muted font-400">[CONTENT TO BE SUPPLIED]</p>
    </div>
  );
}
