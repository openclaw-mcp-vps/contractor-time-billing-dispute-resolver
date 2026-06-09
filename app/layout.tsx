import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BillProof – Contractor Time & Billing Dispute Resolver",
  description:
    "Track work sessions with screenshots and keystroke analysis. Generate dispute-proof billing reports for freelance developers and contractors."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="17c6c9b8-24ee-403d-96ec-f1ca6fb8ab88"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
