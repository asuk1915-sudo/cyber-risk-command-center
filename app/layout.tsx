import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cyber-risk-command-center.uthamkumar.info"),
  title: "Cyber Risk Command Center | Enterprise Risk Intelligence",
  description: "An explainable operating system for cyber risk posture, control evidence, remediation accountability, and executive decisions. Synthetic public reference implementation.",
  applicationName: "Cyber Risk Command Center",
  openGraph: {
    title: "Cyber Risk Command Center",
    description: "Turn material cyber risk into accountable executive action.",
    type: "website",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Cyber Risk Command Center portfolio risk preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyber Risk Command Center",
    description: "Explainable cyber risk intelligence for enterprise leadership.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0d16",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
