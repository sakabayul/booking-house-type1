"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { differenceInDays, parseISO } from "date-fns";
import { Star, Users, Bed, Bath } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/utils/utils";
import { useBookingStore } from "@/stores/search-store";
import type { Property } from "@/types";

interface BookingCardProps {
  property: Property;
}

export function BookingCard({ property }: BookingCardProps) {
  const router = useRouter();
  const setDraft = useBookingStore((s) => s.setDraft);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const nights =
    checkIn && checkOut
      ? Math.max(differenceInDays(parseISO(checkOut), parseISO(checkIn)), 1)
      : 0;

  const subtotal = property.pricePerNight * nights;
  const serviceFee = nights > 0 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + serviceFee;

  const handleBook = () => {
    if (!checkIn || !checkOut || nights <= 0) return;
    setDraft({
      propertyId: property.id,
      checkIn,
      checkOut,
      guests,
      nights,
    });
    router.push(`/checkout?propertyId=${property.id}`);
  };

  return (
    <div className="sticky top-24 space-y-6 rounded-2xl border border-border bg-card p-6 shadow-lg">
      <div className="flex items-baseline justify-between">
        <div>
          <span className="text-2xl font-bold text-foreground">
            {formatCurrency(property.pricePerNight)}
          </span>
          <span className="text-sm text-muted-foreground"> / malam</span>
        </div>
        <div className="flex items-center gap-1 text-sm font-semibold text-accent">
          <Star className="h-4 w-4 fill-current" />
          {property.rating}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="detail-checkin">Check-in</Label>
          <Input
            id="detail-checkin"
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="detail-checkout">Check-out</Label>
          <Input
            id="detail-checkout"
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="mt-1"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="detail-guests">Jumlah Tamu</Label>
        <Input
          id="detail-guests"
          type="number"
          min={1}
          max={property.maxGuests}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="mt-1"
        />
      </div>

      <div className="flex gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <Users className="h-4 w-4" /> {property.maxGuests} tamu
        </span>
        <span className="flex items-center gap-1">
          <Bed className="h-4 w-4" /> {property.bedrooms} kamar
        </span>
        <span className="flex items-center gap-1">
          <Bath className="h-4 w-4" /> {property.bathrooms} kamar mandi
        </span>
      </div>

      {nights > 0 && (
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
          <div className="flex justify-between font-bold text-foreground">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      )}

      <Button
        className="w-full rounded-xl md:rounded-full"
        size="lg"
        onClick={handleBook}
        disabled={!checkIn || !checkOut || nights <= 0}
      >
        Pesan Sekarang
      </Button>
    </div>
  );
}
