"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils"; // sesuaikan path utils cn di proyekmu (biasanya @/lib/utils atau @/utils)

const NAV_ITEMS = [
  { href: "/locations", label: "Lokasi" },
  { href: "/why-choose-us", label: "Kenapa StayBooker" },
  { href: "/community", label: "Komunitas" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg p-1"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Building2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-foreground tracking-tight">StayBooker</span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            // Memeriksa apakah path saat ini cocok dengan href menu
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-sm font-medium transition-colors duration-200 py-1 focus-visible:outline-none focus-visible:text-primary rounded-sm",
                  isActive 
                    ? "text-primary font-bold" 
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
                
                {/* Efek Garis Bawah Indicator Aktif yang Mewah */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary rounded-full animate-in fade-in zoom-in-95 duration-300" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <Button size="lg" className="cursor-pointer font-semibold rounded-xl shadow-xs transition-all active:scale-98">
            <Link href="/listings">Pemesanan</Link>
          </Button>
        </div>
        
      </div>
    </header>
  );
}