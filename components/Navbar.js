"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloseIcon, MenuIcon } from "./Icons";

const links = [
  { href: "/about", label: "Tentang" },
  { href: "/project", label: "Proyek" },
  { href: "/contact", label: "Kontak" }
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-50 px-5 pt-4 sm:px-8 lg:px-14 lg:pt-6">
      <nav className="mx-auto flex max-w-[1320px] items-center justify-between rounded-full border border-brown/10 bg-ivory/85 px-4 py-3 backdrop-blur-md sm:px-6">
        <Link
          href="/"
          aria-label="CreativeTech, halaman utama"
          className="group flex items-center"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/assets/images/creativetech-logo.png"
            alt="CreativeTech"
            width={1038}
            height={231}
            className="h-8 w-auto object-contain"
            priority
          />
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors hover:text-terracotta ${
                pathname === link.href ? "text-terracotta" : "text-brown-soft"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-full bg-brown px-5 py-3 text-sm text-ivory transition duration-300 hover:-translate-y-0.5 hover:bg-terracotta"
          >
            Mulai proyek
          </Link>
        </div>
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-brown/10 md:hidden"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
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
              onClick={() => setMenuOpen(false)}
              className={`block rounded-xl px-4 py-3 text-base ${
                pathname === link.href ? "bg-butter text-terracotta" : "text-brown"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 block rounded-xl bg-brown px-4 py-3 text-center text-sm text-ivory"
          >
            Mulai proyek
          </Link>
        </div>
      )}
    </header>
  );
}
