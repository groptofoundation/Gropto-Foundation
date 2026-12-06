import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";

export const metadata: Metadata = {
  title: "Gropto Foundation — Transforming Lives with Radical Transparency",
  description:
    "Official digital platform for Gropto Foundation. Empowering underprivileged communities across India through nutrition, education, and mobile healthcare intervention.",
  keywords: [
    "Gropto Foundation",
    "NGO Delhi",
    "Child Nutrition NGO",
    "Donate India",
    "Volunteer Delhi NCR",
    "Verified NGO",
  ],
  openGraph: {
    title: "Gropto Foundation — Radical Transparency in Social Impact",
    description:
      "Join us in creating tangible, audited change across India. Verified donations, real-time campaign progress, and community empowerment.",
    url: "https://groptofoundation.org",
    siteName: "Gropto Foundation",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-white text-gray-900 selection:bg-brand-500 selection:text-white min-h-screen flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
