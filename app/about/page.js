import Link from "next/link";
import { ArrowUpRight, Sparkles } from "../../components/Icons";
import Reveal from "../../components/Reveal";

const principles = [
  {
    number: "01",
    title: "Empati sebelum estetika",
    copy: "Kami mulai dengan mendengar. Desain yang baik bukan hanya enak dilihat, tapi terasa tepat bagi orang yang menggunakannya.",
    color: "bg-peach"
  },
  {
    number: "02",
    title: "Logika yang membumi",
    copy: "Teknologi seharusnya mengurangi kerumitan, bukan menambah jargon. Kami mencari solusi yang sederhana, aman, dan siap berkembang.",
    color: "bg-butter"
  },
  {
    number: "03",
    title: "Kerja bareng, bukan serah-terima",
    copy: "Kami mengajak timmu dalam prosesnya. Hasil terbaik lahir ketika strategi, desain, dan engineering duduk di meja yang sama.",
    color: "bg-sage"
  }
];

export const metadata = { title: "Tentang kami" };

export default function AboutPage() {
  return (
    <main className="px-5 pb-24 pt-16 sm:px-8 lg:px-14 lg:pb-32 lg:pt-24">
      <section className="mx-auto grid max-w-[1320px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Reveal>
            <p className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-terracotta">
              <Sparkles className="h-4 w-4" /> Sedikit tentang kami
            </p>
            <h1 className="text-balance text-6xl font-medium leading-[0.93] tracking-[-0.07em] sm:text-8xl">
              Kami percaya
              <br />
              <span className="ml-8 font-normal italic text-terracotta sm:ml-16">rasa & logika</span>
              <br />
              bisa akur.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-9 max-w-[460px] space-y-5 text-lg leading-relaxed text-brown-soft sm:ml-10">
              <p>
                CreativeTech adalah studio independen untuk brand dan bisnis yang ingin melangkah lebih
                jauh di dunia digital—tanpa lupa siapa yang mereka layani.
              </p>
              <p>
                Kami mempertemukan desainer yang penasaran, developer yang peduli detail, dan
                pemikiran strategis yang selalu dimulai dari manusia.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-brown/20 px-5 py-3 text-sm transition hover:border-terracotta hover:bg-terracotta hover:text-ivory sm:ml-10"
            >
              Mari bikin sesuatu
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>

        <div className="relative mx-auto min-h-[690px] w-full max-w-[660px] pb-10 sm:min-h-[790px]">
          <div className="blob absolute right-[4%] top-[6%] h-[440px] w-[82%] rotate-[-9deg] bg-peach/60 sm:h-[530px]" />
          <div className="absolute left-[3%] top-[12%] z-10 w-[83%] rotate-[-5deg] rounded-[2rem] bg-butter p-7 shadow-soft transition duration-500 hover:z-30 hover:rotate-[-1deg] hover:scale-[1.02] sm:p-10">
            <span className="mb-12 block text-xs uppercase tracking-[0.22em] text-brown-soft">Our north star</span>
            <p className="max-w-[410px] text-4xl font-medium leading-[1.02] tracking-[-0.06em] sm:text-5xl">
              Make useful things feel{" "}
              <span className="font-normal italic text-terracotta">wonderful.</span>
            </p>
            <span className="mt-10 block text-sm text-brown-soft">Sederhana, tapi bukan seadanya.</span>
          </div>
          <div className="absolute right-[2%] top-[40%] z-20 w-[72%] rotate-[6deg] rounded-[2rem] bg-terracotta p-6 text-ivory shadow-soft transition duration-500 hover:rotate-[2deg] hover:scale-[1.02] sm:p-8">
            <span className="text-xs uppercase tracking-[0.22em] text-ivory/70">A little reminder</span>
            <p className="mt-8 text-3xl font-medium leading-[1.03] tracking-[-0.05em] sm:text-4xl">
              Technology is a tool.
              <br />
              People are the point.
            </p>
            <div className="mt-8 flex justify-end">
              <span className="rounded-full border border-ivory/40 px-4 py-2 text-xs">Design × IT</span>
            </div>
          </div>
          <div className="absolute bottom-[2%] left-[8%] z-30 w-[69%] rotate-[-3deg] rounded-[2rem] bg-sage p-6 shadow-soft transition duration-500 hover:rotate-0 hover:scale-[1.03] sm:p-8">
            <span className="text-xs uppercase tracking-[0.22em] text-brown-soft">How we work</span>
            <p className="mt-7 text-3xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-4xl">
              Curious minds.
              <br />
              Thoughtful hands.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-brown-soft">
              Crafted with care <Sparkles className="h-4 w-4 text-terracotta" />
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-[1320px] border-t border-brown/10 pt-14">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.24em] text-terracotta">What guides us</p>
          <h2 className="mb-10 text-4xl font-medium tracking-[-0.06em] sm:text-6xl">Cara kami berkarya.</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {principles.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.08}>
              <article className={`${item.color} h-full min-h-[260px] rounded-[1.75rem] p-7 sm:p-8`}>
                <span className="text-sm text-brown-soft">{item.number}</span>
                <h3 className="mt-10 text-2xl font-medium tracking-[-0.04em]">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-brown-soft">{item.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
