import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://saltandlightevent.com"),
  title: {
    default: "Salt & Light: Event Organizer Jakarta Terbaik | EO Profesional",
    template: "%s | Salt & Light Event Organizer",
  },
  description:
    "Salt & Light adalah Event Organizer profesional di Jakarta yang terpercaya. Kami menyediakan jasa EO lengkap untuk pernikahan, korporat, konser, dan acara spesial. Dapatkan layanan terbaik sekarang!",
  icons: {
    icon: [{ url: "/favicon.ico" }],
    apple: "/logo.webp",
    other: [{ rel: "manifest", url: "/site.webmanifest" }],
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Salt & Light: Event Organizer Jakarta Terbaik | EO Profesional",
    description:
      "Salt & Light adalah Event Organizer profesional di Jakarta yang terpercaya. Kami menyediakan jasa EO lengkap untuk pernikahan, korporat, konser, dan acara spesial.",
    url: "/",
    siteName: "Salt & Light Event Organizer",
    images: [
      {
        url: "/logo.webp",
        width: 1200,
        height: 630,
        alt: "Logo Salt & Light Event Organizer Jakarta",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salt & Light: Event Organizer Jakarta Terbaik | EO Profesional",
    description:
      "Salt & Light adalah Event Organizer profesional di Jakarta yang terpercaya. Kami menyediakan jasa EO lengkap untuk pernikahan, korporat, konser, dan acara spesial.",
    creator: "@saltandlightid",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Salt & Light Event Organizer",
  url: "https://saltandlightevent.com",
  logo: "https://saltandlightevent.com/logo.webp",
  areaServed: {
    "@type": "City",
    name: "Jakarta",
  },
  sameAs: ["https://www.instagram.com/saltandlightevent/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={roboto.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17808056052"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17808056052');
          `}
        </Script>
      </head>
      <body className="font-sans antialiased bg-primary">
        <Navbar />
        {children}
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  );
}
