import "./globals.css";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import CommandPalette from "@/components/CommandPalette";
import TahaAIWidget from "@/components/ai/TahaAIWidget";
import { PUBLIC_LINKS, getSiteUrl } from "@/lib/constants";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export function generateMetadata() {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "Ibtasam Taha — Full Stack Software Engineer",
      template: "%s | Ibtasam Taha",
    },
    description:
      "Full Stack Software Engineer building multi-tenant SaaS applications, AI systems, and scalable backends with TypeScript, Node.js, Next.js, PostgreSQL, and Drizzle ORM.",
    keywords: [
      "Ibtasam",
      "Taha",
      "Ibtasam Taha",
      "Full Stack Software Engineer",
      "Next.js Developer",
      "TypeScript Developer",
      "NestJS Developer",
      "Drizzle ORM",
      "AI Engineer",
      "Bangladesh Software Engineer",
    ],
    alternates: {
      canonical: "/",
    },
    authors: [{ name: "Ibtasam Taha", url: siteUrl }],
    creator: "Ibtasam Taha",
    verification: {
      google: "Uu0xY9pNNCu16yRJRmUN9kc3PNR2zcXdiEBbIywuU0Y",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      title: "Ibtasam Taha — Full Stack Software Engineer",
      description:
        "Building multi-tenant SaaS backends, fast Next.js interfaces, and agentic AI workflows with TypeScript, PostgreSQL, Drizzle ORM, and LangGraph.",
      siteName: "Ibtasam Taha",
    },
    twitter: {
      card: "summary_large_image",
      title: "Ibtasam Taha — Full Stack Software Engineer",
      description:
        "Building multi-tenant SaaS backends, fast Next.js interfaces, and agentic AI workflows with TypeScript, PostgreSQL, Drizzle ORM, and LangGraph.",
    },
  };
}

export default function RootLayout({ children }) {
  const siteUrl = getSiteUrl();
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ibtasam Taha",
    alternateName: ["Taha", "Ibtasam"],
    url: siteUrl,
    jobTitle: "Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer building multi-tenant SaaS applications, AI-powered systems, and scalable backends across TypeScript, Node.js, Next.js, PostgreSQL, and Drizzle ORM.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "Bangladesh",
    },
    sameAs: [
      PUBLIC_LINKS.GITHUB,
      PUBLIC_LINKS.LINKEDIN,
      PUBLIC_LINKS.FACEBOOK,
      "https://www.instagram.com/ibtesamtaha1",
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
      </head>

      <body className="min-h-screen w-full overflow-x-hidden bg-canvas font-sans text-zinc-50 antialiased selection:bg-cyan-400/20 selection:text-cyan-200">
        <SmoothScroll>
          <Cursor />

          <div className="relative min-h-screen w-full">
            {/* Subtle top ambient radial light */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(34,211,238,0.09),transparent_70%)]"
            />
            {/* Faint architectural dot grid */}
            <div
              aria-hidden="true"
              className="bg-grid-subtle pointer-events-none fixed inset-0 -z-20 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]"
            />

            {children}
          </div>
        </SmoothScroll>

        <CommandPalette />
        <TahaAIWidget />
      </body>
    </html>
  );
}
