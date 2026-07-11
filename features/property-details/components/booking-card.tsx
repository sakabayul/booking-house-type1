"use client";

import * as React from "react";

import {
  Button,
  Calendar,
  Separator,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui";

import { id } from "date-fns/locale";
import { useRouter } from "next/navigation";
import type { Property } from "@/types";
import type { DateRange } from "react-day-picker";
import { useBookingStore } from "@/stores/search-store";
import { cn, formatCurrency } from "@/utils";
import { differenceInDays, format } from "date-fns";
import { Star, Users, Bed, Bath, Info } from "lucide-react";

interface BookingCardProps {
  property: Property;
}

export function BookingCard({ property }: BookingCardProps) {
  const router = useRouter();
  const setDraft = useBookingStore((s) => s.setDraft);

  // State untuk Range Tanggal menggunakan tipe bawaan Shadcn
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: undefined,
    to: undefined,
  });
  const [guests, setGuests] = React.useState(1);

  // Menghitung jumlah malam secara akurat berdasarkan objek date range
  const nights = React.useMemo(() => {
    if (!date?.from || !date?.to) return 0;
    const diff = differenceInDays(date.to, date.from);
    return diff > 0 ? diff : 0;
  }, [date]);

  // Perhitungan rincian keuangan
  const subtotal = property.pricePerNight * nights;
  const serviceFee = nights > 0 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + serviceFee;

  const isFormValid = !!(date?.from && date?.to && nights > 0);

  const handleBook = React.useCallback(() => {
    if (!isFormValid || !date?.from || !date?.to) return;

    setDraft({
      propertyId: property.id,
      checkIn: date.from.toISOString(),
      checkOut: date.to.toISOString(),
      guests,
      nights,
    });
    router.push(`/checkout?propertyId=${property.id}`);
  }, [isFormValid, property.id, date, guests, nights, setDraft, router]);

  const guestOptions = React.useMemo(() => {
    return Array.from({ length: property.maxGuests }, (_, i) => i + 1);
  }, [property.maxGuests]);

  return (
    <div className="sticky top-28 w-full bg-card border border-border rounded-2xl p-6 shadow-xl space-y-6 transition-all duration-300">
      {/* SECTION 1: HEADER HARGA & RATING */}
      <div className="flex items-end justify-between">
        <div className="space-y-0.5">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-foreground tracking-tight">
              {formatCurrency(property.pricePerNight)}
            </span>
            <span className="text-xs font-semibold text-muted-foreground">
              / malam
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-lg text-xs font-bold text-amber-600 dark:text-amber-500">
          <Star className="h-3.5 w-3.5 fill-current" />
          <span>{property.rating.toFixed(1)}</span>
        </div>
      </div>

      {/* SECTION 2: FORM INTEGRASI POPOVER + CALENDAR SHADCN */}
      <div className="border border-border rounded-xl overflow-hidden bg-background/50 shadow-inner">
        {/* Trigger Popover Kalender Rentang Tanggal */}
        <Popover>
          <PopoverTrigger className="w-full">
            <div
              suppressHydrationWarning // By: Perubahan Bayu
              role="button"
              tabIndex={0}
              id="date"
              className={cn(
                "w-full p-3 text-left focus:outline-none focus:bg-background transition-colors border-b border-border grid grid-cols-2 divide-x divide-border cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-primary",
              )}
            >
              <div>
                {/* ✅ SEKARANG AMAN: Menggunakan <span> biasa berpenampilan label untuk menghindari bentrokan interaktif */}
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                  Check-In
                </span>
                <span className="text-xs font-medium text-foreground block mt-1 truncate">
                  {date?.from
                    ? format(date.from, "dd MMM yyyy", { locale: id })
                    : "Pilih tanggal"}
                </span>
              </div>
              <div className="pl-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                  Check-Out
                </span>
                <span className="text-xs font-medium text-foreground block mt-1 truncate">
                  {date?.to
                    ? format(date.to, "dd MMM yyyy", { locale: id })
                    : "Pilih tanggal"}
                </span>
              </div>
            </div>
          </PopoverTrigger>
          <PopoverContent
            className="w-auto p-0 rounded-2xl shadow-2xl border border-border"
            align="start"
          >
            <Calendar
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={setDate}
              numberOfMonths={2} // Menampilkan 2 bulan sekaligus berdampingan di desktop untuk kenyamanan UX
              disabled={(currentDate) =>
                currentDate < new Date(new Date().setHours(0, 0, 0, 0))
              } // Memblokir tanggal lampau
              className="p-4"
            />
          </PopoverContent>
        </Popover>

        {/* Input Jumlah Tamu */}
        <div className="p-3 focus-within:bg-background transition-colors">
          <Label
            htmlFor="card-guests"
            className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
          >
            Tamu
          </Label>
          <Select
            value={String(guests)}
            onValueChange={(val) => setGuests(Number(val))}
          >
            <SelectTrigger
              id="card-guests"
              className="w-full h-7 border-0 bg-transparent p-0 font-medium text-xs text-foreground focus:ring-0 focus:ring-offset-0 shadow-none mt-0.5"
            >
              <SelectValue placeholder="Pilih jumlah tamu" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {guestOptions.map((num) => (
                <SelectItem key={num} value={String(num)} className="text-xs">
                  {num} Tamu {num === property.maxGuests ? "(Maksimal)" : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* SECTION 3: FASILITAS SINGKAT */}
      <div className="flex justify-between items-center gap-2 bg-muted/40 p-3 rounded-xl text-xs font-medium text-muted-foreground select-none">
        <span className="flex items-center gap-1">
          <Users className="h-3.5 w-3.5" /> {property.maxGuests} Tamu
        </span>
        <span className="flex items-center gap-1">
          <Bed className="h-3.5 w-3.5" /> {property.bedrooms} Kamar
        </span>
        <span className="flex items-center gap-1">
          <Bath className="h-3.5 w-3.5" /> {property.bathrooms} Kamar Mandi
        </span>
      </div>

      {/* SECTION 4: RINCIAN BIAYA DINAMIS */}
      {nights > 0 ? (
        <div className="space-y-3 pt-2 animate-fade-in">
          <div className="flex justify-between text-xs md:text-sm text-muted-foreground">
            <span className="underline decoration-dashed underline-offset-4 cursor-help">
              {formatCurrency(property.pricePerNight)} x {nights} malam
            </span>
            <span className="font-medium text-foreground">
              {formatCurrency(subtotal)}
            </span>
          </div>

          <div className="flex justify-between text-xs md:text-sm text-muted-foreground">
            <span className="flex items-center gap-1 underline decoration-dashed underline-offset-4 cursor-help">
              Biaya Layanan Platform
            </span>
            <span className="font-medium text-foreground">
              {formatCurrency(serviceFee)}
            </span>
          </div>

          <Separator className="bg-border/60" />

          <div className="flex justify-between items-center text-sm md:text-base font-bold text-foreground pt-1">
            <span>Total Pembayaran</span>
            <span className="text-primary text-base md:text-lg">
              {formatCurrency(total)}
            </span>
          </div>
        </div>
      ) : (
        <p className="text-[11px] text-center text-muted-foreground bg-muted/20 py-2 rounded-lg flex items-center justify-center gap-1">
          <Info className="h-3 w-3" /> Masukkan tanggal untuk melihat rincian
          biaya.
        </p>
      )}

      {/* SECTION 5: CTA BUTTON */}
      <Button
        className={cn(
          "w-full rounded-xl font-bold h-12 shadow-md transition-all active:scale-98",
          isFormValid
            ? "bg-primary text-primary-foreground hover:opacity-95"
            : "bg-muted text-muted-foreground",
        )}
        size="lg"
        onClick={handleBook}
        disabled={!isFormValid}
      >
        {nights > 0 ? `Pesan Penginapan (${nights} Malam)` : "Pesan Sekarang"}
      </Button>
    </div>
  );
}
