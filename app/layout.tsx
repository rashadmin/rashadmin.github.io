import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rashadmin.github.io"),
  title: { default: "Ameen Abdulrasheed — AI, Data & Engineering", template: "%s | Ameen Abdulrasheed" },
  description: "Software Developer, Data Scientist, AI/ML Engineer, and Data Engineer building agentic AI systems and data platforms.",
  keywords: ["Ameen Abdulrasheed", "AI engineer", "data scientist", "data engineer", "software developer", "LangGraph", "FastAPI", "Nigeria"],
  applicationName: "Ameen Abdulrasheed Portfolio",
  authors: [{ name: "Ameen Abdulrasheed", url: "https://github.com/rashadmin" }],
  creator: "Ameen Abdulrasheed",
  publisher: "Ameen Abdulrasheed",
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://rashadmin.github.io",
    title: "Ameen Abdulrasheed — AI, Data & Engineering",
    description: "Agentic AI systems, data science, and production data engineering.",
    siteName: "Ameen Abdulrasheed Portfolio",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: "Ameen Abdulrasheed — AI, Data & Engineering",
    description: "Agentic AI systems, data science, and production data engineering.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ameen Abdulrasheed",
    url: "https://rashadmin.github.io",
    email: "pysama.tech@gmail.com",
    telephone: "+2349061346884",
    jobTitle: "Software Developer, Data Scientist, AI/ML Engineer, and Data Engineer",
    address: { "@type": "PostalAddress", addressCountry: "NG" },
    sameAs: ["https://github.com/rashadmin", "https://www.linkedin.com/in/pytech"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Ilorin" },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}})()",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
