export const services = [
  {
    slug: "design",
    title: "Design",
    category: "Desain & branding",
    description: "Desain grafis kreatif untuk kebutuhan branding, promosi, dan media digital Anda.",
    accent: "#bb75f4",
    placeholder: "Area untuk layanan desain dan branding"
  },
  {
    slug: "multimedia",
    title: "Multimedia",
    category: "Video & multimedia",
    description: "Video editing, animasi, dan konten multimedia berkualitas untuk berbagai keperluan.",
    accent: "#ff4f8b",
    placeholder: "Area untuk layanan video dan multimedia"
  },
  {
    slug: "service-komputer-laptop",
    title: "Service Komputer & Laptop",
    category: "Perbaikan perangkat",
    description: "Perbaikan hardware dan software, install ulang, upgrade, dan perawatan perangkat.",
    accent: "#ff9238",
    placeholder: "Area untuk layanan komputer dan laptop"
  },
  {
    slug: "it-infrastruktur",
    title: "IT Infrastruktur",
    category: "Jaringan & infrastruktur",
    description: "Perencanaan, instalasi, dan manajemen jaringan untuk kinerja bisnis yang optimal.",
    accent: "#92d65c",
    placeholder: "Area untuk layanan IT dan jaringan"
  },
  {
    slug: "pemasangan-cctv",
    title: "Pemasangan CCTV",
    category: "Keamanan & CCTV",
    description: "Pemasangan CCTV berkualitas tinggi untuk keamanan rumah, kantor, dan bisnis Anda.",
    accent: "#12c7ef",
    placeholder: "Area untuk layanan CCTV dan keamanan"
  }
];

export function getService(slug) {
  return services.find((service) => service.slug === slug);
}
