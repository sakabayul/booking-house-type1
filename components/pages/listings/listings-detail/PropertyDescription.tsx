"use client";

interface PropertyDescriptionProps {
  description: string;
}

export function PropertyDescription({ description }: PropertyDescriptionProps) {
  return (
    <div className="mt-6 space-y-3">
      <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
        Tentang Properti Ini
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground tracking-normal whitespace-pre-line">
        {description}
      </p>
    </div>
  );
}