import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative bg-[#c4934f] text-[#1a2e1a] overflow-hidden py-24 md:py-32">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.07]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: "120px",
      }} />

      <div className="relative container mx-auto px-8 md:px-16 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-end">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-4">
              Stay rooted.
            </h2>
            <p className="text-[#1a2e1a]/70 font-light text-lg max-w-sm leading-relaxed">
              Seasonal planting guides, harvest alerts, and Indira's quiet dispatches from the farm. Once a month, never more.
            </p>
          </div>

          <div>
            {submitted ? (
              <div className="py-6">
                <p className="font-serif text-2xl mb-2">Thank you.</p>
                <p className="text-[#1a2e1a]/60 text-sm">You will hear from us when the season calls for it.</p>
              </div>
            ) : (
              <form
                className="flex flex-col gap-0 border border-[#1a2e1a]/30"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubmitted(true);
                }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="bg-transparent px-6 py-5 text-[#1a2e1a] placeholder-[#1a2e1a]/40 text-base outline-none border-b border-[#1a2e1a]/30 font-light"
                  data-testid="input-newsletter-email"
                />
                <button
                  type="submit"
                  className="px-6 py-5 text-left text-sm tracking-[0.2em] uppercase font-medium text-[#1a2e1a] hover:bg-[#1a2e1a] hover:text-[#c4934f] transition-colors duration-300"
                  data-testid="button-newsletter-subscribe"
                >
                  Join the garden &rarr;
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
