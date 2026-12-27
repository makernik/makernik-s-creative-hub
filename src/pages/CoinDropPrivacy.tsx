import PolicyLayout from "@/components/layout/PolicyLayout";

const CoinDropPrivacy = () => (
  <PolicyLayout>
    <h1 className="type-display text-balance">Coin Drop Privacy Policy</h1>
    <p className="type-body-lg mt-mk-4 max-w-[65ch] text-foreground">
      <strong>Last updated: December 26, 2026</strong>
    </p>
    <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
      This privacy policy applies to Coin Drop, an Android game made by MakerNik. MakerNik is run by Nik
      Chaphalkar.
    </p>

    <section aria-labelledby="coin-drop-summary" className="mt-mk-6">
      <h2 id="coin-drop-summary" className="type-h1 text-balance">
        Summary
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        Coin Drop does not collect or share your personal information. It works offline, has no ads, has no
        in-app purchases, and does not need an account.
      </p>
    </section>

    <section aria-labelledby="coin-drop-device" className="mt-mk-6">
      <h2 id="coin-drop-device" className="type-h1 text-balance">
        Information the game stores on your device
      </h2>
      <div className="type-body mt-mk-4 max-w-[65ch] space-y-mk-3 text-muted-foreground">
        <p>
          Coin Drop saves your game progress and settings on your device, in the game's own storage. This
          includes things like your stars, unlocked levels and machines, personal bests, collected prizes, and
          your sound, haptics, and reminder settings.
        </p>
        <p>
          This information stays on your device. The game does not send it to MakerNik or to anyone else.
        </p>
      </div>
    </section>

    <section aria-labelledby="coin-drop-permissions" className="mt-mk-6">
      <h2 id="coin-drop-permissions" className="type-h1 text-balance">
        Permissions
      </h2>
      <ul className="type-body mt-mk-4 max-w-[65ch] list-disc space-y-mk-2 pl-mk-4 text-muted-foreground">
        <li>
          <strong>Vibrate.</strong> Coin Drop uses vibration for short haptic feedback when you drop a coin and
          when you win one. You can turn haptics off in Settings.
        </li>
        <li>
          <strong>Internet.</strong> Coin Drop does not have permission to use the internet.
        </li>
      </ul>
    </section>

    <section aria-labelledby="coin-drop-tools" className="mt-mk-6">
      <h2 id="coin-drop-tools" className="type-h1 text-balance">
        Developer tools
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        Development builds include a performance overlay for testing. If it is turned on and a recording is
        made, the recording is saved on the device and a summary can be copied to the clipboard. The summary
        includes the device model and Android version. It is not uploaded anywhere.
      </p>
    </section>

    <section aria-labelledby="coin-drop-purchases" className="mt-mk-6">
      <h2 id="coin-drop-purchases" className="type-h1 text-balance">
        Purchases
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        Coin Drop is a paid game on Google Play. Google handles the purchase and payment. MakerNik does not
        receive your payment card details from the game.
      </p>
    </section>

    <section aria-labelledby="coin-drop-sharing" className="mt-mk-6">
      <h2 id="coin-drop-sharing" className="type-h1 text-balance">
        Sharing
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        Coin Drop does not share user data with third parties. It contains no advertising, analytics, or
        tracking services.
      </p>
    </section>

    <section aria-labelledby="coin-drop-retention" className="mt-mk-6">
      <h2 id="coin-drop-retention" className="type-h1 text-balance">
        Retention and deletion
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        Game progress and settings stay on your device until you clear the game's storage or uninstall the
        game. Because MakerNik does not collect your data, there is nothing held by MakerNik to delete.
      </p>
    </section>

    <section aria-labelledby="coin-drop-children" className="mt-mk-6">
      <h2 id="coin-drop-children" className="type-h1 text-balance">
        Children
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        Coin Drop does not collect personal information from anyone, including children.
      </p>
    </section>

    <section aria-labelledby="coin-drop-changes" className="mt-mk-6">
      <h2 id="coin-drop-changes" className="type-h1 text-balance">
        Changes
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        If this policy changes, the updated version will be posted on this page with a new "Last updated" date.
      </p>
    </section>

    <section aria-labelledby="coin-drop-contact" className="mt-mk-6">
      <h2 id="coin-drop-contact" className="type-h1 text-balance">
        Contact
      </h2>
      <p className="type-body mt-mk-4 max-w-[65ch] text-muted-foreground">
        For privacy questions about Coin Drop, email{" "}
        <a href="mailto:hello@makernik.com" className="link-copper focus-ring">
          hello@makernik.com
        </a>
        .
      </p>
    </section>
  </PolicyLayout>
);

export default CoinDropPrivacy;
