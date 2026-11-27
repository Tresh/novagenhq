import { MOMENTS } from "@/content/nova-gen";
import { cn } from "@/lib/utils";

/**
 * Compact community photo gallery sized proportionally across desktop and mobile.
 */
export function MomentGallery({ className }: { className?: string }) {
  return (
    <div className={cn("mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {MOMENTS.map((item) => (
        <figure key={item.src} className="overflow-hidden rounded-xl border border-line bg-forest">
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            className="h-52 w-full object-cover sm:h-56"
            loading="lazy"
            decoding="async"
          />
        </figure>
      ))}
    </div>
  );
}
