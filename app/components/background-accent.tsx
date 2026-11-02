const accents: Record<string, { src: string; width: number; height: number }> =
  {
    skills: { src: "/decor/pixel-sword-book.webp", width: 480, height: 359 },
    experience: { src: "/decor/pixel-crown.webp", width: 320, height: 240 },
    contact: { src: "/decor/pixel-cursors.webp", width: 480, height: 240 },
  };

export function BackgroundAccent({ section }: { section: string }) {
  const asset = accents[section];
  if (!asset) return null;

  return (
    <span
      className={`background-accent background-accent--${section}`}
      aria-hidden="true"
    >
      <img
        src={asset.src}
        width={asset.width}
        height={asset.height}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </span>
  );
}
