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
          I count visits and selected link clicks to improve this portfolio.
          I estimate time in each section while this tab is visible, up to
          five minutes without input. The 30 seconds after an interaction
          count as active time. I save totals without keystrokes, pointer
          positions or recordings.
          I only measure traffic that Cloudflare locates in one of the 50 US
          states. A Global Privacy Control signal or an opt-out preference
          turns off measurement.
        </p>
        <p>
          This site saves a random ID in your browser to recognize repeat visits
          for up to 90 days. I replace expired IDs on the next eligible visit.
          My private dashboard groups visit times, referral categories and
          selected clicks under a derived ID. Cloudflare uses your IP address
          to estimate your city, state, metro area and time zone and identify
          your network provider and network number. I save those estimates
          with each pageview. I don’t save your IP address, coordinates or full
          referring URL in my analytics database.
        </p>
        <p>
          When Cloudflare serves this page, I also count successful page
          requests by day, city, state and referral category, even without
          JavaScript. Those totals have no browser IDs, so I can’t remove an
          individual visit from them. I remove analytics after 90 days at the
          next daily cleanup. Cloudflare processes requests and keeps database
          recovery history. Cloudflare may run separate performance measurements
          outside these controls. GitHub Pages records IP addresses for security.
        </p>
        <p>
          Opting out clears your ID and saves your choice in local storage and
          a preference cookie. The server needs that cookie or a Global
          Privacy Control signal to skip future requests. To delete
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
