import type { ComponentType, SVGProps } from "react";

export interface SocialLink {
  /** A Lucide icon or any SVG component that takes className and aria-hidden. */
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  href: string;
}
