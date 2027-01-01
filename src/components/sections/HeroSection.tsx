import { useState } from "react";
import { Link } from "react-router-dom";
import { featuredProject, projectPath } from "@/data";
import MazeField from "@/components/features/MazeField";

const primaryClass =
  "focus-ring type-ui inline-flex min-h-mk-6 w-full items-center justify-center bg-primary px-mk-4 text-primary-foreground transition-colors hover:bg-makernik-button-primary-hover active:bg-makernik-button-primary-pressed sm:w-auto";

function hostName(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

const HeroSection = () => {
  const [seed, setSeed] = useState(1);
  const project = featuredProject;

  if (!project) return null;

  return (
    <section aria-labelledby="maze-title" className="flex min-h-[calc(100svh-4rem)] flex-col md:min-h-[calc(100svh-5rem)]">
      <div data-jaali-fade="" className="maze-field relative flex min-h-[24rem] flex-1 flex-col border-y border-border">
        <div className="relative z-10 m-mk-3 max-w-md border border-border bg-makernik-surface-raised p-mk-4 md:absolute md:left-mk-5 md:top-mk-5 md:m-0 md:max-w-sm">
          <h1 id="maze-title" className="type-display text-balance">
            {project.title}
          </h1>
          <p className="type-body-lg mt-mk-4 text-foreground">{project.description}</p>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className={`${primaryClass} mt-mk-4`}>
              Make a maze
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        <div className="relative min-h-[14rem] flex-1 md:absolute md:inset-y-0 md:right-0 md:left-[24rem]">
          <MazeField seed={seed} />
        </div>
      </div>

      <div className="border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-mk-3 px-mk-3 py-mk-3 md:grid-cols-[repeat(4,minmax(0,1fr))_auto] md:items-end md:px-mk-5">
          <div className="border-t border-border pt-mk-2 md:border-t-0 md:pt-0">
            <p className="type-label text-foreground">Kind</p>
            <p className="type-small mt-mk-1 text-foreground">{project.tags[0] ?? project.category}</p>
          </div>
          <div className="border-t border-border pt-mk-2 md:border-t-0 md:pt-0">
            <p className="type-label text-foreground">Status</p>
            <p className="type-small mt-mk-1 capitalize text-foreground">{project.status}</p>
          </div>
          <div className="border-t border-border pt-mk-2 md:col-span-2 md:border-t-0 md:pt-0">
            <p className="type-label text-foreground">Sheet</p>
            <p className="type-small mt-mk-1 text-foreground">{project.summary}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-mk-3 gap-y-mk-2 border-t border-border pt-mk-2 md:border-t-0 md:pt-0">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="tap-target link-copper focus-ring type-ui"
              >
                {hostName(project.link)}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="tap-target link-copper focus-ring type-ui"
              >
                Source
                <span className="sr-only"> on GitHub (opens in a new tab)</span>
              </a>
            )}
            <Link to={projectPath(project)} className="link-copper focus-ring type-ui">
              Details
              <span className="sr-only"> about {project.title}</span>
            </Link>
            <button
              type="button"
              onClick={() => setSeed((value) => value + 1)}
              className="focus-ring type-ui inline-flex min-h-mk-6 items-center justify-center border border-input bg-background px-mk-3 text-foreground hover:border-makernik-link-hover-text hover:bg-makernik-button-secondary-hover active:bg-makernik-button-secondary-pressed"
            >
              Draw another
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
