"use client";

import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { Calendar as CalendarIcon, MapPin, Users, Search } from "lucide-react";

import { useSearchStore } from "@/stores/search-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function FloatingSearchBar() {
  const router = useRouter();
  const {
    location,
    checkIn,
    checkOut,
    guests,
    setLocation,
    setCheckIn,
    setCheckOut,
    setGuests,
  } = useSearchStore();

  // Parsing string date dari store ke Date Object untuk Radix/Shadcn Calendar
  const dateCheckIn = checkIn ? new Date(checkIn) : undefined;
  const dateCheckOut = checkOut ? new Date(checkOut) : undefined;

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests) params.set("guests", String(guests));

    router.push(`/listings?${params.toString()}`);
  };

  return (
    <div
      className="flex flex-col md:flex-row gap-5 md:gap-10 justify-between items-center mx-auto w-full max-w-5xl rounded-3xl border border-border bg-card p-2 text-card-foreground shadow-2xl backdrop-blur-md md:rounded-full"
      role="search"
      aria-label="Pencarian Akomodasi"
    >
      <div className="w-full flex flex-1 flex-col items-stretch gap-1 p-2 md:flex-row md:items-center md:gap-0 md:p-0">
        {/* FIELD 1: LOKASI */}
        <div className="relative flex flex-1 flex-col px-4 py-2 hover:bg-accent/40 rounded-2xl md:rounded-l-full transition-colors group">
          <Label
            htmlFor="search-location"
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            <MapPin className="h-3.5 w-3.5 text-primary" />
            Lokasi
          </Label>
          <Input
            id="search-location"
            type="text"
            placeholder="Mau menginap di mana?"
            value={location || ""}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-none mt-0.5 h-7 w-full border-0 bg-transparent p-0 text-sm font-medium placeholder:text-muted-foreground/70 shadow-none focus-visible:ring-0"
          />
          <div className="hidden md:block absolute right-0 top-1/4 h-1/2 w-px bg-border group-hover:bg-transparent transition-colors" />
        </div>

        {/* FIELD 2: CHECK-IN CALENDAR (BASE UI COMPLIANT) */}
        <div className="relative flex flex-1 flex-col px-4 py-2 hover:bg-accent/40 rounded-2xl md:rounded-none transition-colors group">
          <Label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <CalendarIcon className="h-3.5 w-3.5 text-primary" />
            Check-in
          </Label>
          <Popover>
            <PopoverTrigger
              className="mt-0.5 h-7 w-full inline-flex items-center justify-start text-left text-sm font-medium bg-transparent hover:bg-transparent text-foreground focus-visible:outline-none focus-visible:ring-0"
              aria-label={
                checkIn
                  ? `Tanggal check-in: ${format(dateCheckIn!, "dd MMMM yyyy", { locale: id })}`
                  : "Pilih tanggal check-in"
              }
            >
              {dateCheckIn ? (
                format(dateCheckIn, "dd MMM yyyy", { locale: id })
              ) : (
                <span className="text-muted-foreground/70 font-normal">
                  Pilih tanggal
                </span>
              )}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 rounded-2xl" align="start">
              <Calendar
                mode="single"
                selected={dateCheckIn}
                onSelect={(date) => setCheckIn(date ? date.toISOString() : "")}
                disabled={(date) =>
                  date < new Date(new Date().setHours(0, 0, 0, 0))
                }
                // ✅ initialFocus DIHAPUS agar tidak error type assignment
              />
            </PopoverContent>
          </Popover>
          <div className="hidden md:block absolute right-0 top-1/4 h-1/2 w-px bg-border group-hover:bg-transparent transition-colors" />
        </div>

        {/* FIELD 3: CHECK-OUT CALENDAR (BASE UI COMPLIANT) */}
        <div className="relative flex flex-1 flex-col px-4 py-2 hover:bg-accent/40 rounded-2xl md:rounded-none transition-colors group">
          <Label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <CalendarIcon className="h-3.5 w-3.5 text-primary" />
            Check-out
          </Label>
          <Popover>
            {/* PopoverTrigger langsung bertindak sebagai elemen klik utama */}
            <PopoverTrigger
              className="mt-0.5 h-7 w-full inline-flex items-center justify-start text-left text-sm font-medium bg-transparent hover:bg-transparent text-foreground focus-visible:outline-none focus-visible:ring-0"
              aria-label={
                checkOut
                  ? `Tanggal check-out: ${format(dateCheckOut!, "dd MMMM yyyy", { locale: id })}`
                  : "Pilih tanggal check-out"
              }
            >
              {dateCheckOut ? (
                format(dateCheckOut, "dd MMM yyyy", { locale: id })
              ) : (
                <span className="text-muted-foreground/70 font-normal">
                  Pilih tanggal
                </span>
              )}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 rounded-2xl" align="start">
              <Calendar
                mode="single"
                selected={dateCheckOut}
                onSelect={(date) => setCheckOut(date ? date.toISOString() : "")}
                disabled={(date) =>
                  date < new Date(new Date().setHours(0, 0, 0, 0)) ||
                  (dateCheckIn ? date <= dateCheckIn : false)
                }
                // ✅ initialFocus DIHAPUS
              />
            </PopoverContent>
          </Popover>
          <div className="hidden md:block absolute right-0 top-1/4 h-1/2 w-px bg-border group-hover:bg-transparent transition-colors" />
        </div>

        {/* FIELD 4: TAMU / GUESTS (BASE UI COMPLIANT) */}
        <div className="relative flex flex-1 flex-col px-4 py-2 hover:bg-accent/40 rounded-2xl md:rounded-r-full transition-colors group">
          <Label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Users className="h-3.5 w-3.5 text-primary" />
            Tamu
          </Label>
          <Select
            value={guests ? String(guests) : undefined}
            onValueChange={(value) => setGuests(Number(value))}
          >
            <SelectTrigger
              className="mt-0.5 h-7! w-full border-0 bg-transparent p-0 text-sm font-medium text-left shadow-none focus:outline-none focus:ring-0"
              aria-label="Jumlah tamu"
            >
              <SelectValue placeholder="Berapa orang?" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                <SelectItem
                  key={num}
                  value={String(num)}
                  className="rounded-lg"
                >
                  {num} Tamu
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

      </div>
        {/* BUTTON TOMBOL CARI */}
        <Button
          onClick={handleSearch}
          size="lg"
          className="w-full gap-2 rounded-2xl font-semibold shadow-md transition-all active:scale-95 md:w-auto md:rounded-full md:px-8 py-8"
        >
          <Search className="h-4 w-4 stroke-[2.5]" />
          <span className="md:inline">Cari</span>
        </Button>
    </div>
  );
}
