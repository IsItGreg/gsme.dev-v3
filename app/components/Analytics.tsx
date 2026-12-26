import Script from "next/script";

const collector = process.env.NEXT_PUBLIC_GSME_COLLECTOR;

// The Pages workflow supplies the public collector URL at build time.
export function Analytics() {
  if (!collector || process.env.NODE_ENV !== "production") return null;
  return (
    <Script
      src="/gsme.js?v=2"
      data-collector={collector}
      strategy="afterInteractive"
    />
  );
}
