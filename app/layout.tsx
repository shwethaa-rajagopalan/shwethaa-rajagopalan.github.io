import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shwethaa Rajagopalan — Software Engineer",
  description:
    "Shwethaa Rajagopalan is a software engineer building scalable full-stack applications, cloud data workflows, and AI-powered products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
