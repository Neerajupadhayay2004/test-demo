import { useState } from "react";
import logoPlant from "@/assets/aglaonema.png";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: wire to real newsletter API endpoint
    try {
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-accent/15 ring-1 ring-accent/30">
                <img
                  src={logoPlant}
                  alt="FloraVision Logo"
                  className="h-8 w-8 object-contain"
                />
              </span>
              <span className="font-display text-xl font-semibold">
                FloraVision<span className="text-accent">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-foreground/65">
              &quot;From lush indoor greens to vibrant outdoor blooms, our
              plants are crafted to thrive and elevate your living
              environment.&quot;
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs font-semibold tracking-widest text-foreground/70">
              <a href="#" aria-label="Facebook" className="hover:text-accent">
                FB
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-accent">
                TW
              </a>
              <a href="#" aria-label="LinkedIn" className="hover:text-accent">
                LI
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-foreground">
              Quick Link&apos;s
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-foreground/75">
              <li>
                <a href="#home" className="hover:text-accent">
                  Home
                </a>
              </li>
              <li>
                <a href="#top-selling" className="hover:text-accent">
                  Types Of plant&apos;s
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent">
                  Contact
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-accent">
                  Privacy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-foreground">
              For Every Update.
            </h4>
            <form
              className="mt-4 flex flex-col gap-2"
              onSubmit={handleSubscribe}
            >
              <div className="flex items-center gap-2">
                <label htmlFor="newsletter" className="sr-only">
                  Email
                </label>
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setStatus("idle");
                  }}
                  placeholder="Enter Email"
                  className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-foreground placeholder:text-foreground/45 focus:border-accent focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background transition-transform hover:scale-105"
                >
                  SUBSCRIBE
                </button>
              </div>
              {status === "success" && (
                <p className="text-xs text-accent" role="status">
                  You&apos;re subscribed! Thank you.
                </p>
              )}
              {status === "error" && (
                <p className="text-xs text-destructive" role="alert">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </div>
        </div>

        <p className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-foreground/55">
          FloraVision © all right reserve
        </p>
      </div>
    </footer>
  );
}
