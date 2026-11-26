import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Andini Oktavia | Portofolio",
  description: "Portofolio Web Developer - Kelas Industri",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col bg-[#eff5ec] text-[#112236] dark:bg-[#0f172a] dark:text-gray-100 transition-colors duration-200 font-sans">
        <Navbar />
        <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}