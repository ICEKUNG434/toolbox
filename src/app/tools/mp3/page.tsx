"use client";

import { useState } from "react";
import { isValidMediaUrl, type Mp3Bitrate } from "@/lib/mp3-utils";

export default function Mp3ToolPage() {
  const [url, setUrl] = useState("");
  const [bitrate, setBitrate] = useState<Mp3Bitrate>("192k");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidMediaUrl(url)) {
      setMessage("กรุณาใส่ลิงก์ http:// หรือ https:// ที่ถูกต้อง");
      return;
    }
    setMessage(`รับคำขอ MP3 (${bitrate}) แล้ว — ส่วนดาวน์โหลดจริงต้องต่อ Worker/Backend แยก`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
      <h1 className="text-2xl font-bold text-white">จัดการ / ดาวน์โหลด MP3</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="วางลิงก์ไฟล์สื่อที่ได้รับอนุญาต..."
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-500"
        />
        <select
          value={bitrate}
          onChange={(e) => setBitrate(e.target.value as Mp3Bitrate)}
          className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
        >
          <option value="128k">128 kbps</option>
          <option value="192k">192 kbps</option>
          <option value="320k">320 kbps</option>
        </select>
        <div>
          <button
            type="submit"
            className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400"
          >
            เตรียมไฟล์ MP3
          </button>
        </div>
      </form>
      {message && <p className="text-sm text-amber-300">{message}</p>}
    </div>
  );
}