const ContactSection = () => {
  return (
    <section
      id="contact"
      tabIndex={-1}
      className="scroll-mt-24 border-t border-border px-mk-3 py-section md:px-mk-5 md:py-section-lg"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="type-display max-w-[14ch] text-balance">Hire me</h2>
        <p className="type-body-lg mt-mk-4 max-w-[65ch] text-muted-foreground">
          Have a project idea, collaboration opportunity, or just want to chat about making things? I'd love to hear from you.
        </p>
        <a
          href="mailto:makernik27@gmail.com"
          className="link-copper focus-ring type-h2 mt-mk-5 inline-flex min-h-mk-6 items-center"
        >
          makernik27@gmail.com
        </a>
      </div>
    </section>
  );
};

export default ContactSection;
