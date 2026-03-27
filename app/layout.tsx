import type { Metadata } from "next";
import { Navbar } from "@/features/landing/components/navbar";
import { Footer } from "@/features/landing/components/footer";
import "./globals.css";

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
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#faf9f5] text-[#1b1c1a] font-body">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

