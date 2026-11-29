"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Sparkles } from "./Icons";

const initialForm = { name: "", email: "", service: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submitForm(event) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Pesan belum berhasil dikirim. Silakan coba lagi.");
      }

      setForm(initialForm);
      setStatus("success");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Terjadi kesalahan. Silakan coba lagi.");
      setStatus("error");
    }
  }

  const fieldClass =
    "mt-2 w-full rounded-2xl border border-brown/15 bg-ivory px-4 py-3.5 text-base outline-none transition placeholder:text-brown/35 focus:border-[#008ed0] focus:ring-2 focus:ring-[#008ed0]/15";

  return (
    <div>
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#008ed0]">Tell us a little</p>
          <h2 className="mt-2 text-3xl font-medium tracking-[-0.05em]">Apa yang sedang kamu pikirkan?</h2>
        </div>
        <Sparkles className="mt-1 h-6 w-6 shrink-0 text-[#008ed0]" />
      </div>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            role="status"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="rounded-[1.5rem] bg-[#071832] p-7 text-ivory sm:p-9"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#00a9e8] text-2xl text-[#071832]">✓</span>
            <h3 className="mt-6 text-2xl font-medium tracking-[-0.04em]">Pesanmu sudah sampai.</h3>
            <p className="mt-2 leading-relaxed text-ivory/75">
              Terima kasih sudah menyapa. Tim kami akan menghubungimu secepatnya.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-6 text-sm underline decoration-ivory/40 underline-offset-4 transition hover:text-[#54caff]"
            >
              Kirim pesan lain
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submitForm} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm">
                Nama
                <input
                  className={fieldClass}
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={updateField}
                  maxLength={120}
                  placeholder="Nama panggilanmu"
                  required
                />
              </label>
              <label className="text-sm">
                Email
                <input
                  className={fieldClass}
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={updateField}
                  maxLength={254}
                  placeholder="email@kamu.com"
                  required
                />
              </label>
            </div>
            <label className="mt-5 block text-sm">
              Kamu tertarik dengan...
              <select className={fieldClass} name="service" value={form.service} onChange={updateField}>
                <option value="">Pilih apa yang mau dibuat!</option>
                <option value="Brand & digital design">Brand & digital design</option>
                <option value="Web development">Web development</option>
                <option value="Apps & IT solutions">Apps & IT solutions</option>
                <option value="Belum yakin, mau ngobrol dulu">Belum yakin, mau ngobrol dulu</option>
              </select>
            </label>
            <label className="mt-5 block text-sm">
              Ceritakan sedikit tentang idemu
              <textarea
                className={`${fieldClass} min-h-[145px] resize-y`}
                name="message"
                value={form.message}
                onChange={updateField}
                maxLength={5000}
                placeholder="Apa yang ingin kamu wujudkan?"
                required
              />
            </label>
            {status === "error" && (
              <p role="alert" className="mt-4 rounded-xl bg-[#ffe9e2] px-4 py-3 text-sm text-[#6b2b1d]">
                {errorMessage}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-[#071832] px-6 py-4 text-sm text-ivory transition duration-300 hover:-translate-y-0.5 hover:bg-[#008ed0] disabled:cursor-wait disabled:opacity-70"
            >
              {status === "sending" ? "Mengirim..." : "Kirim cerita"}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </button>
            <p className="mt-4 text-xs leading-relaxed text-brown-soft">
              Informasimu hanya digunakan untuk menanggapi pesan ini.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
