import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { personalIdentity } from "@/data/portfolio";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const faviconSvg = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0B0B0D"/><path d="M15 44V20L24 34L33 20V44" stroke="#F2EFE9" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M39 20V44M49 20L39 32L50 44" stroke="#C8A97E" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
);

export const metadata: Metadata = {
  title: `${personalIdentity.fullName} — AI Engineer & Full-Stack Developer`,
  description:
    "Personal portfolio of Kasani Manikanta — Final-year B.Tech CSE student (2027) at KHIT / JNTU building Generative AI, Agentic RAG, and Full-Stack applications.",
  keywords: [
    "Kasani Manikanta",
    "AI Engineer",
    "Generative AI",
    "Full-Stack Developer",
    "RAG",
    "Google Gemini",
    "KHIT",
    "Guntur",
  ],
  authors: [{ name: personalIdentity.fullName }],
  icons: {
    icon: `data:image/svg+xml,${faviconSvg}`,
  },
  openGraph: {
    title: `${personalIdentity.fullName} — AI Engineer in the Making`,
    description:
      "Building intelligent digital experiences through AI, engineering and creativity.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personalIdentity.fullName,
    description: personalIdentity.roleLine,
    email: `mailto:${personalIdentity.email}`,
    telephone: personalIdentity.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Guntur",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Kallam Haranadhareddy Institute of Technology (KHIT), JNTU",
    },
    sameAs: [personalIdentity.github, personalIdentity.linkedin],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
