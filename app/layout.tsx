import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "5 Minutes Convenience Store | Saskatoon, SK",
  description:
    "Your friendly neighbourhood convenience store on Central Ave in Saskatoon. Snacks, drinks, coffee, bakery, deli, dairy, frozen, ATM and more — open late, every day. Order delivery on Uber Eats & SkipTheDishes.",
  keywords: [
    "convenience store",
    "Saskatoon",
    "Central Ave",
    "coffee",
    "snacks",
    "delivery",
    "Uber Eats",
    "SkipTheDishes",
    "5 Minutes Convenience Store",
  ],
  openGraph: {
    title: "5 Minutes Convenience Store | Saskatoon, SK",
    description:
      "Snacks, drinks, fresh coffee, bakery, deli & daily essentials — open late, every day at 1100A Central Ave, Saskatoon.",
    type: "website",
    locale: "en_CA",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
