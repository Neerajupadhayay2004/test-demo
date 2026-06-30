import { useState, useEffect } from "react";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import logoPlant from "@/assets/aglaonema.png";

const links = [
  { label: "Home", href: "#home" },
  { label: "Plants Types", href: "#types" },
  { label: "More", href: "#more" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
        <nav className="glass flex items-center justify-between rounded-full px-4 py-3 sm:px-6">
          <a href="#home" className="flex items-center gap-2.5 text-foreground">
            <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-xl bg-accent/15 ring-1 ring-accent/30">
              <img
                src={logoPlant}
                alt="FloraVision Logo"
                className="h-10 w-10 object-contain"
              />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              FloraVision<span className="text-accent">.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-[11px] font-normal text-foreground/82 transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <IconBtn label="Search">
              <Search className="h-4 w-4" />
            </IconBtn>
            <IconBtn label="Cart">
              <ShoppingBag className="h-4 w-4" />
            </IconBtn>
            <IconBtn label="Account" className="hidden sm:grid">
              <User className="h-4 w-4" />
            </IconBtn>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="ml-1 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-foreground transition-colors hover:bg-white/10"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="glass mt-2 rounded-3xl p-4 md:hidden">
            <ul className="flex flex-col gap-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-2 text-foreground/85 hover:bg-white/5"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex items-center gap-1 border-t border-white/10 pt-3">
              <IconBtn label="Search">
                <Search className="h-4 w-4" />
              </IconBtn>
              <IconBtn label="Cart">
                <ShoppingBag className="h-4 w-4" />
              </IconBtn>
              <IconBtn label="Account">
                <User className="h-4 w-4" />
              </IconBtn>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

function IconBtn({
  children,
  label,
  className = "",
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`grid h-9 w-9 place-items-center rounded-full text-foreground/85 transition-colors hover:bg-white/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${className}`}
    >
      {children}
    </button>
  );
}
