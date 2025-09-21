import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Website",
  description: "Simple business website built with Next.js 15",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-blue-700 text-white p-4 flex justify-between">
          <h1 className="font-bold text-xl">My Business</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="bg-gray-800 text-white text-center p-4 mt-6">
          © 2025 My Business. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
