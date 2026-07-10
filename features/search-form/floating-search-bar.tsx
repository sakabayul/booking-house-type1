"use client";

import * as React from "react";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSearchStore } from "@/stores/search-store";

import { Button } from "@/components/ui";
import { GuestsField } from "./components/GuestsField";
import { LocationField } from "./components/LocationField";
import { DatePickerField } from "./components/DatePickerField";

export function FloatingSearchBar() {
  const router = useRouter();
  
  // Ambil state dan mutator langsung dari store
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

  const handleSearch = React.useCallback(() => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests) params.set("guests", String(guests));

    router.push(`/listings?${params.toString()}`);
  }, [router, location, checkIn, checkOut, guests]);

  return (
    <div
      className="flex flex-col md:flex-row gap-5 md:gap-4 justify-between items-center mx-auto w-full max-w-5xl rounded-3xl border border-border bg-card p-2 text-card-foreground shadow-2xl backdrop-blur-md md:rounded-full"
      role="search"
      aria-label="Pencarian Akomodasi"
    >
      <div className="w-full flex flex-1 flex-col items-stretch gap-1 p-2 md:flex-row md:items-center md:gap-0 md:p-0">
        
        {/* FIELD 1: LOKASI */}
        <LocationField value={location || ""} onChange={setLocation} />

        {/* FIELD 2: CHECK-IN */}
        <DatePickerField
          type="checkIn"
          value={checkIn || ""}
          onChange={setCheckIn}
          helperDate={checkIn}
        />

        {/* FIELD 3: CHECK-OUT */}
        <DatePickerField
          type="checkOut"
          value={checkOut || ""}
          onChange={setCheckOut}
          helperDate={checkIn} // Digunakan sebagai batas minimum tanggal checkout
        />

        {/* FIELD 4: TAMU */}
        <GuestsField value={guests || 0} onChange={setGuests} />
      </div>

      {/* ACTION TOMBOL SEARCH */}
      <Button
        onClick={handleSearch}
        size="lg"
        className="w-full gap-2 rounded-2xl font-bold shadow-md transition-all active:scale-95 md:w-auto md:rounded-full md:px-8 h-12 md:h-14 py-8"
      >
        <Search className="h-4 w-4 stroke-[2.5]" />
        <span>Cari</span>
      </Button>
    </div>
  );
}