import { useMemo } from "react";

export function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);
  return (
    <footer className="container-md mx-auto mt-32 flex flex-col items-center justify-center">
      <hr className="from-border/0 to-border/0 m-0 h-px w-full border-none bg-linear-to-r via-white/10" />
      <div className="text-muted-foreground container mb-8 mt-8 flex flex-col items-center justify-center gap-1 text-xs">
        <p>Licensed under MIT License</p>
        <p>&copy; {year} AEL Cowork</p>
      </div>
    </footer>
  );
}
