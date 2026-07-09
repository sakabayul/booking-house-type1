import type { Metadata } from "next";
import { BookingHistory } from "@/features/dashboard/components/booking-history";
import { MainContent } from "@/components/common";

export const metadata: Metadata = {
  title: "Pesanan Saya",
  description: "Kelola dan lihat riwayat booking akomodasi Anda.",
};

export default function DashboardPage() {
  return (
    <MainContent className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-border">
        <div className="space-y-0.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Pesanan Saya
          </h1>
          <p className="text-xs sm:text-sm text-foreground">
            Kelola booking Anda dan cetak voucher perjalanan
          </p>
        </div>
      </div>

      {/* Order List Container */}
      <BookingHistory />
    </MainContent>
  );
}
