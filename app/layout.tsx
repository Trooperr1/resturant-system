import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JAFF STUDIO - Premium Digital Agency | AI, Web Development, Social Media & POS",
  description: "Award-winning digital agency specializing in AI Automation, Web Development, Social Media Marketing, and POS Systems. Transform your business with cutting-edge solutions.",
  keywords: ["digital agency", "AI automation", "web development", "social media marketing", "POS systems", "Kurdistan", "premium agency"],
  authors: [{ name: "JAFF STUDIO" }],
  openGraph: {
    title: "JAFF STUDIO - Premium Digital Agency",
    description: "Transform your business with cutting-edge digital solutions",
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
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
