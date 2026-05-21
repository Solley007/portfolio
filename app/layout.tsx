import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suleiman Yahya · Web Developer & Real Estate Tech",
  description:
    "Freelance web developer in Abuja, Nigeria. Production-grade Next.js sites, real estate marketing infrastructure, and brand identities for clients who care about conversion.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
