import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "AI & Tech Hub",
  description: "Explore the latest innovations in artificial intelligence and technology.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
