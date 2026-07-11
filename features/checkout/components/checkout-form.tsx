"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PaymentMethods } from "@/features/checkout/components/payment-methods";
import { checkoutSchema } from "@/features/checkout/schemas/checkout-schema";
import { createBooking } from "@/services/property-service";
import { useBookingStore } from "@/stores/search-store";
import type { PaymentMethod, Property } from "@/types";

interface CheckoutFormProps {
  property: Property;
}

export function CheckoutForm({ property }: CheckoutFormProps) {
  const router = useRouter();
  const { checkIn, checkOut, guests, nights, clearDraft } = useBookingStore();

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("credit_card");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const mutation = useMutation({
    mutationFn: () =>
      createBooking(property, checkIn, checkOut, guests, nights, {
        guestName,
        guestEmail,
        guestPhone,
        specialRequests,
        paymentMethod,
      }),
    onSuccess: (booking) => {
      clearDraft();
      // router.push(`/dashboard?booking=${booking.id}`);
      router.push(`/`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = checkoutSchema.safeParse({
      guestName,
      guestEmail,
      guestPhone,
      specialRequests,
      paymentMethod,
    });

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[String(issue.path[0])] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    mutation.mutate();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="space-y-6 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-bold text-foreground">Data Tamu</h2>

        <div className="space-y-2">
          <Label htmlFor="guestName">Nama Lengkap</Label>
          <Input
            id="guestName"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Masukkan nama lengkap"
          />
          {errors.guestName && <p className="text-sm text-destructive">{errors.guestName}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="guestEmail">Email</Label>
          <Input
            id="guestEmail"
            type="email"
            value={guestEmail}
            onChange={(e) => setGuestEmail(e.target.value)}
            placeholder="email@contoh.com"
          />
          {errors.guestEmail && <p className="text-sm text-destructive">{errors.guestEmail}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="guestPhone">Nomor Telepon</Label>
          <Input
            id="guestPhone"
            value={guestPhone}
            onChange={(e) => setGuestPhone(e.target.value)}
            placeholder="081234567890"
          />
          {errors.guestPhone && <p className="text-sm text-destructive">{errors.guestPhone}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="specialRequests">Permintaan Khusus (Opsional)</Label>
          <Input
            id="specialRequests"
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            placeholder="Early check-in, extra bed, dll."
          />
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-lg font-bold text-foreground">Metode Pembayaran</h2>
        <PaymentMethods
          value={paymentMethod}
          onChange={setPaymentMethod}
          error={errors.paymentMethod}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full rounded-xl md:rounded-full"
        disabled={mutation.isPending}
      >
        {mutation.isPending ? "Memproses Pembayaran..." : "Bayar & Konfirmasi Booking"}
      </Button>
    </form>
  );
}
