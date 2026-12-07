import Image from "next/image";
import type { ReactNode } from "react";

import { images, type ImageKey } from "@/content/images";

type PhotoProps = {
  name: ImageKey;
  /** `sizes` hint for responsive loading. */
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Fills its positioned parent (use inside `relative` containers with a set aspect ratio or height). */
export function PhotoFill({ name, sizes, priority, className = "object-cover" }: PhotoProps) {
  const img = images[name];
  return <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} className={className} />;
}

/**
 * Rounded squircle photo frame with hairline ring and soft elevation; `overlay` renders on top
 * (e.g. a frosted card) and `aspect` sets the frame's aspect-ratio utility.
 */
export function PhotoFrame({
  name,
  sizes,
  priority,
  aspect = "aspect-[4/3]",
  radius = "rounded-4xl",
  overlay,
  className = "",
}: PhotoProps & { aspect?: string; radius?: string; overlay?: ReactNode }) {
  return (
    <div className={`relative isolate overflow-hidden bg-surface-sunken shadow-lg ring-1 ring-line squircle ${radius} ${aspect} ${className}`}>
      <PhotoFill name={name} sizes={sizes} priority={priority} className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]" />
      {overlay}
    </div>
  );
}

/** Frosted-glass card for use over photos (light surface regardless of the band theme). */
export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div data-cg-theme="xlight" className={`rounded-3xl bg-surface/75 p-5 shadow-lg ring-1 ring-line/70 backdrop-blur-md squircle ${className}`}>
      {children}
    </div>
  );
}
