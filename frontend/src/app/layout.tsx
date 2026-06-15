import type { Metadata } from "next";
import "./globals.css";
import AnalyticsTracker from "@/components/AnalyticsTracker";

export const metadata: Metadata = {
  title: "DeepStack Technologies — AI-Powered Software & SaaS Development",
  description:
    "DeepStack Technologies builds AI solutions, SaaS products, business websites, and automation systems for modern businesses. Based in India. Serving global clients.",
  keywords: [
    "AI solutions",
    "SaaS development",
    "software engineering",
    "web development",
    "automation systems",
    "MERN stack",
    "India",
    "DeepStack",
  ],
  authors: [{ name: "DeepStack Technologies" }],
  openGraph: {
    title: "DeepStack Technologies — AI-Powered Software & SaaS Development",
    description:
      "DeepStack Technologies builds AI solutions, SaaS products, business websites, and automation systems for modern businesses.",
    type: "website",
    locale: "en_US",
    url: "https://deepstack.tech",
    siteName: "DeepStack Technologies",
  },
  twitter: {
    card: "summary_large_image",
    title: "DeepStack Technologies — AI-Powered Software & SaaS Development",
    description:
      "DeepStack Technologies builds AI solutions, SaaS products, business websites, and automation systems for modern businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://deepstack.tech",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Data (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://deepstack.tech/#organization",
        "name": "DeepStack Technologies",
        "url": "https://deepstack.tech",
        "logo": {
          "@type": "ImageObject",
          "url": "https://deepstack.tech/logo.png"
        },
        "sameAs": [
          "https://github.com/deepstackhq",
          "https://linkedin.com/company/deepstack-technologies"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://deepstack.tech/#website",
        "url": "https://deepstack.tech",
        "name": "DeepStack Technologies",
        "publisher": {
          "@id": "https://deepstack.tech/#organization"
        }
      },
      {
        "@type": "Person",
        "name": "Vikas Patel",
        "jobTitle": "Co-Founder & Chief AI Officer",
        "worksFor": {
          "@id": "https://deepstack.tech/#organization"
        }
      },
      {
        "@type": "Person",
        "name": "Suryansh Singh",
        "jobTitle": "Co-Founder & CTO",
        "worksFor": {
          "@id": "https://deepstack.tech/#organization"
        }
      },
      {
        "@type": "Person",
        "name": "Ayush Kashyap",
        "jobTitle": "Co-Founder & Head of Frontend Engineering",
        "worksFor": {
          "@id": "https://deepstack.tech/#organization"
        }
      },
      {
        "@type": "Person",
        "name": "Shivam Jaiswal",
        "jobTitle": "Co-Founder & Chief Design Officer",
        "worksFor": {
          "@id": "https://deepstack.tech/#organization"
        }
      },
      {
        "@type": "Person",
        "name": "Sameer Kumar",
        "jobTitle": "Co-Founder & COO",
        "worksFor": {
          "@id": "https://deepstack.tech/#organization"
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      className="scroll-smooth antialiased"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Syne:wght@700;800&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            try {
              var theme = localStorage.getItem('theme');
              if (!theme) {
                var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                theme = systemDark ? 'dark' : 'light';
              }
              if (theme === 'dark') {
                document.documentElement.classList.add('dark');
              } else {
                document.documentElement.classList.remove('dark');
              }
            } catch (e) {}
          })();
        ` }} />
      </head>
      <body className="bg-bg text-text-primary min-h-screen font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}

