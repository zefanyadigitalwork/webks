import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "../components/Icons";
import Reveal from "../components/Reveal";
import ServiceCards from "../components/ServiceCards";
import ServiceTicker from "../components/ServiceTicker";

const services = [
  {
    number: "01",
    title: "Brand identity",
    copy: "Strategi, identitas visual, dan bahasa brand yang membuat bisnismu mudah dikenali.",
    color: "bg-peach"
  },
  {
    number: "02",
    title: "Digital experience",
    copy: "Website dan produk digital yang indah, cepat, mudah digunakan, dan siap berkembang.",
    color: "bg-butter"
  },
  {
    number: "03",
    title: "Technology",
    copy: "Solusi aplikasi dan integrasi teknologi yang menjawab masalah nyata secara sederhana.",
    color: "bg-sage"
  }
];

const work = [
  {
    title: "CreativeTech",
    category: "Brand · Website",
    image: "/assets/images/image1.png",
    className: "lg:col-span-6"
  },
  {
    title: "CreativeTech",
    category: "Digital product",
    image: "/assets/images/image2.png",
    className: "lg:col-span-6"
  }
];

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <section className="px-5 pt-3 sm:px-8 lg:px-14">
        <h1 className="sr-only">
          Creative Design, Smart Technology, dan Better Solution
        </h1>
        <Reveal className="mx-auto max-w-[1120px] overflow-hidden rounded-[1.25rem] bg-[#07112f] sm:rounded-[1.5rem]">
          <div className="relative w-full aspect-[1281/491]">
            <Image
              src="/hero-reference.png"
              alt="Hero Creative Design, Smart Technology, Better Solution"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      <section className="px-0 pt-2 sm:px-5 lg:px-8">
        <Reveal className="mx-auto max-w-[1170px]">
          <ServiceTicker />
        </Reveal>
      </section>

      <section id="layanan" className="scroll-mt-8 px-5 pt-4 sm:px-8 lg:px-14">
        <Reveal className="mx-auto max-w-[1120px]">
          <ServiceCards />
        </Reveal>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-12 grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:items-end">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.24em] text-terracotta">Apa yang kami lakukan</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="max-w-[850px] text-5xl font-medium leading-[0.95] tracking-[-0.06em] sm:text-7xl">
                Brand yang punya suara.
                <br />
                <span className="font-normal italic text-terracotta">Digital yang punya arah.</span>
              </h2>
            </Reveal>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.number} delay={index * 0.08}>
                <article className={`${service.color} flex min-h-[330px] flex-col rounded-[1.75rem] p-7 sm:p-8`}>
                  <span className="text-sm text-brown-soft">{service.number}</span>
                  <div className="mt-auto">
                    <h3 className="text-3xl font-medium tracking-[-0.05em]">{service.title}</h3>
                    <p className="mt-4 max-w-[340px] leading-relaxed text-brown-soft">{service.copy}</p>
                    <Link
                      href="/contact"
                      aria-label={`Diskusikan layanan ${service.title}`}
                      className="mt-7 grid h-11 w-11 place-items-center rounded-full border border-brown/20 transition duration-300 hover:rotate-45 hover:bg-brown hover:text-ivory"
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brown px-5 py-24 text-ivory sm:px-8 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.24em] text-peach">Pilihan karya</p>
              <h2 className="text-5xl font-medium leading-[0.95] tracking-[-0.06em] sm:text-7xl">
                Work with
                <br />
                <span className="font-normal italic text-peach">a little soul.</span>
              </h2>
            </div>
            <Link
              href="/project"
              className="group inline-flex items-center gap-2 self-start border-b border-ivory/30 pb-2 text-sm transition hover:border-peach hover:text-peach sm:self-auto"
            >
              Semua proyek
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-12">
            {work.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08} className={item.className}>
                <Link href="/project" className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] sm:aspect-[16/10] lg:aspect-auto lg:h-[360px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brown/75 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-peach">{item.category}</p>
                        <h3 className="mt-2 text-3xl font-medium tracking-[-0.05em] sm:text-4xl">{item.title}</h3>
                      </div>
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ivory/40 bg-brown/20 backdrop-blur-md transition duration-300 group-hover:rotate-45 group-hover:bg-peach group-hover:text-brown">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <Reveal className="mx-auto grid max-w-[1320px] gap-10 rounded-[2rem] bg-butter px-7 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.24em] text-terracotta">Punya ide di kepala?</p>
            <h2 className="max-w-[760px] text-5xl font-medium leading-[0.95] tracking-[-0.06em] sm:text-7xl">
              Mari buat jadi
              <br />
              <span className="font-normal italic text-terracotta">sesuatu yang nyata.</span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="group inline-flex h-16 items-center gap-4 self-end rounded-full bg-brown px-7 text-sm text-ivory transition duration-300 hover:-translate-y-1 hover:bg-terracotta"
          >
            Mulai ngobrol
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
