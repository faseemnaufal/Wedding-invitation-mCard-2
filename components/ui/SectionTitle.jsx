import { cn } from "@/lib/utils";

export default function SectionTitle({ title, subtitle, className }) {
  return (
    <div className={cn("text-center mb-12", className)}>
      {subtitle && (
        <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">
          {subtitle}
        </p>
      )}
      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text">
        {title}
      </h2>
      <div className="w-24 h-px bg-primary/50 mx-auto mt-6"></div>
    </div>
  );
}
