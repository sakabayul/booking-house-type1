import Link from "next/link";
import { Building2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Building2 className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">StayBooker</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Platform booking akomodasi premium untuk hotel, villa, rumah, dan resort di seluruh
              Indonesia.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-foreground">Kategori</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/listings?category=hotel" className="hover:text-foreground transition-colors">
                  Hotel
                </Link>
              </li>
              <li>
                <Link href="/listings?category=villa" className="hover:text-foreground transition-colors">
                  Villa
                </Link>
              </li>
              <li>
                <Link href="/listings?category=house" className="hover:text-foreground transition-colors">
                  Rumah
                </Link>
              </li>
              <li>
                <Link href="/listings?category=resort" className="hover:text-foreground transition-colors">
                  Resort
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-foreground">Bantuan</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Pusat Bantuan</li>
              <li>Kebijakan Pembatalan</li>
              <li>Kebijakan Privasi</li>
              <li>Syarat & Ketentuan</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-foreground">Kontak</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>support@staybooker.id</li>
              <li>+62 21 1234 5678</li>
              <li>Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} DWS Studio Indonesia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
