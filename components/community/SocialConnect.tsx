"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { FaInstagram, FaYoutube, FaXTwitter } from "react-icons/fa6";

export const SocialConnect = React.memo(() => {
  return (
    <section className="py-20 bg-background text-center">
      <div className="mx-auto max-w-3xl px-4 md:px-8 space-y-6">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">Ikuti Perjalanan Kami Di Media Sosial</h2>
        <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Dapatkan rangkuman konten traveling informatif, rilis diskon berkala, dan berinteraksi langsung via tagar harian <span className="text-primary font-semibold">#StayBookerLife</span>.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <Button variant="outline" size="lg" className="rounded-full gap-2 h-12 px-6 border-border text-foreground hover:bg-accent">
            <FaInstagram className="h-4 w-4 text-[#E1306C]" /> Instagram
          </Button>
          <Button variant="outline" size="lg" className="rounded-full gap-2 h-12 px-6 border-border text-foreground hover:bg-accent">
            <FaYoutube className="h-4 w-4 text-[#FF0000]" /> YouTube
          </Button>
          <Button variant="outline" size="lg" className="rounded-full gap-2 h-12 px-6 border-border text-foreground hover:bg-accent">
            <FaXTwitter className="h-4 w-4 text-[#1DA1F2]" /> Twitter
          </Button>
        </div>
      </div>
    </section>
  );
});

SocialConnect.displayName = "SocialConnect";