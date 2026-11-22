import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "../components/Icons";
import Reveal from "../components/Reveal";
import ServiceTicker from "../components/ServiceTicker";

const services = [
  { number: "01", name: "Brand & digital design", note: "Identitas yang terasa seperti kamu." },
  { number: "02", name: "Web experiences", note: "Website yang cantik dan bekerja keras." },
  { number: "03", name: "Apps & IT solutions", note: "Teknologi sederhana untuk masalah nyata." }
];

export default function HomePage() {
  return (
    <main>
      <section className="px-5 pb-16 pt-8 sm:px-8 sm:pb-20 lg:px-14 lg:pb-24 lg:pt-12">
        <div className="relative isolate mx-auto max-w-[1320px] overflow-hidden rounded-[2rem] bg-brown px-6 py-10 text-ivory shadow-[0_30px_90px_rgba(61,49,43,0.16)] sm:px-10 sm:py-14 lg:min-h-[590px] lg:rounded-[2.5rem] lg:px-16 lg:py-16">
          <div className="pointer-events-none absolute -right-40 -top-48 -z-10 h-[520px] w-[520px] rounded-full bg-terracotta/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-56 left-[28%] -z-10 h-[420px] w-[420px] rounded-full bg-peach/10 blur-3xl" />

          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="relative z-10">
              <Reveal>
                <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-peach">
                  CreativeTech <span className="text-ivory/40">/</span> Kreatif & teknologi
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="text-balance max-w-[650px] text-[clamp(3.1rem,6.6vw,6rem)] font-medium leading-[0.98] tracking-[-0.065em]">
                  Ide besar.
                  <br />
                  Eksekusi digital{" "}
                  <span className="font-normal italic text-peach">yang nyata.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-[510px] text-base leading-relaxed text-ivory/70 sm:text-lg">
                  Kami merancang website, aplikasi, dan solusi teknologi yang membuat bisnis tampil
                  lebih kuat dan bekerja lebih cerdas.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 rounded-full bg-peach px-6 py-4 text-sm font-medium text-brown transition duration-300 hover:-translate-y-1 hover:bg-ivory"
                  >
                    Mulai konsultasi
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm text-ivory/75 transition hover:text-ivory"
                  >
                    Kenali kami <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="relative mx-auto w-full max-w-[620px]">
              <div className="group relative aspect-[1.12/1] overflow-hidden rounded-[1.6rem] border border-ivory/10 bg-brown-soft shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:aspect-[1.25/1]">
                <Image
                  src="/assets/images/image1.png"
                  alt="Developer sedang membangun pengalaman web"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown/80 via-brown/5 to-brown/10" />
                <span className="absolute right-4 top-4 rounded-full border border-ivory/20 bg-brown/35 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-md sm:right-6 sm:top-6">
                  Design · Develop · Deliver
                </span>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-peach">Dari ide ke dampak</p>
                    <p className="mt-1 text-lg font-medium tracking-[-0.03em] text-ivory sm:text-xl">
                      Teknologi untuk langkah berikutnya
                    </p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ivory/30 bg-ivory/10 text-ivory backdrop-blur-md">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ServiceTicker />

      <section id="services" className="px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="mb-4 text-xs uppercase tracking-[0.24em] text-terracotta">What we do</p>
              <h2 className="max-w-[620px] text-5xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-7xl">
                Digital, but
                <br />
                <span className="font-normal italic">make it human.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 border-b border-brown/30 pb-2 text-sm transition hover:border-terracotta hover:text-terracotta"
              >
                Kenalan lebih dekat
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Reveal>
          </div>
          <div className="divide-y divide-brown/10 border-y border-brown/10">
            {services.map((service, index) => (
              <Reveal key={service.number} delay={index * 0.06}>
                <Link
                  href="/contact"
                  className="group flex flex-col gap-3 py-7 transition-colors hover:bg-peach/20 sm:flex-row sm:items-center sm:gap-8 sm:px-5"
                >
                  <span className="text-xs text-terracotta">{service.number}</span>
                  <span className="flex-1 text-2xl tracking-[-0.04em] transition-transform group-hover:translate-x-2 sm:text-4xl">
                    {service.name}
                  </span>
                  <span className="text-sm text-brown-soft">{service.note}</span>
                  <ArrowUpRight className="hidden h-5 w-5 text-terracotta transition-transform group-hover:rotate-45 sm:block" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 lg:px-14 lg:pb-32">
        <Reveal className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-8 rounded-[2rem] bg-butter px-7 py-10 sm:px-12 sm:py-14 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.24em] text-terracotta">A good place to start</p>
            <h2 className="max-w-[680px] text-4xl font-medium leading-[1.02] tracking-[-0.06em] sm:text-6xl">
              Punya ide yang belum tahu mau dibawa ke mana?
            </h2>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-brown px-6 py-4 text-sm text-ivory transition duration-300 hover:-translate-y-1 hover:bg-terracotta"
          >
            Ngobrol dulu
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
