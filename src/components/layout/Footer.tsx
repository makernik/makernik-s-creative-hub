import { socialLinks } from "@/data";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-mk-4 px-mk-3 py-mk-5 md:flex-row md:items-center md:justify-between md:px-mk-5">
        <p className="type-small text-muted-foreground">© {currentYear} makernik. Built with curiosity and caffeine.</p>
        <ul className="flex items-center gap-mk-2">
          {socialLinks.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex h-11 w-11 items-center justify-center border border-border text-foreground hover:border-makernik-link-hover-text hover:bg-makernik-surface-band"
                aria-label={`${social.label} (opens in a new tab)`}
              >
                <social.icon className="h-5 w-5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
