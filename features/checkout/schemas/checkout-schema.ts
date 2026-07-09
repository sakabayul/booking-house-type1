import { z } from "zod";

export const checkoutSchema = z.object({
  guestName: z.string().min(2, "Nama minimal 2 karakter"),
  guestEmail: z.string().email("Email tidak valid"),
  guestPhone: z
    .string()
    .min(10, "Nomor telepon minimal 10 digit")
    .regex(/^[0-9+\-\s]+$/, "Format nomor telepon tidak valid"),
  specialRequests: z.string().optional(),
  paymentMethod: z.enum(["va", "credit_card", "e_wallet"], {
    message: "Pilih metode pembayaran",
  }),
});

export type CheckoutSchema = z.infer<typeof checkoutSchema>;
