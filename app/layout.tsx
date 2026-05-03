import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Restaurant Health Inspection Tracker",
  description: "Track competitor health inspection scores automatically. Monitor violations, trends, and stay ahead in local food safety."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="79a74609-fb60-41db-92eb-e301ec3e6dbd"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
