"use client";

import Link from "next/link";
import { useState } from "react";

const TOOLS = [
  {
    id: "docs",
    title: "แปลงเอกสาร",
    subtitle: "Document Converter",
    description: "แปลง PDF ↔ รูปภาพ, รวม/แยกหน้า PDF และจัดการเอกสารพื้นฐาน",
    href: "/tools/docs",
    badge: "Client-side",
    icon: "📄",
  },
  {
    id: "mp3",
    title: "ดาวน์โหลด / จัดการ MP3",
    subtitle: "Audio & MP3 Tools",
    description: "แปลงไฟล์เสียงหรือวิดีโอเป็น MP3, เลือกคุณภาพ 128–320 kbps",
    href: "/tools/mp3",
    badge: "Beta",
    icon: "🎵",
  },
  {
    id: "image",
    title: "บีบอัดและแปลงรูปภาพ",
    subtitle: "Image Utilities",
    description: "ย่อขนาดรูปภาพ แปลง JPG / PNG / WebP ในเบราว์เซอร์",
    href: "/tools/image",
    badge: "Client-side",
    icon: "🖼️",
  },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const filtered = TOOLS.filter((t) => {
    const q = query.trim().toLowerCase();
    return (
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.subtitle.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <section className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          รวมเครื่องมือแปลงไฟล์และจัดการสื่อครบในที่เดียว
        </h1>
        <p className="mt-3 text-sm text-slate-400">
          เลือกเมนูที่ต้องการด้านล่างเพื่อเริ่มใช้งาน
        </p>
        <div className="mx-auto mt-6 max-w-md">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาเครื่องมือ เช่น PDF, MP3, รูปภาพ..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 outline-none focus:border-sky-500"
          />
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) => (
          <Link
            key={tool.id}
            href={tool.href}
            className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-sky-500/70"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 text-2xl">
                  {tool.icon}
                </span>
                <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-xs text-sky-300">
                  {tool.badge}
                </span>
              </div>
              <h2 className="text-lg font-semibold text-white group-hover:text-sky-300">
                {tool.title}
              </h2>
              <p className="text-xs text-slate-500">{tool.subtitle}</p>
              <p className="mt-3 text-sm text-slate-400">{tool.description}</p>
            </div>
            <div className="mt-6 text-sm font-medium text-sky-400">เปิดเครื่องมือ →</div>
          </Link>
        ))}
      </section>
    </div>
  );
}