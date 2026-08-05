"use client";

import { Motion } from "../motion";
import { ImagePlaceholder } from "../image-placeholder";

export function HeroSection() {
  return (
    <Motion>
      <section id="section-01" className="relative h-[70vh] md:h-[85vh] overflow-hidden bg-bg" data-section="01">
        {/* Background image */}
        <div className="absolute inset-0 w-full h-full">
          <ImagePlaceholder
            label="Julian coaching, landscape"
            width={2000}
            height={1125}
            className="w-full h-full object-cover rounded-none"
          />
        </div>

        {/* Scrim overlay */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: "linear-gradient(to top, rgba(12, 13, 15, 0.92), rgba(12, 13, 15, 0))",
          }}
        />

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col justify-end pb-20 sm:pb-32">
          <div className="max-w-[720px] mx-auto px-4 sm:px-6 w-full">
            <h1 className="mb-8">POWER IS A SEQUENCE.</h1>
            <p className="lead mb-8">
              Every swing loses power somewhere in the order your body fires. This shows you where yours goes, and how to stop it.
            </p>
            <button className="mb-4 inline-block rounded px-6 py-3 bg-primary text-primary-fg font-600 hover:opacity-90 transition-opacity">
              Get the System — R1499
            </button>
            <div className="mono-label text-muted">
              6 MODULES · ONLINE · INSTANT ACCESS
            </div>
          </div>
        </div>
      </section>
    </Motion>
  );
}
