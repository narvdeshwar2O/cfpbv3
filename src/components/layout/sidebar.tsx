"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/constants/navigation";
import Image from "next/image";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 h-full shrink-0 border-r border-slate-200 bg-slate-900 flex flex-col p-3 shadow-xl shadow-slate-900/10 z-10">
      <div className="flex flex-col items-center justify-center mb-8 mt-3 shrink-0">
        <div className="w-[90%]! bg-tranparent flex items-center justify-center mb-1">
           <Image src="/logo.png" alt="Logo" width={259} height={80} className="w-full h-full object-contain" />
        </div>
        <h2 className="text-white font-bold tracking-wider text-[28px]">NAFIS</h2>
        <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">Dashboard</p>
      </div>

      <nav className="flex flex-col gap-1.5 flex-1 overflow-y-auto pr-2">
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "w-full flex items-center gap-3 py-3 px-4 rounded-xl text-[18px] font-semibold transition-all duration-200 group",
                isActive
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/20"
                  : "text-slate-100 hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon
                className={cn(
                  "w-6 h-6 transition-transform duration-200",
                  isActive ? "text-white" : "text-slate-300 group-hover:text-white group-hover:scale-110"
                )}
              />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
