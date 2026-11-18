import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Coffee Shop | Learn AI by Building",
  description: "A practical, 14-module course on AI fundamentals, Git, APIs, MCP, and building AI-powered applications.",
  authors: [{ name: "Christian Jimenez-Escorcia", url: "https://github.com/CJIMENZ" }],
};

export const viewport: Viewport = { themeColor: "#050403" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <a href="/">AI Coffee Shop</a>
          <a href="https://github.com/CJIMENZ">Christian Jimenez-Escorcia</a>
        </header>
        {children}
      </body>
    </html>
  );
}
