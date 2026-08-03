interface ImagePlaceholderProps {
  label: string;
  width: number;
  height: number;
  className?: string;
}

export function ImagePlaceholder({ label, width, height, className = "" }: ImagePlaceholderProps) {
  const aspectRatio = width / height;

  return (
    <div
      className={`bg-surface border border-line rounded-[4px] flex items-center justify-center ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div className="text-center">
        <div className="mono-label text-muted text-nowrap px-4">
          [ IMAGE — {label} · {width}×{height} ]
        </div>
      </div>
    </div>
  );
}
