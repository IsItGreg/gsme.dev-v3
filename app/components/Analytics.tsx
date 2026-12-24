import Script from "next/script";

const collector = process.env.NEXT_PUBLIC_GSME_COLLECTOR;

// The Pages workflow supplies the public collector URL at build time.
export function Analytics() {
  if (!collector || process.env.NODE_ENV !== "production") return null;
  return (
    <Script
      src="/gsme.js"
      data-collector={collector}
      strategy="afterInteractive"
    />
  );
}

export function PrivacyControls() {
  if (!collector || process.env.NODE_ENV !== "production") return null;
  return (
    <details className="mx-auto max-w-2xl px-5 py-8 text-sm leading-6 text-stone-800">
      <summary className="cursor-pointer text-center font-semibold">
        Privacy &amp; analytics
      </summary>
      <div className="mt-4 space-y-3">
        <p>
          I count visits and selected link clicks to improve this portfolio. I
          skip analytics if you opt out or your browser sends Global Privacy
          Control. Otherwise, Cloudflare checks your approximate location. I
          only count visits that resolve to one of the 50 US states.
        </p>
        <p>
          This site saves a random ID in your browser to recognize repeat visits
          for up to 90 days. I replace expired IDs on the next eligible visit.
          My private dashboard groups visit times, broad referral sources and
          selected project and contact clicks under a derived ID. It does not
          identify you by name. I remove activity after 90 days at the next
          daily cleanup. Cloudflare processes requests and keeps database
          recovery history. GitHub Pages also records IP addresses for security.
        </p>
        <p>
          Opting out saves a preference here and clears the ID. To delete
          activity for the current ID, choose deletion before opting out or
          clearing site data. I cannot look up previous IDs from this browser
          once they have been cleared or replaced.
        </p>
        <div className="flex flex-wrap gap-4 [&_button]:underline">
          <button type="button" data-gsme-control="forget">
            Delete my history and opt out
          </button>
          <button type="button" data-gsme-control="off">
            Opt out
          </button>
          <button type="button" data-gsme-control="on">
            Allow if eligible
          </button>
        </div>
        <p role="status" data-gsme-status="">
          Analytics controls require the site script to load.
        </p>
        <p>
          Questions?{" "}
          <a href="mailto:hello@gsme.dev" className="underline">
            Email Greg
          </a>
          .
        </p>
      </div>
    </details>
  );
}
