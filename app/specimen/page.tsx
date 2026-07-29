export default function Specimen() {
  const colors = [
    { name: "bg", hex: "#FFFFFF" },
    { name: "surface", hex: "#F4F4F5" },
    { name: "ink", hex: "#0E1012" },
    { name: "muted", hex: "#5A6067" },
    { name: "primary", hex: "#C8102E" },
    { name: "primary-fg", hex: "#FFFFFF" },
    { name: "accent", hex: "#1B5FBF" },
    { name: "line", hex: "#DCDDE0" },
    { name: "line-strong", hex: "#8E9297" },
    { name: "danger", hex: "#B45309" },
  ];

  return (
    <div className="p-12 bg-bg text-ink font-display">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Colours */}
        <section>
          <h1 className="text-3xl font-800 mb-8">Colours</h1>
          <div className="grid grid-cols-5 gap-6">
            {colors.map((color) => (
              <div key={color.name} className="flex flex-col gap-3">
                <div
                  className="w-full aspect-square rounded-sm border border-line"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="space-y-1">
                  <p className="text-sm font-600">{color.name}</p>
                  <p className="text-xs text-muted font-mono">{color.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Archivo */}
        <section>
          <h2 className="text-3xl font-800 mb-8">Archivo</h2>
          <div className="space-y-8">
            <div>
              <p className="text-xs text-muted mb-2 uppercase tracking-wide">
                Weight 400 – Body
              </p>
              <p className="text-base font-400">
                The quick brown fox jumps over the lazy dog
              </p>
            </div>
            <div>
              <p className="text-xs text-muted mb-2 uppercase tracking-wide">
                Weight 600 – Heading
              </p>
              <p className="text-xl font-600">
                The quick brown fox jumps over the lazy dog
              </p>
            </div>
            <div>
              <p className="text-xs text-muted mb-2 uppercase tracking-wide">
                Weight 800 – Display
              </p>
              <p className="text-3xl font-800">
                The quick brown fox jumps over the lazy dog
              </p>
            </div>
          </div>
        </section>

        {/* IBM Plex Mono */}
        <section>
          <h2 className="text-3xl font-800 mb-8">IBM Plex Mono</h2>
          <div className="space-y-6">
            <div>
              <p className="text-xs text-muted mb-4 uppercase tracking-wide">
                Tabular figures alignment
              </p>
              <p className="font-mono text-lg leading-relaxed">
                0123456789
              </p>
              <p className="font-mono text-lg leading-relaxed">
                0123456789
              </p>
            </div>

            <div>
              <p className="text-xs text-muted mb-4 uppercase tracking-wide">
                Section number
              </p>
              <p className="font-mono text-lg font-600">01 /</p>
            </div>
          </div>
        </section>

        {/* Primary Button */}
        <section>
          <h2 className="text-3xl font-800 mb-8">Buttons</h2>
          <button
            className="px-6 py-3 bg-primary text-primary-fg rounded font-600 hover:opacity-90 transition-opacity"
            style={{
              backgroundColor: "#C8102E",
              color: "#FFFFFF",
            }}
          >
            Primary Button
          </button>
        </section>
      </div>
    </div>
  );
}
