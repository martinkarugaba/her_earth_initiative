import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/features/landing2";

export const metadata: Metadata = {
  title: "Blessed Pillars Foundation | Empowering Communities",
  description:
    "A grassroots movement dedicated to uplifting the lives of women and youth in Uganda through sustainable, community-first solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col bg-background font-body text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
        <Navbar />
        {children}
      </body>
    </html>
  );
}

