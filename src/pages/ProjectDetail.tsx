import { Link, useParams } from "react-router-dom";
import { getProjectBySlug, hasRealImage } from "@/data";
import { usePageMeta } from "@/hooks/use-page-meta";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import NotFound from "@/pages/NotFound";

function hostName(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  usePageMeta(project ? `${project.title} | makernik` : undefined, project?.summary ?? project?.description);

  // Unknown slugs get the site's 404 page.
  if (!project) return <NotFound />;

  const kind = project.tags[0] ?? project.category;

  return (
    <div className="min-h-screen bg-background">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <article className="px-mk-3 py-section md:px-mk-5 md:py-section-lg">
          <div className="mx-auto max-w-6xl">
            <Link to="/#apps" className="link-copper focus-ring type-ui">
              Back to all apps
            </Link>

            <h1 className="type-display mt-mk-5 text-balance">{project.title}</h1>
            <p className="type-body-lg mt-mk-4 max-w-[65ch] text-foreground">{project.description}</p>

            <dl className="mt-mk-5 grid gap-mk-3 border-y border-border bg-secondary px-mk-3 py-mk-3 md:grid-cols-[repeat(4,minmax(0,1fr))_auto] md:items-end">
              <div>
                <dt className="type-label text-foreground">Kind</dt>
                <dd className="type-small mt-mk-1 text-foreground">{kind}</dd>
              </div>
              {project.status && (
                <div>
                  <dt className="type-label text-foreground">Status</dt>
                  <dd className="type-small mt-mk-1 capitalize text-foreground">{project.status}</dd>
                </div>
              )}
              {project.summary && (
                <div className="md:col-span-2">
                  <dt className="type-label text-foreground">Sheet</dt>
                  <dd className="type-small mt-mk-1 text-foreground">{project.summary}</dd>
                </div>
              )}
              {(project.link || project.github) && (
                <div className="flex flex-wrap items-center gap-x-mk-3 gap-y-mk-2">
                  <dt className="sr-only">Links</dt>
                  {project.link && (
                    <dd>
                      <a href={project.link} className="link-copper focus-ring type-ui">
                        {hostName(project.link)}
                        <span className="sr-only"> (live {project.title})</span>
                      </a>
                    </dd>
                  )}
                  {project.github && (
                    <dd>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-copper focus-ring type-ui"
                      >
                        Source
                        <span className="sr-only"> for {project.title} on GitHub (opens in a new tab)</span>
                      </a>
                    </dd>
                  )}
                </div>
              )}
            </dl>

            {hasRealImage(project) && (
              <figure className="mt-mk-6">
                <img
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  className="w-full border border-border"
                />
              </figure>
            )}

            {project.details && project.details.length > 0 && (
              <section aria-labelledby="project-about" className="mt-mk-6">
                <h2 id="project-about" className="type-h1 text-balance">
                  About {project.title}
                </h2>
                <div className="type-body mt-mk-4 max-w-[65ch] space-y-mk-3 text-muted-foreground">
                  {project.details.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;
