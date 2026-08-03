"use client";

import { Motion } from "../motion";
import { ImagePlaceholder } from "../image-placeholder";

export function HeroSection() {
  return (
    <Motion>
      <section className="w-screen -mx-[50vw] relative px-[50vw] bg-bg" data-section="01">
        <div className="w-full h-auto flex items-center justify-center mb-0 -mx-4 sm:-mx-6">
          <ImagePlaceholder
            label="Julian coaching, landscape"
            width={2000}
            height={1125}
            className="w-full h-auto rounded-none"
          />
        </div>
        <div className="max-w-full px-4 sm:px-6">
          <div className="pt-20 sm:pt-32 pb-20 sm:pb-32 max-w-[720px] mx-auto">
            <h1 className="mb-8">POWER IS A SEQUENCE.</h1>
            <p className="lead mb-8">
              Every swing loses power somewhere in the order your body fires. This shows you where yours goes, and how to stop it.
            </p>
            <button className="mb-4 inline-block rounded px-6 py-3 bg-primary text-primary-fg font-600 hover:opacity-90 transition-opacity">
              GET PART ONE — R449
            </button>
            <div className="mono-label text-muted">
              [X] MODULES · ONLINE · INSTANT ACCESS
            </div>
          </div>
        </div>
      </section>
    </Motion>
  );
}
