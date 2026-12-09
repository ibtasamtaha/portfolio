import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import TahaAIWidget from "@/components/ai/TahaAIWidget";
import { PUBLIC_LINKS, getSiteUrl } from "@/lib/constants";

export function generateMetadata() {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: "Ibtasam Taha | Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer building multi-tenant SaaS applications, AI systems, and scalable backends with TypeScript, Node.js, Next.js, PostgreSQL, and Drizzle ORM.",
    keywords: [
      "Ibtasam",
      "Taha",
      "Ibtasam Taha",
      "Taha developer",
      "Ibtasam portfolio",
      "Full Stack Software Engineer",
      "Software Engineer",
      "Frontend Developer",
      "Backend Developer",
      "React Developer",
      "Next.js Developer",
      "TypeScript Developer",
      "NestJS Developer",
      "AI Engineer",
      "Bangladesh Developer",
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
      title: "Ibtasam Taha | Full Stack Software Engineer",
      description:
        "Full Stack Software Engineer building multi-tenant SaaS applications, AI systems, and scalable backends with TypeScript, Node.js, Next.js, PostgreSQL, and Drizzle ORM.",
      siteName: "Ibtasam Taha Portfolio",
      images: [
        {
          url: "/images/profile.jpg",
          width: 1200,
          height: 630,
          alt: "Ibtasam Taha | Full Stack Software Engineer Portfolio",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: "Ibtasam Taha | Full Stack Software Engineer",
      description:
        "Full Stack Software Engineer building multi-tenant SaaS applications, AI systems, and scalable backends with TypeScript, Node.js, Next.js, PostgreSQL, and Drizzle ORM.",
      images: ["/images/profile.jpg"],
    },
  };
}

export default function RootLayout({ children }) {
  const siteUrl = getSiteUrl();
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ibtasam Taha",
    alternateName: ["Taha", "Ibtasam", "Taha Developer"],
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
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
      </head>

      <body className="w-full overflow-x-hidden antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        <SmoothScroll>
          <Cursor />

          <div className="relative min-h-screen w-full overflow-hidden">
            <div className="glow-aura pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl animate-glow" />
            <div
              className="glow-aura pointer-events-none absolute top-1/2 -right-20 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl animate-glow"
              style={{ animationDelay: "-2s" }}
            />
            <div
              className="glow-aura pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl animate-glow"
              style={{ animationDelay: "-4s" }}
            />

            {children}
          </div>
        </SmoothScroll>
        <TahaAIWidget />
      </body>
    </html>
  );
}