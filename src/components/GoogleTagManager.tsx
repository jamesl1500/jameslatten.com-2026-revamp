import Script from "next/script";

const GTM_ID = "GTM-K3L8CVLM";

// Google Tag Manager's standard container snippet. The "gtm.start" event is what
// fires "All Pages" triggers. Production only, so local dev isn't counted.
export default function GoogleTagManager() {
  if (process.env.NODE_ENV !== "production") return null;

  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});`}
      </Script>
      <Script
        id="gtm-container"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          title="Google Tag Manager"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
