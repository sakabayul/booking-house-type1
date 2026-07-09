"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CreditCard, Smartphone, Building } from "lucide-react";
import type { PaymentMethod } from "@/types";

interface PaymentMethodsProps {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
  error?: string;
}

const METHODS: { value: PaymentMethod; label: string; icon: typeof CreditCard; description: string }[] = [
  {
    value: "va",
    label: "Virtual Account",
    icon: Building,
    description: "Transfer via BCA, Mandiri, BNI, atau BRI Virtual Account",
  },
  {
    value: "credit_card",
    label: "Kartu Kredit / Debit",
    icon: CreditCard,
    description: "Visa, Mastercard, JCB — simulasi pembayaran instan",
  },
  {
    value: "e_wallet",
    label: "E-Wallet",
    icon: Smartphone,
    description: "GoPay, OVO, DANA, ShopeePay",
  },
];

export function PaymentMethods({ value, onChange, error }: PaymentMethodsProps) {
  return (
    <div className="space-y-3">
      <Accordion
        type="single"
        collapsible
        value={value}
        onValueChange={(v) => v && onChange(v as PaymentMethod)}
      >
        {METHODS.map((method) => {
          const Icon = method.icon;
          return (
            <AccordionItem key={method.value} value={method.value}>
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{method.label}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="pl-[52px]">{method.description}</p>
                {method.value === "credit_card" && value === "credit_card" && (
                  <div className="mt-4 space-y-3 pl-[52px]">
                    <p className="text-xs text-muted-foreground">
                      Simulasi: Kartu **** **** **** 4242 — Pembayaran berhasil
                    </p>
                  </div>
                )}
                {method.value === "va" && value === "va" && (
                  <div className="mt-4 pl-[52px]">
                    <p className="rounded-xl bg-muted p-4 font-mono text-sm font-bold text-foreground">
                      VA BCA: 8808 1234 5678 9012
                    </p>
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
