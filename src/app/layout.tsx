import type { Metadata } from "next";
import ThemeProvider from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import MotionProvider from "@/components/providers/MotionProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "ML Laboratory",
  description: "An interactive laboratory for learning machine learning algorithms.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <MotionProvider>{children}</MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
