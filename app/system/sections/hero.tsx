"use client";

import { Motion } from "../motion";
import { ImagePlaceholder } from "../image-placeholder";

export function HeroSection() {
  return (
    <Motion>
      <section
        className="w-screen -mx-[50vw] relative px-[50vw] bg-bg"
        style={{
          height: "clamp(70vh, 75vh, 85vh)",
        }}
        data-section="01"
      >
        <div className="absolute inset-0 w-full h-full -mx-[50vw] overflow-hidden">
          <ImagePlaceholder
            label="Julian coaching, landscape"
            width={2000}
            height={1125}
            className="w-full h-full rounded-none object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to top, rgba(12,13,15,.92), rgba(12,13,15,0))",
            }}
          />
        </div>

        <div className="relative max-w-full px-4 sm:px-6 h-full flex items-end">
          <div className="pb-20 sm:pb-32 max-w-[720px]">
            <h1 className="mb-8 text-app-text">POWER IS A SEQUENCE.</h1>
            <p className="lead mb-8 text-app-text">
              Every swing loses power somewhere in the order your body fires. This shows you where yours goes, and how to stop it.
            </p>
            <button className="mb-4 inline-block rounded px-6 py-3 bg-app-primary text-app-bg hover:opacity-90 transition-opacity">
              GET PART ONE — R449
            </button>
            <div className="mono-label text-app-muted">
              [X] MODULES · ONLINE · INSTANT ACCESS
            </div>
          </div>
        </div>
      </section>
    </Motion>
  );
}
