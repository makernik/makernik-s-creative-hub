export type BuildAspect = "tall" | "square" | "wide";

export interface PhysicalBuild {
  id: string;
  /** Caption under the photograph. */
  caption: string;
  /**
   * Public path, for example "/images/builds/bench-lamp.jpg".
   * Leave null to keep the empty mount.
   */
  image: string | null;
  /** Required when image is set. */
  alt: string;
  aspect: BuildAspect;
}

/**
 * Physical builds. Replace a mount by setting `image` to a file in `public/images/builds/`
 * and writing a real `caption` and `alt`. Add or delete rows as needed.
 * Do not leave stock or sample photos in place of Nik's work.
 */
export const physicalBuilds: PhysicalBuild[] = [
  {
    id: "wax-seal-spoon-stand",
    caption: "Wax seal spoon: hand-hammered copper, with a wooden stand that holds it over a tea light.",
    image: "/images/builds/wax-seal-spoon-stand.jpg",
    alt: "Hand-hammered copper wax seal spoon resting on a wooden stand, with the bowl held over a small tea light holder.",
    aspect: "wide",
  },
  {
    id: "wax-seal-spoon-bowl",
    caption: "The hammered copper bowl.",
    image: "/images/builds/wax-seal-spoon-bowl.jpg",
    alt: "Close-up of the hammered copper bowl of the wax seal spoon, held by the wooden handle.",
    aspect: "tall",
  },
  {
    id: "wax-seal-spoon-rivet",
    caption: "The riveted joint to the wooden handle.",
    image: "/images/builds/wax-seal-spoon-rivet.jpg",
    alt: "Close-up of the riveted copper joint connecting the wax seal spoon bowl to the wooden handle.",
    aspect: "square",
  },
];
