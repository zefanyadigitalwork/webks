"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "./Icons";
import { services } from "../lib/services";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Tentang" }
];

function ChevronDown({ open }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path d="m5 7.5 5 5 5-5" />
    </svg>
  );
}

function ThemeIcon({ dark }) {
  return dark ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectOpen, setProjectOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const isProjectActive = pathname.startsWith("/project") || pathname.startsWith("/layanan/");
  const headerRef = useRef(null);

  useEffect(() => {
    let storedTheme = null;
    try {
      storedTheme = window.localStorage.getItem("creativetech-theme");
    } catch (error) {
      console.error("Could not read the saved theme preference:", error);
    }

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme =
      storedTheme === "light" || storedTheme === "dark"
        ? storedTheme
        : prefersDark
          ? "dark"
          : "light";

    document.documentElement.classList.toggle("dark", initialTheme === "dark");
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    if (!projectOpen) return undefined;

    function closeOnOutsideClick(event) {
      if (!headerRef.current?.contains(event.target)) {
        setProjectOpen(false);
      }
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setProjectOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [projectOpen]);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    setTheme(nextTheme);

    try {
      window.localStorage.setItem("creativetech-theme", nextTheme);
    } catch (error) {
      console.error("Could not save the theme preference:", error);
    }
  }

  return (
    <header ref={headerRef} className="relative z-50 px-5 pt-3 sm:px-8 lg:px-14">
      <nav className="mx-auto flex max-w-[1120px] items-center justify-between rounded-full border border-brown/10 bg-ivory/85 px-5 py-3 backdrop-blur-md sm:px-7">
        <Link
          href="/"
          aria-label="CreativeTech, halaman utama"
          className="group flex items-center"
          onClick={() => {
            setMenuOpen(false);
            setProjectOpen(false);
          }}
        >
          <Image
            src="/assets/images/creativetech-logo.png"
            alt="CreativeTech"
            width={1038}
            height={231}
            className="brand-logo h-9 w-auto object-contain"
            priority
          />
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setProjectOpen(false)}
              className={`text-base transition-colors hover:text-terracotta ${
                pathname === link.href ? "text-terracotta" : "text-brown-soft"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="relative">
            <button
              type="button"
              aria-expanded={projectOpen}
              aria-controls="desktop-project-menu"
              onClick={() => setProjectOpen((open) => !open)}
              className={`inline-flex items-center gap-1.5 text-base transition-colors hover:text-terracotta ${
                isProjectActive ? "text-terracotta" : "text-brown-soft"
              }`}
            >
              Proyek <ChevronDown open={projectOpen} />
            </button>
            {projectOpen && (
              <div
                id="desktop-project-menu"
                className="absolute right-0 top-full z-50 mt-4 w-[min(90vw,420px)] rounded-[1.5rem] border border-brown/10 bg-ivory p-4 shadow-soft"
              >
                <p className="px-2 pb-3 text-xs uppercase tracking-[0.18em] text-brown-soft">
                  Layanan & proyek
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-brown/10 px-3 py-3 transition hover:border-terracotta/40 hover:bg-butter/60">
                    <Link
                      href="/project/it-developer"
                      onClick={() => setProjectOpen(false)}
                      className="block"
                    >
                      <span className="block text-sm font-medium text-[#008ed0]">IT Developer</span>
                      <span className="mt-1 block text-xs text-brown-soft">Paket website</span>
                    </Link>
                  </div>
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/layanan/${service.slug}`}
                      onClick={() => setProjectOpen(false)}
                      className="rounded-xl border border-brown/10 px-3 py-3 transition hover:border-terracotta/40 hover:bg-butter/60"
                    >
                      <span className="block text-sm font-medium" style={{ color: service.accent }}>
                        {service.title}
                      </span>
                      <span className="mt-1 block text-xs text-brown-soft">{service.category}</span>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/project"
                  onClick={() => setProjectOpen(false)}
                  className="mt-3 flex items-center justify-between rounded-xl bg-brown px-4 py-3 text-sm text-ivory transition hover:bg-terracotta"
                >
                  Semua proyek <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>
          <Link
            href="/contact"
            onClick={() => setProjectOpen(false)}
            className={`text-base transition-colors hover:text-terracotta ${
              pathname === "/contact" ? "text-terracotta" : "text-brown-soft"
            }`}
          >
            Kontak
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap"}
            aria-pressed={theme === "dark"}
            className="grid h-10 w-10 place-items-center rounded-full border border-brown/10 bg-ivory text-brown transition hover:bg-butter"
          >
            <ThemeIcon dark={theme === "dark"} />
          </button>
          <Link
            href="/contact"
            onClick={() => setProjectOpen(false)}
            className="rounded-full bg-brown px-6 py-3.5 text-sm text-ivory transition duration-300 hover:-translate-y-0.5 hover:bg-terracotta"
          >
            Mulai proyek
          </Link>
        </div>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-brown/10 md:hidden"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen((open) => !open);
            setProjectOpen(false);
          }}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>
      {menuOpen && (
        <div className="absolute left-5 right-5 top-[calc(100%+0.5rem)] rounded-[1.5rem] border border-brown/10 bg-ivory p-4 shadow-soft md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                setMenuOpen(false);
                setProjectOpen(false);
              }}
              className={`block rounded-xl px-4 py-3 text-base ${
                pathname === link.href ? "bg-butter text-terracotta" : "text-brown"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            aria-expanded={projectOpen}
            aria-controls="mobile-project-menu"
            onClick={() => setProjectOpen((open) => !open)}
            className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-base ${
              isProjectActive ? "bg-butter text-terracotta" : "text-brown"
            }`}
          >
            Proyek <ChevronDown open={projectOpen} />
          </button>
          {projectOpen && (
            <div id="mobile-project-menu" className="mt-1 space-y-1 rounded-xl bg-butter/50 p-2">
              <Link
                href="/project/it-developer"
                onClick={() => {
                  setMenuOpen(false);
                  setProjectOpen(false);
                }}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-[#008ed0] transition hover:bg-butter"
              >
                IT Developer
              </Link>
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/layanan/${service.slug}`}
                  onClick={() => {
                    setMenuOpen(false);
                    setProjectOpen(false);
                  }}
                  className="block rounded-lg px-3 py-2 text-sm text-brown transition hover:bg-butter"
                >
                  {service.title}
                </Link>
              ))}
              <Link
                href="/project"
                onClick={() => {
                  setMenuOpen(false);
                  setProjectOpen(false);
                }}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-terracotta transition hover:bg-butter"
              >
                Semua proyek
              </Link>
            </div>
          )}
          <Link
            href="/contact"
            onClick={() => {
              setMenuOpen(false);
              setProjectOpen(false);
            }}
            className={`block rounded-xl px-4 py-3 text-base ${
              pathname === "/contact" ? "bg-butter text-terracotta" : "text-brown"
            }`}
          >
            Kontak
          </Link>
          <div className="flex items-center justify-between rounded-xl px-4 py-2 text-sm text-brown-soft">
            <span>Tema {theme === "dark" ? "gelap" : "terang"}</span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap"}
              aria-pressed={theme === "dark"}
              className="grid h-10 w-10 place-items-center rounded-full border border-brown/10 bg-ivory text-brown transition hover:bg-butter"
            >
              <ThemeIcon dark={theme === "dark"} />
            </button>
          </div>
          <Link
            href="/contact"
            onClick={() => {
              setMenuOpen(false);
              setProjectOpen(false);
            }}
            className="mt-2 block rounded-xl bg-brown px-4 py-3 text-center text-sm text-ivory"
          >
            Mulai proyek
          </Link>
        </div>
      )}
    </header>
  );
}
