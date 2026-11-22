import { NextResponse } from "next/server";
import { createSupabaseClient, isSupabaseConfigured } from "../../../lib/supabaseClient";

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const service = typeof payload.service === "string" ? payload.service.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Nama, email, dan pesan wajib diisi." }, { status: 400 });
  }
  if (name.length > 120 || email.length > 254 || service.length > 120 || message.length > 5000) {
    return NextResponse.json({ error: "Ada isian yang melebihi batas panjang." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Format email belum valid." }, { status: 400 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Form belum tersambung. Silakan coba lagi setelah konfigurasi Supabase tersedia." },
      { status: 503 }
    );
  }

  const supabase = createSupabaseClient();
  const { error } = await supabase.from("inquiries").insert([{ name, email, service, message }]);

  if (error) {
    console.error("Failed to save inquiry to Supabase:", error.message);
    return NextResponse.json(
      { error: "Pesan belum berhasil dikirim. Silakan coba lagi sebentar lagi." },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
