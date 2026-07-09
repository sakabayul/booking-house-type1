"use client";

import Image from "next/image";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { formatCurrency } from "@/utils/utils";
import type { Property } from "@/types";

interface OrderSummaryProps {
  property: Property;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
}

export function OrderSummary({ property, checkIn, checkOut, guests, nights }: OrderSummaryProps) {
  const subtotal = property.pricePerNight * nights;
  const serviceFee = Math.round(subtotal * 0.1);
  const total = subtotal + serviceFee;

  return (
    <div className="sticky top-24 space-y-6 rounded-2xl border border-border bg-card p-6">
      <h3 className="text-lg font-bold text-foreground">Ringkasan Pesanan</h3>

      <div className="flex gap-4">
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-muted">
          <Image
            src={property.images[0]}
            alt={property.name}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
        <div>
          <h4 className="font-bold text-foreground">{property.name}</h4>
          <p className="text-xs text-muted-foreground">{property.location}</p>
        </div>
      </div>

      <div className="space-y-2 border-t border-border pt-4 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Check-in</span>
          <span className="font-medium text-foreground">
            {format(new Date(checkIn), "d MMM yyyy", { locale: localeId })}
          </span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Check-out</span>
          <span className="font-medium text-foreground">
            {format(new Date(checkOut), "d MMM yyyy", { locale: localeId })}
          </span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Tamu</span>
          <span className="font-medium text-foreground">{guests} orang</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Durasi</span>
          <span className="font-medium text-foreground">{nights} malam</span>
        </div>
      </div>

      <div className="space-y-2 border-t border-border pt-4 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>
            {formatCurrency(property.pricePerNight)} x {nights} malam
          </span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Biaya layanan</span>
          <span>{formatCurrency(serviceFee)}</span>
        </div>
        <div className="flex justify-between text-base font-bold text-foreground">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}
