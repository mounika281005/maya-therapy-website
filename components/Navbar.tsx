"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setVisible(false); // scrolling down
      } else {
        setVisible(true); // scrolling up
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`sticky top-0 z-50 bg-[#eae6df] transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center text-[#1f2e1f]">
        <h1 className="text-2xl font-semibold">
          Lilac Template
        </h1>

        <nav className="flex gap-10 text-lg">
        <a
            href="#"
            className="transition-colors duration-300 hover:text-[#6f6d3a]"
        >
            Blog
        </a>

        <a
            href="#"
            className="transition-colors duration-300 hover:text-[#6f6d3a]"
        >
            Contact
        </a>
        </nav>

      </div>
    </header>
  );
}
