import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "../../../components/Icons";
import Reveal from "../../../components/Reveal";
import { getService, services } from "../../../lib/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);

  return service
    ? { title: service.title, description: service.description }
    : { title: "Layanan" };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) notFound();

  return (
    <main className="px-5 pb-24 pt-16 sm:px-8 lg:px-14 lg:pb-32 lg:pt-24">
      <div className="mx-auto max-w-[1120px]">
        <Reveal>
          <Link href="/#layanan" className="text-sm text-brown-soft transition hover:text-[#008ed0]">
            ← Kembali ke layanan
          </Link>
          <p className="mt-12 text-xs uppercase tracking-[0.24em] text-[#008ed0]">
            {service.category}
          </p>
          <h1 className="mt-4 max-w-4xl text-5xl font-medium leading-[0.95] tracking-[-0.07em] sm:text-7xl">
            {service.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brown-soft">{service.description}</p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          <div
            className="flex min-h-[260px] items-center justify-center rounded-[1.75rem] bg-[#071832] p-8 text-center text-ivory sm:min-h-[380px]"
          >
            <div>
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#00a9e8] text-2xl text-[#071832]">
                +
              </span>
              <p className="mt-5 text-sm text-ivory">Placeholder gambar / konten utama</p>
              <p className="mt-1 text-xs text-ivory/65">{service.placeholder}</p>
            </div>
          </div>
          <aside className="flex min-h-[220px] flex-col justify-between rounded-[1.75rem] bg-[#092247] p-7 text-ivory sm:p-9">
            <span className="text-xs uppercase tracking-[0.2em] text-[#54caff]">Placeholder informasi</span>
            <div>
              <h2 className="text-2xl font-medium tracking-[-0.04em]">Tentang layanan ini</h2>
              <p className="mt-3 leading-relaxed text-ivory/75">
                Ganti bagian ini dengan informasi, manfaat, dan detail layanan {service.title.toLowerCase()}.
              </p>
            </div>
          </aside>
        </Reveal>

        <section className="mt-16">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.24em] text-[#008ed0]">Konten layanan</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
              Placeholder grid untuk {service.title.toLowerCase()}
            </h2>
          </Reveal>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Detail layanan", "Proses pengerjaan", "Contoh hasil"].map((item, index) => (
              <Reveal key={item} delay={index * 0.06}>
                <article className="min-h-[190px] rounded-[1.5rem] bg-[#071832] p-6 text-ivory">
                  <span className="text-sm" style={{ color: service.accent }}>0{index + 1}</span>
                  <h3 className="mt-8 text-xl font-medium">{item}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">
                    Placeholder konten — silakan ganti dengan informasi layanan yang sesuai.
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-12 flex flex-col items-start justify-between gap-5 rounded-[1.75rem] bg-[#071832] p-7 text-ivory sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-peach">Siap mulai?</p>
            <h2 className="mt-2 text-2xl font-medium">Ceritakan kebutuhan {service.title.toLowerCase()} Anda.</h2>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#00a9e8] px-5 py-3 text-sm text-[#071832] transition hover:bg-[#54caff]">
            Hubungi kami <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
