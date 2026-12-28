"use client";

import { useEffect, useState } from "react";
import { FileDropzone } from "@/components/FileDropzone";

export default function ImageToolPage() {
  const [fileName, setFileName] = useState<string>("toolbox-converted");
  const [preview, setPreview] = useState<string | null>(null);
  const [quality, setQuality] = useState(0.8);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleSelect = (file: File) => {
    const baseName = file.name.replace(/\.[^/.]+$/, "") || "toolbox-converted";
    setFileName(baseName);
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
  };

  const handleDownloadWebp = () => {
    if (!preview) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `${fileName}.webp`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        },
        "image/webp",
        quality
      );
    };
    img.src = preview;
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
      <h1 className="text-2xl font-bold text-white">บีบอัดและแปลงรูปภาพ</h1>
      <FileDropzone
        accept="image/png,image/jpeg,image/webp"
        label="ลากวางรูปภาพเพื่อแปลงเป็น WebP"
        onFileSelect={handleSelect}
      />
      {preview && (
        <div className="space-y-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Preview"
            className="max-h-72 rounded-xl border border-slate-800"
          />
          <label className="block text-sm text-slate-300">
            คุณภาพ: {Math.round(quality * 100)}%
            <input
              type="range"
              min={0.2}
              max={1}
              step={0.05}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="mt-2 block w-full"
            />
          </label>
          <button
            type="button"
            onClick={handleDownloadWebp}
            className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-400"
          >
            ดาวน์โหลด WebP
          </button>
        </div>
      )}
    </div>
  );
}