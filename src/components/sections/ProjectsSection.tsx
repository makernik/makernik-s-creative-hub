import { Link } from "react-router-dom";
import { otherProjects, projectPath, statusLabel } from "@/data";

const ProjectsSection = () => {
  return (
    <section id="apps" tabIndex={-1} className="scroll-mt-24 px-mk-3 py-section md:px-mk-5 md:py-section-lg">
      <div className="mx-auto max-w-6xl">
        <h2 className="type-h1 text-balance">Other apps and experiments</h2>
        <p className="type-body-lg mt-mk-3 max-w-[65ch] text-muted-foreground">Apps besides MazeMaker.</p>

        {otherProjects.length > 0 ? (
          <div className="mt-mk-5 border-b border-border">
            {otherProjects.map((project) => (
              <article
                key={project.title}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-mk-3 gap-y-mk-2 border-t border-border py-mk-4 md:gap-x-mk-4"
              >
                <p className="type-caption border border-border bg-background px-mk-2 py-mk-1 text-foreground">
                  {project.tags[0] ?? project.category}
                </p>
                <h3 className="type-h2">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap-target link-ink focus-ring"
                    >
                      {project.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                {project.status && <p className="type-small capitalize text-foreground">{statusLabel(project.status)}</p>}
                <p className="type-body col-start-2 max-w-[65ch] text-muted-foreground">{project.description}</p>
                <Link to={projectPath(project)} className="link-copper focus-ring type-ui col-start-3">
                  Details
                  <span className="sr-only"> about {project.title}</span>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p className="type-body mt-mk-5 text-muted-foreground">No other apps are listed yet.</p>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
