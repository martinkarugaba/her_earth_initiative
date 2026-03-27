import type { Metadata } from "next";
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
      <body className="min-h-full flex flex-col bg-[#faf9f5] text-[#1b1c1a] font-body">
        {children}
      </body>
    </html>
  );
}

