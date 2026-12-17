import type { Metadata } from "next";
import "./globals.css";
import "./template.css";

export const metadata: Metadata = {
  title: "24/7 Motorcycle Recovery Singapore | BIKERSZONE RECOVERY SERVICES",
  description:
    "Need motorcycle recovery in Singapore? BIKERSZONE RECOVERY SERVICES offers 24/7 towing, roadside assistance and cross-border motorcycle transport. Call +65 9370 0003.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-SG">
      <body id="home">{children}</body>
    </html>
  );
}
