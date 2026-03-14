import Link from "next/link";

export function Header() {
  return (
    <header className="container-md fixed top-0 right-0 left-0 z-20 mx-auto flex h-16 items-center justify-between px-6 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2">
          <h1 className="text-lg font-semibold tracking-tight text-white/90">
            AEL Cowork
          </h1>
        </Link>
      </div>
      <nav className="flex items-center gap-6">
        <Link
          href="/workspace"
          className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
        >
          Workspace
        </Link>
      </nav>
      <hr className="from-border/0 via-border/70 to-border/0 absolute top-16 right-0 left-0 z-10 m-0 h-px w-full border-none bg-linear-to-r" />
    </header>
  );
}
