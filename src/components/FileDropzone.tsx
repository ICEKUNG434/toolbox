"use client";

import { useRef } from "react";

type FileDropzoneProps = {
  accept: string;
  label: string;
  onFileSelect: (file: File) => void;
};

export function FileDropzone({ accept, label, onFileSelect }: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file) onFileSelect(file);
      }}
      className="cursor-pointer rounded-2xl border-2 border-dashed border-slate-700 bg-slate-900/60 p-8 text-center transition hover:border-sky-500"
    >
      <p className="text-sm font-medium text-slate-200">{label}</p>
      <p className="mt-1 text-xs text-slate-500">รองรับ: {accept}</p>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFileSelect(file);
        }}
      />
    </div>
  );
}