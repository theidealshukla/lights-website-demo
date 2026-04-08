import type { Metadata } from "next";
import { Roboto, Poppins } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Premium and Luxury Lighting Solutions For Modern Homes | Luminarya Lites",
  description:
    "At Luminarya Lites, we are passionate about transforming spaces with the power of light. With a legacy spanning four generations, we bring unmatched expertise and a commitment to excellence in every lighting solution.",
  keywords: [
    "luxury lighting",
    "premium lighting",
    "chandelier",
    "modern homes",
    "Luminarya Lites",
    "lighting solutions",
    "Turkish lights",
    "home decor",
  ],
  openGraph: {
    title: "Premium and Luxury Lighting Solutions For Modern Homes | Luminarya Lites",
    description:
      "Bringing Radiant Luminance To Your Homes. Premium Luxury Lighting Solutions with a legacy spanning four generations.",
    url: "https://luminaryalites.com",
    siteName: "Luminarya Lites",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
