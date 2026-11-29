import Link from "next/link";
import { ArrowUpRight } from "../../../components/Icons";
import Reveal from "../../../components/Reveal";

export const metadata = {
  title: "IT Developer",
  description: "Pilihan paket pembuatan website untuk kebutuhan bisnis."
};

const plans = [
  {
    name: "Starter",
    price: "1,490",
    previousPrice: "2.000.000",
    support: "Gratis dukungan 3 bulan",
    action: "Launch My Site",
    features: [
      "Responsif untuk perangkat mobile",
      "Hosting dan domain gratis",
      "SSL gratis",
      "Penyimpanan dasar",
      "5–10 halaman",
      "Hingga 100 media",
      "Tombol WhatsApp dan telepon",
      "Google Maps",
      "Template Envato"
    ]
  },
  {
    name: "Business",
    price: "2,490",
    previousPrice: "3.000.000",
    support: "Gratis dukungan 6 bulan",
    action: "Grow My Business",
    featured: true,
    features: [
      "Responsif untuk perangkat mobile",
      "Hosting dan domain gratis",
      "SSL gratis",
      "Penyimpanan medium dan 10 email",
      "10–15 halaman",
      "Hingga 200 media",
      "Tombol WhatsApp dan telepon",
      "Google Maps",
      "Template Envato kustom",
      "Slider gambar",
      "Animasi masuk",
      "Artikel blog",
      "Logo gratis"
    ]
  },
  {
    name: "Premium",
    price: "3,490",
    previousPrice: "4.000.000",
    support: "Dukungan penuh gratis",
    action: "Scale with Us",
    features: [
      "Responsif untuk perangkat mobile",
      "Hosting dan domain gratis",
      "SSL gratis",
      "Penyimpanan dan email tanpa batas",
      "15–20 halaman",
      "Hingga 500 media",
      "Tombol WhatsApp dan telepon",
      "Google Maps",
      "Template Envato kustom",
      "Slider gambar",
      "Animasi masuk",
      "Artikel blog",
      "Logo dan kartu nama gratis",
      "Formulir kontak",
      "Popup",
      "SEO on-page",
      "Optimasi kecepatan"
    ]
  },
  {
    name: "E-Commerce",
    price: "4,990",
    previousPrice: "6.500.000",
    support: "Dukungan penuh gratis",
    action: "Sell Online",
    features: [
      "Responsif untuk perangkat mobile",
      "Hosting dan domain gratis",
      "SSL gratis",
      "Penyimpanan dan email tanpa batas",
      "15–20 halaman",
      "Unggah hingga 50 produk",
      "Tombol WhatsApp dan telepon",
      "Google Maps",
      "Template Envato kustom",
      "Slider gambar",
      "Animasi masuk",
      "Artikel blog",
      "Logo dan kartu nama gratis",
      "Formulir kontak",
      "Popup",
      "SEO on-page",
      "Optimasi kecepatan",
      "Setup payment gateway"
    ]
  }
];

export default function ITDeveloperPage() {
  return (
    <main className="px-5 pb-24 pt-16 sm:px-8 lg:px-14 lg:pb-32 lg:pt-24">
      <div className="mx-auto max-w-[1120px]">
        <Reveal>
          <Link href="/project" className="text-sm text-brown-soft transition hover:text-[#008ed0]">
            ← Kembali ke semua proyek
          </Link>
          <p className="mt-12 text-xs uppercase tracking-[0.24em] text-[#008ed0]">IT Developer · Paket website</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-medium leading-[0.95] tracking-[-0.07em] sm:text-7xl">
            Paket website
            <br />
            <span className="font-normal italic text-[#008ed0]">untuk bisnismu.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brown-soft">
            Pilih paket yang sesuai kebutuhan. Harga dan fitur ini sementara mengikuti referensi yang diberikan.
          </p>
        </Reveal>

        <section className="mt-12">
          <Reveal className="mb-7 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#008ed0]">Paket all-in-one</p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.05em] sm:text-4xl">
              Domain, hosting, dan dukungan
            </h2>
          </Reveal>
          <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan, index) => (
              <Reveal key={plan.name} delay={index * 0.06}>
                <article
                  className={`flex h-full flex-col rounded-[1.5rem] p-6 ${
                    plan.featured
                      ? "bg-[#008ed0] text-[#071832]"
                      : "bg-[#071832] text-ivory"
                  }`}
                >
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">{plan.name}</h3>
                  <div className="mt-5 border-y border-current/20 py-5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm">IDR</span>
                      <span className="text-4xl font-semibold tracking-[-0.05em]">{plan.price}</span>
                      <span className="text-xl">k</span>
                    </div>
                    <p className="mt-1 text-center text-sm opacity-65">
                      <span className="line-through">{plan.previousPrice}</span> / tahun
                    </p>
                  </div>

                  <h4 className="mt-5 text-sm font-semibold">Fitur:</h4>
                  <ul className="mt-3 space-y-0">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-2 border-b border-current/10 py-2 text-sm leading-snug"
                      >
                        <span aria-hidden="true" className="shrink-0 font-semibold text-[#54caff]">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`mt-auto inline-flex items-center justify-between gap-3 rounded-full px-4 py-3 text-sm font-medium transition ${
                      plan.featured
                        ? "bg-[#071832] text-ivory hover:bg-[#092247]"
                        : "bg-[#00a9e8] text-[#071832] hover:bg-[#54caff]"
                    }`}
                  >
                    {plan.action}
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </Link>
                  <p className="mt-3 text-center text-xs opacity-70">{plan.support}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
