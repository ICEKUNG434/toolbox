"use client";

import { useState } from "react";
import { FileDropzone } from "@/components/FileDropzone";
import { formatFileSize, isSupportedDoc } from "@/lib/docs-utils";

export default function DocsToolPage() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");

  const handleSelect = (selected: File) => {
    if (!isSupportedDoc(selected.name)) {
      setStatus("ไฟล์นี้ยังไม่รองรับในเดโม่");
      return;
    }
    setFile(selected);
    setStatus(`พร้อมแปลง: ${selected.name} (${formatFileSize(selected.size)})`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
      <h1 className="text-2xl font-bold text-white">แปลงเอกสาร</h1>
      <FileDropzone
        accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.csv"
        label="ลากวางไฟล์เอกสารหรือคลิกเพื่อเลือก"
        onFileSelect={handleSelect}
      />
      {status && <p className="text-sm text-sky-300">{status}</p>}
      {file && (
        <button
          type="button"
          onClick={() => setStatus(`จำลองการแปลง ${file.name} เสร็จสิ้น (รอต่อไลบรารีจริง)`)}
          className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400"
        >
          เริ่มแปลงเอกสาร
        </button>
      )}
    </div>
  );
}