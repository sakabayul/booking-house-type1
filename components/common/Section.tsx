import { ReactNode } from "react";
import { cn } from "@/utils/utils";

interface SectionProps {
  children: ReactNode;
  title?: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  containerClassName?: string;
  contentClassName?: string;
}

export default function Section({
  children,
  title,
  description,
  action,
  className,
  containerClassName,
  contentClassName,
}: SectionProps) {
  return (
    <section className={cn("py-12 md:py-16", className)}>
      <div
        className={cn(
          "mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8",
          containerClassName
        )}
      >
        {(title || description || action) && (
          <header className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              {title && (
                <h2 className="text-3xl font-bold tracking-tight">
                  {title}
                </h2>
              )}

              {description && (
                <p className="mt-2 text-muted-foreground">
                  {description}
                </p>
              )}
            </div>

            {action && <div>{action}</div>}
          </header>
        )}

        <div className={cn("", contentClassName)}>
          {children}
        </div>
      </div>
    </section>
  );
}