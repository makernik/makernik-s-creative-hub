import { skills } from "@/data";

const AboutSection = () => {
  return (
    <section id="about" tabIndex={-1} className="scroll-mt-24 border-t border-border px-mk-3 py-section md:px-mk-5 md:py-section-lg">
      <div className="mx-auto grid max-w-6xl gap-mk-6 lg:grid-cols-[minmax(0,65ch)_minmax(16rem,22rem)] lg:gap-mk-7">
        <div>
          <h2 className="type-h1 text-balance">
            The Maker Behind the Projects
          </h2>
          <div className="type-body mt-mk-5 space-y-mk-3 text-muted-foreground">
            <p>
              I'm a maker at heart—someone who finds joy in building things, whether that's writing code or working with my hands. My workshop is both a terminal and a workbench.
            </p>
            <p>
              With a background in software engineering and a passion for hardware, I create projects that span the digital-physical divide. Every project is a chance to explore new technologies, solve interesting problems, and craft something meaningful.
            </p>
            <p>
              When I'm not building, I'm tending bonsai trees. The slow, careful work of pruning and shaping mirrors systems thinking—small, intentional changes that compound into resilient, elegant forms.
            </p>
          </div>
        </div>

        <dl className="border-t border-border lg:mt-mk-3">
          {skills.map((skill) => (
            <div key={skill.title} className="border-b border-border py-mk-3">
              <dt className="type-h3 flex items-center gap-mk-2 text-foreground">
                <skill.icon className="h-4 w-4 text-accent" aria-hidden="true" />
                {skill.title}
              </dt>
              <dd className="type-small mt-mk-2 text-muted-foreground">{skill.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default AboutSection;
