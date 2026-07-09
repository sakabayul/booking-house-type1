import type { Metadata } from "next";
import { BookingHistory } from "@/features/dashboard/components/booking-history";

export const metadata: Metadata = {
  title: "Pesanan Saya",
  description: "Kelola dan lihat riwayat booking akomodasi Anda.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Pesanan Saya</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Kelola booking Anda dan cetak voucher perjalanan
        </p>
      </div>
      <BookingHistory />
    </div>
  );
}
