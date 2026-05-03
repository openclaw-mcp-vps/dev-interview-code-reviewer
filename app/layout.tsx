import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dev Interview Code Reviewer",
  description: "Real-time code review feedback for technical interviews. Instant AI-powered analysis of candidate code quality, best practices, and red flags."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8b89cd20-e07b-438f-84a7-5364e0bb5828"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
