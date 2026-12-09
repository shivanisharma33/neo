import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import { SITE_URL, SOCIALS } from "@/lib/content";
import "./globals.css";

const title = "NeoCloudz · Spend $500, get $500 in Blackwell credits";
const description =
  "Spend $500 on NeoCloudz and get $500 in credits — about 125 more hours of NVIDIA B200 time. B200 and B300 in under 60 seconds, billed per minute, plus open models on an OpenAI-compatible API.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "NeoCloudz",
    title,
    description,
    images: [{ url: "/brand/neocloudz-logo.png", width: 640, height: 131, alt: "NeoCloudz" }],
  },
  twitter: { card: "summary_large_image", site: "@Neocloudz", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0f0a",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NeoCloudz",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/neocloudz-logo.png`,
  description,
  email: "hello@neocloudz.com",
  sameAs: SOCIALS.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* X conversion tracking base code */}
        <Script id="x-pixel" strategy="afterInteractive">
          {`!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','rlu4f');`}
        </Script>
        {/* End X conversion tracking base code */}
      </body>
    </html>
  );
}
