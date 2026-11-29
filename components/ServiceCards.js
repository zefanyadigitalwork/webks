import Link from "next/link";
import { ArrowUpRight } from "./Icons";
import { services } from "../lib/services";

const iconPaths = [
  <path key="design" d="m4 18 2-5L17 2l5 5L11 18l-5 2-2-2ZM14 5l5 5M3 22h7M19 14v7m-3-3h6" />,
  <path key="multimedia" d="M3 5h18v14H3zM7 2v3m5-3v3m5-3v3m-7 6 6 3-6 3v-6Z" />,
  <path key="computer" d="M4 3h16v13H4zM2 20h20M8 16l-1 4m9-4 1 4m-7-13h4m-2-2v4" />,
  <path key="network" d="M9 3h6v5H9zM3 17h6v5H3zm12 0h6v5h-6zM12 8v5m-6 0h12m-12 0v4m12-4v4" />,
  <path key="cctv" d="m3 8 3-4 15 6-3 5-15-7Zm2 1-2 5m10 0 3 2-2 5-3-1 1-6Zm3 1 2 3m-8-6-3 7" />
];

export default function ServiceCards() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {services.map((service, index) => (
        <Link
          key={service.slug}
          href={`/layanan/${service.slug}`}
          aria-label={`Buka halaman layanan ${service.title}`}
          className="group flex min-h-[220px] flex-col rounded-xl border border-white/15 bg-[#071832] p-5 text-white shadow-[0_8px_24px_rgba(4,12,30,0.18)] transition duration-300 hover:-translate-y-1 hover:border-white/35 hover:bg-[#10264a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:min-h-[235px]"
        >
          <div className="flex items-start justify-between gap-3">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke={service.accent}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-110"
            >
              {iconPaths[index]}
            </svg>
            <ArrowUpRight className="h-4 w-4 text-white/55 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
          </div>
          <h2 className="mt-4 text-lg font-semibold uppercase leading-tight tracking-[-0.02em]" style={{ color: service.accent }}>
            {service.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80">{service.description}</p>
          <span className="mt-auto block w-12 pt-4">
            <span className="block h-[3px] rounded-full" style={{ backgroundColor: service.accent }} />
          </span>
        </Link>
      ))}
    </div>
  );
}
