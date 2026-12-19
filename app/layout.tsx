import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import "./globals.css";
import { organizationGraph, serializeJsonLd } from "@/src/lib/seo/schema-factory";

const siteName = "OORO";
const siteDescription = "OORO is an advertising technology company building a digital advertising network inside auto-rickshaws, starting in Bengaluru, India. OORO helps businesses showcase their brands to passengers through connected digital displays and is developing software to manage and measure offline advertising campaigns.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }], shortcut: "/favicon.ico", apple: "/apple-touch-icon.png" },
  title: { default: "OORO | Digital advertising in autos and cabs in Bengaluru", template: "%s | OORO" },
  description: siteDescription,
  publisher: "OORO",
  openGraph: { title: "OORO | Smart mobility advertising in India", description: siteDescription, type: "website", url: "/", siteName, locale: "en_IN", images: [{ url: "/ooro-social-preview.png", width: 1200, height: 630, alt: "OORO advertising that moves through Bengaluru" }] },
  twitter: { card: "summary_large_image", title: "OORO | Smart mobility advertising in India", description: siteDescription, images: ["/ooro-social-preview.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

const themeAndScrollScript = `
(function() {
  try {
    var storageKey = "ooro-theme";
    var root = document.documentElement;
    var mediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

    var getSystemMode = function() {
      return mediaQuery && mediaQuery.matches ? "dark" : "light";
    };

    var applyTheme = function() {
      var stored = localStorage.getItem(storageKey);
      var mode = (stored === "dark" || stored === "light") ? stored : getSystemMode();
      if (mode === "dark") {
        root.classList.add("dark");
        root.dataset.theme = "dark";
      } else {
        root.classList.remove("dark");
        root.dataset.theme = "light";
      }
      root.style.colorScheme = mode;
    };

    applyTheme();

    if (mediaQuery) {
      var onSystemChange = function() {
        var stored = localStorage.getItem(storageKey);
        if (stored !== "dark" && stored !== "light") {
          applyTheme();
        }
      };
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener("change", onSystemChange);
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(onSystemChange);
      }
    }

    var syncScrollBadge = function() {
      if (window.scrollY > 40) {
        root.classList.add("ooro-scrolled");
      } else {
        root.classList.remove("ooro-scrolled");
      }
    };
    syncScrollBadge();
    window.addEventListener("scroll", syncScrollBadge, { passive: true });
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      ...organizationGraph(),

      { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: siteName, alternateName: "Ooro", description: siteDescription, publisher: { "@id": `${siteUrl}/#organization` }, inLanguage: "en-IN" },
    ],
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeAndScrollScript }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      </body>
    </html>
  );
}