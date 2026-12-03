import type { Workshop } from "../../data/workshops";
import { assetUrl } from "../../lib/assetUrl";

/**
 * Shows the first approved photo. When a session has no photo yet, it shows a
 * plain date tile instead of a placeholder, so nothing implies a photo exists.
 */
export function WorkshopPhoto({
  workshop,
  className = "",
  eager = false,
}: {
  workshop: Pick<Workshop, "title" | "images" | "dateLabel" | "deliveryLabel">;
  className?: string;
  eager?: boolean;
}) {
  const img = workshop.images[0];
  if (img) {
    return (
      <figure className={className}>
        <img
          src={assetUrl(img.src)}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-[50%_60%]"
        />
        {img.caption && <figcaption className="sr-only">{img.caption}</figcaption>}
      </figure>
    );
  }
  return (
    <div className={`grid place-items-center bg-surface-2 text-center ${className}`}>
      <div className="px-4">
        <div className="font-display text-lg font-semibold tracking-tight text-foreground/80">{workshop.dateLabel}</div>
        <div className="mt-1 text-xs text-muted-foreground">{workshop.deliveryLabel}</div>
      </div>
    </div>
  );
}
