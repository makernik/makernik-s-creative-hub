import { Link } from "react-router-dom";
import PolicyLayout from "@/components/layout/PolicyLayout";

const Privacy = () => (
  <PolicyLayout>
    <h1 className="type-display text-balance">Privacy Policy</h1>
    <p className="type-body-lg mt-mk-4 max-w-[65ch] text-foreground">
      <strong>Last updated: December 26, 2026</strong>
    </p>
    <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
      This privacy policy explains how MakerNik handles information when you visit hello.makernik.com, the
      MakerNik portfolio site. makernik.com redirects to this site.
    </p>
    <p className="type-body mt-mk-3 max-w-[65ch] text-muted-foreground">MakerNik is run by Nik Chaphalkar.</p>

    <section aria-labelledby="privacy-collect" className="mt-mk-6">
      <h2 id="privacy-collect" className="type-h1 text-balance">
        Information we collect
      </h2>
      <div className="type-body mt-mk-4 max-w-[65ch] space-y-mk-3 text-muted-foreground">
        <p>The site does not ask you for personal information. It has no sign-up form, no account, and no contact form.</p>
        <p>The site does not use analytics or advertising trackers, and it does not set cookies.</p>
        <p>
          If you email us, we receive your email address and whatever you include in your message. We use it to
          reply to you and to handle your request.
        </p>
      </div>
    </section>

    <section aria-labelledby="privacy-hosting" className="mt-mk-6">
      <h2 id="privacy-hosting" className="type-h1 text-balance">
        Hosting
      </h2>
      <div className="type-body mt-mk-4 max-w-[65ch] space-y-mk-3 text-muted-foreground">
        <p>
          The site is hosted by GitHub Pages. Like any web host, GitHub receives technical information when your
          browser requests a page, such as your IP address, browser type, and the page requested. GitHub handles
          that information under its own privacy statement.
        </p>
        <p>
          The fonts on the site are stored on the site itself, so your browser does not load them from another
          company.
        </p>
      </div>
    </section>

    <section aria-labelledby="privacy-links" className="mt-mk-6">
      <h2 id="privacy-links" className="type-h1 text-balance">
        Links to other sites
      </h2>
      <div className="type-body mt-mk-4 max-w-[65ch] space-y-mk-3 text-muted-foreground">
        <p>
          The site links to other sites and apps, including GitHub, LinkedIn, X, MazeMaker, and Hidelog. Those
          sites have their own privacy practices.
        </p>
        <ul className="list-disc space-y-mk-2 pl-mk-4">
          <li>
            <strong>MazeMaker</strong> (maze.makernik.com) saves your chosen level and maze style in your browser
            so they are remembered on your next visit. That choice stays in your browser.
          </li>
          <li>
            <strong>Hidelog</strong> (hidelog.lovable.app) is a separate app with its own data practices. If you
            have a question about Hidelog, email us.
          </li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="privacy-apps" className="mt-mk-6">
      <h2 id="privacy-apps" className="type-h1 text-balance">
        Coin Drop and Standing Kit
      </h2>
      <ul className="type-body mt-mk-4 max-w-[65ch] list-disc space-y-mk-2 pl-mk-4 text-muted-foreground">
        <li>
          <strong>Coin Drop</strong>, the Android game, has its own privacy policy:{" "}
          <Link to="/coin-drop/privacy" className="link-copper focus-ring">
            https://hello.makernik.com/coin-drop/privacy
          </Link>
        </li>
        <li>
          <strong>Standing Kit</strong> has its own privacy policy:{" "}
          <a href="https://standingkit.com/privacy" className="link-copper focus-ring">
            https://standingkit.com/privacy
          </a>
        </li>
      </ul>
    </section>

    <section aria-labelledby="privacy-children" className="mt-mk-6">
      <h2 id="privacy-children" className="type-h1 text-balance">
        Children
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        The site is not directed at children, and it does not knowingly collect personal information from
        children.
      </p>
    </section>

    <section aria-labelledby="privacy-changes" className="mt-mk-6">
      <h2 id="privacy-changes" className="type-h1 text-balance">
        Changes
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        If this policy changes, the updated version will be posted on this page with a new "Last updated" date.
      </p>
    </section>

    <section aria-labelledby="privacy-contact" className="mt-mk-6">
      <h2 id="privacy-contact" className="type-h1 text-balance">
        Contact
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        For privacy questions, email{" "}
        <a href="mailto:hello@makernik.com" className="link-copper focus-ring">
          hello@makernik.com
        </a>
        .
      </p>
    </section>
  </PolicyLayout>
);

export default Privacy;
