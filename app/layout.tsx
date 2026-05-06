import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YouTube Shorts Hook Analyzer",
  description: "Analyze which video hooks drive retention for your YouTube Shorts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="37bd863f-0e02-4c76-a285-49201538ce27"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}