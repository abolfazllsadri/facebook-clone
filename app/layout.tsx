import { Inter } from "next/font/google";
import ThemeProvider from "@/components/providers/ThemeProvider";
import ThemedToaster from "@/components/providers/ThemedToaster";
import "@/app/globals.css";
import type { Viewport } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Browser UI color (address bar) follows the OS theme
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f4f6" },
    { media: "(prefers-color-scheme: dark)", color: "#18191a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} scrollbar-thin scrollbar-thumb-gray-300 overflow-x-clip font-sans antialiased`}
    >
      <body suppressHydrationWarning>
        <ThemeProvider>
          {children}
          <ThemedToaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
