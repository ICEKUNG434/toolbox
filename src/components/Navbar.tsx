import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-white">
          Tool<span className="text-sky-400">Box</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm text-slate-300">
          <Link href="/tools/docs" className="hover:text-white">
            เอกสาร
          </Link>
          <Link href="/tools/mp3" className="hover:text-white">
            MP3
          </Link>
          <Link href="/tools/image" className="hover:text-white">
            รูปภาพ
          </Link>
          <Link href="/about" className="hover:text-white">
            วิธีใช้
          </Link>
          <a
            href="https://github.com/ICEKUNG434/toolbox"
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-slate-700 px-3 py-1.5 hover:border-slate-500 hover:text-white"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}