"use client";

import Image from "next/image";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { MapPin, Calendar, Users, Printer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/utils/utils";
import type { Booking } from "@/types";

interface VoucherCardProps {
  booking: Booking;
}

const STATUS_LABELS: Record<Booking["status"], string> = {
  upcoming: "Akan Datang",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

const STATUS_VARIANT: Record<Booking["status"], "default" | "accent" | "destructive"> = {
  upcoming: "default",
  completed: "accent",
  cancelled: "destructive",
};

export function VoucherCard({ booking }: VoucherCardProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card print:border-0 print:shadow-none">
      <div className="flex flex-col md:flex-row">
        <div className="relative h-48 w-full md:h-auto md:w-64 shrink-0">
          <Image
            src={booking.propertyImage}
            alt={booking.propertyName}
            fill
            className="object-cover"
            sizes="256px"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-foreground">{booking.propertyName}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" /> {booking.location}
                </p>
              </div>
              <Badge variant={STATUS_VARIANT[booking.status]}>
                {STATUS_LABELS[booking.status]}
              </Badge>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Check-in</p>
                  <p className="font-medium text-foreground">
                    {format(new Date(booking.checkIn), "d MMM yyyy", { locale: localeId })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Check-out</p>
                  <p className="font-medium text-foreground">
                    {format(new Date(booking.checkOut), "d MMM yyyy", { locale: localeId })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Tamu</p>
                  <p className="font-medium text-foreground">{booking.guests} orang</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
            <div>
              <p className="text-xs text-muted-foreground">Kode Booking</p>
              <p className="font-mono text-sm font-bold text-foreground">{booking.bookingCode}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="text-lg font-bold text-foreground">
                {formatCurrency(booking.totalPrice)}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrint}
              className="print:hidden"
            >
              <Printer className="mr-2 h-4 w-4" />
              Cetak Voucher
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
