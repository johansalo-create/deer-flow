import { cn } from "@/lib/utils";

export function Section({
  className,
  title,
  subtitle,
  children,
}: {
  className?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("mx-auto flex flex-col py-24", className)}>
      <header className="flex flex-col items-center justify-between gap-4">
        <div className="bg-linear-to-b from-white to-zinc-400 bg-clip-text text-center text-4xl font-bold tracking-tight text-transparent md:text-5xl">
          {title}
        </div>
        {subtitle && (
          <div className="max-w-2xl text-center text-lg text-zinc-500">
            {subtitle}
          </div>
        )}
      </header>
      <main className="mt-8">{children}</main>
    </section>
  );
}
