"use client";

import * as React from "react";
import { Calendar, MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const EVENTS = [
  {
    id: 1,
    title: "Bali Creators & Nomad Gathering 2026",
    date: "25 Juli 2026",
    location: "Canggu, Bali",
    type: "Networking",
  },
  {
    id: 2,
    title: "Jakarta Heritage Walking Tour",
    date: "02 Agustus 2026",
    location: "Kota Tua, Jakarta",
    type: "Culture",
  },
];

export const EventsSection = React.memo(() => {
  return (
    <section className="py-20 bg-accent/30 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Agenda & Kegiatan Mendatang</h2>
            <p className="text-sm text-muted-foreground">Jangan lewatkan kesempatan berjejaring langsung dengan sesama anggota komunitas.</p>
          </div>
          <Button className="rounded-full font-semibold w-fit">
            Lihat Semua Event <ArrowUpRight className="h-4 w-4 animate-bounce" />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EVENTS.map((event) => (
            <div key={event.id} className="p-6 bg-card border border-border rounded-2xl flex flex-col justify-between space-y-6 hover:shadow-md transition-shadow">
              <div className="space-y-3">
                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/10 border-none rounded-md">
                  {event.type}
                </Badge>
                <h3 className="text-lg font-bold text-foreground tracking-tight leading-snug">{event.title}</h3>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-2 border-t border-border">
                <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-primary" /> {event.date}</span>
                <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-primary" /> {event.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

EventsSection.displayName = "EventsSection";