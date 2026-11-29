import ContactForm from "../../components/ContactForm";
import Reveal from "../../components/Reveal";

export const metadata = { title: "Hubungi kami" };

export default function ContactPage() {
  return (
    <main className="relative isolate min-h-[75vh] overflow-hidden px-5 pb-24 pt-16 sm:px-8 lg:px-14 lg:pb-32 lg:pt-24">
      <div className="blob pointer-events-none absolute -right-20 top-24 -z-10 h-[420px] w-[420px] bg-[#00a9e8]/10 blur-[1px] sm:right-[8%] sm:h-[540px] sm:w-[540px]" />
      <div className="pointer-events-none absolute right-[19%] top-[35%] -z-10 h-[220px] w-[220px] rounded-full bg-[#54caff]/15 blur-[1px]" />
      <div className="mx-auto grid max-w-[1120px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="pt-4">
          <Reveal>
            <p className="mb-6 text-xs uppercase tracking-[0.24em] text-[#008ed0]">Let&apos;s make it happen</p>
            <h1 className="text-6xl font-medium leading-[0.91] tracking-[-0.07em] sm:text-8xl">
              Cerita
              <br />
              <span className="ml-8 font-normal italic text-[#008ed0] sm:ml-14">dimulai</span>
              <br />
              di sini.
            </h1>
            <p className="mt-8 max-w-[390px] text-lg leading-relaxed text-brown-soft">
              Proyek baru, ide setengah matang, atau sekadar ingin berkenalan—kami selalu senang
              mendengar ceritamu.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-12 inline-flex rotate-[-4deg] rounded-[1.5rem] bg-[#071832] px-6 py-5 text-ivory shadow-soft">
            <p className="text-lg font-medium">
              Tak harus punya brief sempurna.
              <br />
              <span className="font-normal italic text-[#54caff]">Mulai dari halo saja. ✳</span>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.12} className="rounded-[2rem] border border-[#071832]/10 bg-ivory p-6 shadow-soft backdrop-blur-sm sm:p-10">
          <ContactForm />
        </Reveal>
      </div>
    </main>
  );
}
