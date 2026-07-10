"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import type { PaymentMethod } from "@/types";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CreditCard, Smartphone, Building, CheckCircle2 } from "lucide-react";


// Data metode pembayaran (Mudah untuk diubah/ditambah)
const METHODS: {
  value: PaymentMethod;
  label: string;
  icon: React.ElementType;
  description: string;
}[] = [
  { value: "va", label: "Virtual Account", icon: Building, description: "BCA, Mandiri, BNI, atau BRI" },
  { value: "credit_card", label: "Kartu Kredit / Debit", icon: CreditCard, description: "Visa, Mastercard, JCB" },
  { value: "e_wallet", label: "E-Wallet", icon: Smartphone, description: "GoPay, OVO, DANA, ShopeePay" },
];

interface PaymentMethodsProps {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
  error?: string;
}

export function PaymentMethods({ value, onChange, error }: PaymentMethodsProps) {
  return (
    <div className="space-y-4">
      <RadioGroup value={value} onValueChange={(v) => onChange(v as PaymentMethod)} className="gap-3">
        {METHODS.map((method) => {
          const Icon = method.icon;
          const isSelected = value === method.value;

          return (
            <div
              key={method.value}
              className={cn(
                "relative flex flex-col rounded-2xl border-2 p-4 transition-all duration-200 cursor-pointer",
                isSelected 
                  ? "border-primary bg-primary/5 shadow-sm" 
                  : "border-border bg-card hover:bg-accent/50"
              )}
            >
              <div className="flex items-center gap-4">
                <RadioGroupItem value={method.value} id={method.value} className="sr-only" />
                <Label htmlFor={method.value} className="flex flex-1 items-center gap-4 cursor-pointer">
                  <div className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl border",
                    isSelected ? "bg-primary text-primary-foreground border-primary" : "bg-muted text-muted-foreground border-transparent"
                  )}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{method.label}</p>
                    <p className="text-sm text-muted-foreground">{method.description}</p>
                  </div>
                  {isSelected && <CheckCircle2 className="h-6 w-6 text-primary animate-in zoom-in" />}
                </Label>
              </div>

              {/* Konten Tambahan Dinamis */}
              {isSelected && (
                <div className="mt-4 animate-in slide-in-from-top-2 border-t pt-4 pl-16">
                  {method.value === "va" && (
                    <div className="rounded-xl bg-muted p-4 font-mono text-sm font-bold text-foreground">
                      VA BCA: 8808 1234 5678 9012
                    </div>
                  )}
                  {method.value === "credit_card" && (
                    <p className="text-xs text-muted-foreground italic">
                      Simulasi: Kartu **** **** **** 4242 — Terverifikasi
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </RadioGroup>
      
      {error && <p className="text-sm font-medium text-destructive">{error}</p>}
    </div>
  );
}