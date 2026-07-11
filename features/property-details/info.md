# Information

Semua components ini di butuhkan untuk membuat halaman detail property, dengan Next.js dan Tailwind.


## Getting Started

First, install the dependencies components:

```bash
npx shadcn@latest add button carousel calendar dialog label popover separator select tabs 
npm install react-day-picker        # Hanya di gunakan di booking-card.tsx
npm install lucide-react
npm install date-fns                # Hanya di gunakan di booking-card.tsx & reviews-section.tsx
```


### 1. photo-gallery.tsx (Easy to Use)
Folder langsung di root project saat ini:
@/components/ui     => isinya component Shadcn/UI yang kita butuhkan (Button, Carousel, Dialog)
@/utils             => isinya helper cn yang kita butuhkan


### 2. amenities-list.tsx (Medium to Use)
Folder langsung di root project saat ini:
@/components/ui     => isinya component Shadcn/UI yang kita butuhkan (Tabs)
@/utils             => isinya helper cn yang kita butuhkan
@/types             => isinya type data interface yang kita butuhkan


### 3. booking-card.tsx (Hard to Use)
Folder langsung di root project saat ini:
@/components/ui     => isinya component Shadcn/UI yang kita butuhkan (Button, Calendar, Label, Popover, Separator, Select )
@/utils             => isinya helper yang kita butuhkan (cn, formatCurrency)
@/types             => isinya type data interface yang kita butuhkan
@/stores            => isinya store yang kita butuhkan


### 4. reviews-section.tsx (Hard to Use)
Folder langsung di root project saat ini:
@/components/ui     => isinya component Shadcn/UI yang kita butuhkan (Button)
@/utils             => isinya helper yang kita butuhkan (cn, formatCurrency)
@/types             => isinya type data interface yang kita butuhkan
@/hooks             => isinya hook useService yang kita butuhkan
