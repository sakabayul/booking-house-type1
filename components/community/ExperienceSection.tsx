"use client";

import * as React from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

const EXPERIENCES = [
  {
    id: 1,
    user: "Rian Adams",
    role: "Digital Nomad",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
    story: "Menemukan coliving space di Ubud lewat Stay Booker mengubah cara kerja saya. Komunitas lokalnya sangat suportif!",
    likes: 142,
  },
  {
    id: 2,
    user: "Sarah Jenkins",
    role: "Solo Backpacker",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
    story: "Staycation di Jakarta jadi lebih seru karena bisa ikutan walking tour gratis dari event komunitas Stay Booker.",
    likes: 98,
  },
];

export const ExperienceSection = React.memo(() => {
  return (
    <section id="experiences" className="py-20 bg-background border-b border-border">
      <div className="mx-auto max-w-7xl px-4 md:px-8 space-y-12">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Cerita & Pengalaman Anggota</h2>
          <p className="text-sm text-muted-foreground">Bagaimana para petualang memaksimalkan masa inap mereka bersama kami.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EXPERIENCES.map((item) => (
            <Card key={item.id} className="py-0 border border-border bg-card overflow-hidden rounded-2xl flex flex-col sm:flex-row">
              <div className="relative h-48 sm:h-auto sm:w-48 shrink-0">
                <Image src={item.image} alt={item.user} fill className="object-cover" />
              </div>
              <div className="p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground italic">&ldquo;{item.story}&rdquo;</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{item.user}</h4>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground text-xs">
                    <span className="flex items-center gap-1"><Heart className="h-4 w-4 text-destructive fill-destructive" /> {item.likes}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
});

ExperienceSection.displayName = "ExperienceSection";