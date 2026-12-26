import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#040810] border-t border-white/6 px-6 py-10">
      <div className="max-w-300 mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="relative w-7 h-7">
            <Image src="/images/logo.png" alt="XTYLE" fill sizes="28px" className="object-contain" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[0.85rem] font-bold text-white tracking-tight">XTYLE</span>
            <span className="text-[0.55rem] font-medium tracking-[0.18em] text-slate-500 uppercase">Technology</span>
          </div>
        </Link>

        <div className="text-slate-600 text-xs text-center">
          <p>© {new Date().getFullYear()} XTYLE Technology · Darbhanga, Bihar</p>
          <p className="mt-1">Registration No: BR-10-0073293</p>
        </div>

        <div className="flex gap-5">
          {["services", "about", "contact"].map((h) => (
            <Link key={h} href={`/#${h}`} className="text-slate-500 hover:text-slate-300 text-xs capitalize transition-colors">
              {h}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
