import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yamaha Showroom | Official Dealer & 3D Showcase",
  description:
    "Official Yamaha motorcycle showroom in Bangladesh. Browse 3D lineup, compare models, calculate monthly installments, and book test rides.",
  icons: {
    icon: "data:,",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="js">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-white text-[#0C2B4E] antialiased selection:bg-[#1D546C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
