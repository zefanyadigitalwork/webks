import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-brown/10 px-5 py-8 sm:px-8 lg:px-14">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" aria-label="CreativeTech, halaman utama" className="flex items-center">
          <Image
            src="/assets/images/creativetech-logo.png"
            alt="CreativeTech"
            width={1038}
            height={231}
            className="h-7 w-auto object-contain"
          />
        </Link>
        <p className="text-xs text-brown-soft">Design with feeling. Technology with purpose.</p>
        <Link href="/contact" className="group inline-flex items-center gap-2 text-xs text-brown-soft transition hover:text-terracotta">
          Ada ide? Sapa kami <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
        </Link>
        <p className="text-xs text-brown-soft">© {new Date().getFullYear()} CreativeTech</p>
      </div>
    </footer>
  );
}
