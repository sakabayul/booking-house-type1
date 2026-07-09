"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchBookings } from "@/services/property-service";
import { VoucherCard } from "@/features/dashboard/components/voucher-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { BookingStatus } from "@/types";
import { CalendarCheck } from "lucide-react";

function BookingList({ status }: { status?: BookingStatus }) {
  const { data: bookings, isPending, isError } = useQuery({
    queryKey: ["bookings", status],
    queryFn: () => fetchBookings(status),
  });

  if (isPending) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <Skeleton key={i} className="h-48 w-full rounded-2xl" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-destructive">Gagal memuat data booking.</p>
    );
  }

  if (!bookings || bookings.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-muted/30 p-12 text-center">
        <CalendarCheck className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-bold text-foreground">Belum ada pesanan</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Pesanan {status === "upcoming" ? "mendatang" : status === "completed" ? "selesai" : "dibatalkan"} akan muncul di sini.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {bookings.map((booking) => (
        <VoucherCard key={booking.id} booking={booking} />
      ))}
    </div>
  );
}

export function BookingHistory() {
  return (
    <Tabs defaultValue="all">
      <TabsList>
        <TabsTrigger value="all">Semua</TabsTrigger>
        <TabsTrigger value="upcoming">Akan Datang</TabsTrigger>
        <TabsTrigger value="completed">Selesai</TabsTrigger>
        <TabsTrigger value="cancelled">Dibatalkan</TabsTrigger>
      </TabsList>
      <TabsContent value="all">
        <BookingList />
      </TabsContent>
      <TabsContent value="upcoming">
        <BookingList status="upcoming" />
      </TabsContent>
      <TabsContent value="completed">
        <BookingList status="completed" />
      </TabsContent>
      <TabsContent value="cancelled">
        <BookingList status="cancelled" />
      </TabsContent>
    </Tabs>
  );
}
