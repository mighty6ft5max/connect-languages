import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Connect Languages",
  description: "Learn and practice languages through guided, real-world conversation."
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
