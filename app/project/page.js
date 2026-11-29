import Link from "next/link";
import { ArrowUpRight } from "../../components/Icons";
import Reveal from "../../components/Reveal";
import { createSupabaseClient, isSupabaseConfigured } from "../../lib/supabaseClient";

export const metadata = { title: "Proyek pilihan" };

const previewProjects = [
  {
    id: "preview-1",
    title: "CreativeTech",
    category: "Brand identity · Website",
    description: "Ruang digital hangat untuk ritual harian.",
    thumbnail_url:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "preview-2",
    title: "Kebun Kota",
    category: "Digital product · UI/UX",
    description: "Membuat hidup hijau terasa lebih dekat.",
    thumbnail_url:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "preview-3",
    title: "Temu Kembali",
    category: "Web development · Strategy",
    description: "Platform komunitas untuk cerita lokal.",
    thumbnail_url:
      "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: "preview-4",
    title: "CreativeTech",
    category: "E-commerce · Creative direction",
    description: "Pengalaman belanja yang terasa personal.",
    thumbnail_url:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85"
  }
];

async function getProjects() {
  if (!isSupabaseConfigured()) {
    return { projects: previewProjects, mode: "preview", error: null };
  }

  const supabase = createSupabaseClient();
  const { data, error } = await supabase
    .from("projects")
    .select("id, title, category, thumbnail_url, description")
    .order("id", { ascending: true });

  if (error) {
    console.error("Failed to load projects from Supabase:", error.message);
    return { projects: [], mode: "live", error: "Proyek belum dapat dimuat. Silakan coba lagi nanti." };
  }

  return { projects: data ?? [], mode: "live", error: null };
}

export default async function ProjectPage() {
  const { projects, mode, error } = await getProjects();

  return (
    <main className="px-5 pb-24 pt-16 sm:px-8 lg:px-14 lg:pb-32 lg:pt-24">
      <div className="mx-auto max-w-[1120px]">
        <Reveal className="mb-14 flex flex-col justify-between gap-8 sm:mb-20 md:flex-row md:items-end">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.24em] text-[#008ed0]">Selected work · 2022—26</p>
            <h1 className="text-6xl font-medium leading-[0.92] tracking-[-0.07em] sm:text-8xl">
              Karya yang
              <br />
              <span className="ml-10 font-normal italic text-[#008ed0] sm:ml-20">punya cerita.</span>
            </h1>
          </div>
          <p className="max-w-[300px] leading-relaxed text-brown-soft">
            Setiap proyek berawal dari rasa ingin tahu. Ini beberapa ide yang kami bantu tumbuhkan.
          </p>
        </Reveal>

        {mode === "preview" && (
          <p className="mb-6 rounded-2xl border border-[#008ed0]/20 bg-butter px-5 py-4 text-sm text-brown-soft">
            Menampilkan contoh tampilan. Atur kredensial Supabase dan isi tabel <code>projects</code>{" "}
            untuk menampilkan proyek milikmu.
          </p>
        )}
        {error && (
          <p role="status" className="mb-6 rounded-2xl border border-[#008ed0]/30 bg-butter px-5 py-4 text-sm">
            {error}
          </p>
        )}
        {!error && projects.length === 0 && (
          <div className="rounded-[2rem] bg-[#071832] px-7 py-12 text-center text-ivory sm:px-12">
            <h2 className="text-3xl font-medium tracking-[-0.04em]">Ruang untuk cerita berikutnya.</h2>
            <p className="mt-3 text-brown-soft">Belum ada proyek yang dipublikasikan.</p>
          </div>
        )}
        <div className="grid auto-rows-[250px] gap-4 sm:auto-rows-[310px] sm:grid-cols-2 lg:auto-rows-[360px] lg:grid-cols-[1.2fr_0.8fr]">
          {projects.map((project, index) => {
            const layout = [
              "sm:col-span-2 lg:col-span-1 lg:row-span-1",
              "sm:col-span-1 lg:col-span-1 lg:row-span-1 lg:mt-16",
              "sm:col-span-1 lg:col-span-1 lg:row-span-1 lg:-mt-12",
              "sm:col-span-2 lg:col-span-1 lg:row-span-1"
            ][index % 4];
            return (
              <Reveal key={project.id} delay={(index % 4) * 0.07} className={layout}>
                <article className="group relative h-full min-h-[250px] overflow-hidden rounded-[1.7rem] bg-[#071832] transition duration-500 hover:bg-[#008ed0] sm:min-h-[310px] lg:min-h-0">
                  {project.thumbnail_url && (
                    <div
                      className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105 group-hover:opacity-20"
                      style={{ backgroundImage: `url("${project.thumbnail_url}")` }}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071832]/90 via-[#071832]/10 to-transparent opacity-90 transition-opacity group-hover:opacity-50" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-ivory transition-colors sm:p-8">
                    <span className="mb-3 text-xs uppercase tracking-[0.18em] text-[#54caff] transition-colors group-hover:text-ivory">
                      {project.category}
                    </span>
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h2 className="text-3xl font-medium tracking-[-0.05em] sm:text-4xl">{project.title}</h2>
                        {project.description && (
                          <p className="mt-2 max-w-md text-sm text-ivory/80">{project.description}</p>
                        )}
                      </div>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ivory/60 transition duration-300 group-hover:rotate-45 group-hover:bg-ivory group-hover:text-[#008ed0]">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-[#071832] px-7 py-9 text-ivory sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#54caff]">Punya tantangan serupa?</p>
            <p className="mt-2 text-2xl font-medium tracking-[-0.04em]">Mari buat cerita berikutnya bersama.</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#00a9e8] px-5 py-3 text-sm text-[#071832] transition hover:bg-[#54caff]"
          >
            Mulai ngobrol <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
