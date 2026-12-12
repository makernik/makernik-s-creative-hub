import { physicalBuilds, type BuildAspect } from "@/data";

const aspectClass: Record<BuildAspect, string> = {
  tall: "aspect-[3/4]",
  square: "aspect-square",
  wide: "aspect-[5/4]",
};

const BuildsSection = () => {
  return (
    <section
      id="builds"
      tabIndex={-1}
      className="scroll-mt-24 border-t border-border px-mk-3 py-section md:px-mk-5 md:py-section-lg"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="type-h1 text-balance">Physical builds</h2>
        <p className="type-body-lg mt-mk-3 max-w-[65ch] text-muted-foreground">
          Photographs of physical builds will sit in these mounts. The drawer is empty until the pictures are added.
        </p>

        <div className="mt-mk-6 grid grid-cols-1 items-start gap-mk-5 sm:grid-cols-2 lg:grid-cols-3">
          {physicalBuilds.map((build) => (
            <figure key={build.id}>
              {build.image ? (
                <img src={build.image} alt={build.alt} className={`${aspectClass[build.aspect]} w-full object-cover`} />
              ) : (
                <div
                  className={`${aspectClass[build.aspect]} flex items-center justify-center border border-dashed border-input bg-background`}
                >
                  <span className="type-h3 text-foreground">Photo needed</span>
                </div>
              )}
              <figcaption className="type-small mt-mk-2 text-muted-foreground">{build.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuildsSection;
