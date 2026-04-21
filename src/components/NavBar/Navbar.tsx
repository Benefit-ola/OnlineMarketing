"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "project", label: "Project" },
  { id: "tools", label: "Tools" },
  { id: "contact", label: "Contact" },
   { id: "services", label: "Services" },
];


export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [onHero, setOnHero] = useState(true);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const offset = 90;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: "smooth" });
    setOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("home");
      if (!hero) return;

      const rect = hero.getBoundingClientRect();
      setOnHero(rect.bottom > 100);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    links.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center font-serif transition-all duration-300
      ${
        onHero
          ? "text-black/80 bg-transparent"
          : "text-black bg-[#e6d8cc]/90 backdrop-blur-md shadow-sm"
      }`}
    >
      {/* Desktop */}
      <div className="hidden md:flex gap-10 uppercase tracking-widest text-xs md:text-sm">

        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => {
              if (link.id === "project") {
                window.location.href = "/projects"; // ✅ FIX FOR VITE
              } else {
                handleScroll(link.id);
              }
            }}
            className={`transition duration-300 ${
              active === link.id
                ? "text-black font-bold border-b border-black pb-1"
                : "text-black/60 hover:text-black"
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* Mobile */}
      <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
        ☰
      </button>

      {open && (
        <div className="absolute top-full left-0 w-full flex flex-col px-6 py-4 gap-5 md:hidden uppercase tracking-widest text-sm font-serif bg-[#e6d8cc]">

          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                if (link.id === "project") {
                  window.location.href = "/projects"; // ✅ FIX FOR VITE
                } else {
                  handleScroll(link.id);
                }
              }}
              className={`text-left transition ${
                active === link.id
                  ? "text-black font-bold"
                  : "text-black/60"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}