"use client";

import { useRouter } from "next/navigation";
import { useSearchStore } from "@/stores/search-store";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface FloatingSearchBarProps {
  className?: string;
}

export function FloatingSearchBar({ className }: FloatingSearchBarProps) {
  const router = useRouter();
  const { location, checkIn, checkOut, guests, setLocation, setCheckIn, setCheckOut, setGuests } =
    useSearchStore();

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
      className={`mx-auto flex w-full max-w-5xl flex-col items-center gap-4 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-xl md:flex-row md:rounded-full ${className ?? ""}`}
    >
      <div className="w-full flex-1 border-b border-border px-4 pb-2 md:border-b-0 md:border-r md:pb-0">
        <Label htmlFor="search-location">Lokasi</Label>
        <Input
          id="search-location"
          type="text"
          placeholder="Mau menginap di mana?"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="mt-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
        />
      </div>

      <div className="w-full flex-1 border-b border-border px-4 pb-2 md:border-b-0 md:border-r md:pb-0">
        <Label htmlFor="search-checkin">Check-in</Label>
        <Input
          id="search-checkin"
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="mt-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
        />
      </div>

      <div className="w-full flex-1 border-b border-border px-4 pb-2 md:border-b-0 md:border-r md:pb-0">
        <Label htmlFor="search-checkout">Check-out</Label>
        <Input
          id="search-checkout"
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="mt-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
        />
      </div>

      <div className="w-full flex-1 px-4">
        <Label htmlFor="search-guests">Tamu</Label>
        <Input
          id="search-guests"
          type="number"
          min={1}
          max={20}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="mt-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
        />
      </div>

      <Button
        onClick={handleSearch}
        className="w-full rounded-xl px-8 py-3 md:w-auto md:rounded-full"
      >
        Cari Akomodasi
      </Button>
    </div>
  );
}
