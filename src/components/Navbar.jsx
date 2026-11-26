"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  const navItems = [
    { name: "Beranda", href: "/" },
    { name: "Tentang", href: "/tentang" },
    { name: "Keahlian", href: "/keahlian" },
    { name: "Proyek", href: "/proyek" },
    { name: "Kontak", href: "/kontak" },
  ];

  return (
    <nav className="bg-[#112236] text-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        {/* Nama / Brand */}
        <Link href="/" className="font-bold text-base tracking-wide">
          Andini Oktavia
        </Link>

        {/* Menu Navigasi + Tombol Mode Gelap */}
        <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm">
          <ul className="flex flex-wrap items-center gap-4 md:gap-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`pb-1 transition-colors ${
                      isActive
                        ? "text-white font-semibold border-b-2 border-white"
                        : "text-gray-300 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            onClick={toggleDarkMode}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
              darkMode
                ? "bg-white text-[#112236] border-white"
                : "bg-transparent text-white border-gray-400 hover:border-white"
            }`}
          >
            {darkMode ? "Mode Terang" : "Mode Gelap"}
          </button>
        </div>
      </div>
    </nav>
  );
}