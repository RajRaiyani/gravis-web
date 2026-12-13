import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" && "text-center",
        className,
      )}
    >
      <h2
        className={cn(
          "flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 md:text-xl",
          align === "center" && "justify-center",
        )}
      >
        <span
          className={cn(
            "h-5 w-1 shrink-0 rounded-full bg-primary",
            align === "center" && "hidden",
          )}
          aria-hidden
        />
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 md:text-[15px]",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
