import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rashadmin.github.io"),
  title: { default: "Ameen Abdulrasheed — AI, Data & Engineering", template: "%s | Ameen Abdulrasheed" },
  description: "Software Developer, Data Scientist, AI/ML Engineer, and Data Engineer building agentic AI systems and data platforms.",
  applicationName: "Ameen Abdulrasheed Portfolio",
  authors: [{ name: "Ameen Abdulrasheed", url: "https://github.com/rashadmin" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://rashadmin.github.io",
    title: "Ameen Abdulrasheed — AI, Data & Engineering",
    description: "Agentic AI systems, data science, and production data engineering.",
    siteName: "Ameen Abdulrasheed",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ameen Abdulrasheed — AI, Data & Engineering",
    description: "Agentic AI systems, data science, and production data engineering.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}})()",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
