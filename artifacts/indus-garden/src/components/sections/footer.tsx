export function Footer() {
  return (
    <footer className="bg-[#0a120a] text-[#f5f0e8]">
      {/* Top strip */}
      <div className="border-b border-[#f5f0e8]/8">
        <div className="container mx-auto px-8 md:px-16 max-w-7xl py-16 md:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <p className="font-serif text-4xl md:text-5xl text-[#c4934f] mb-6 leading-none">
                Indus<br />Garden
              </p>
              <p className="text-[#f5f0e8]/40 font-light text-sm leading-relaxed max-w-xs">
                Cultivating ancient wisdom for the modern home. Organic seeds, heirloom plants, and pure botanicals — grown with intention.
              </p>
            </div>

            <div>
              <p className="text-[8px] tracking-[0.5em] uppercase text-[#c4934f] mb-6">Explore</p>
              <ul className="space-y-3 text-[#f5f0e8]/50 text-sm font-light">
                <li><a href="#products" className="hover:text-[#f5f0e8] transition-colors">Plants</a></li>
                <li><a href="#products" className="hover:text-[#f5f0e8] transition-colors">Seeds</a></li>
                <li><a href="#products" className="hover:text-[#f5f0e8] transition-colors">Organic Goods</a></li>
                <li><a href="#about" className="hover:text-[#f5f0e8] transition-colors">Our Story</a></li>
                <li><a href="#why-organic" className="hover:text-[#f5f0e8] transition-colors">Philosophy</a></li>
              </ul>
            </div>

            <div>
              <p className="text-[8px] tracking-[0.5em] uppercase text-[#c4934f] mb-6">Reach us</p>
              <ul className="space-y-3 text-[#f5f0e8]/50 text-sm font-light">
                <li>hello@indusgarden.com</li>
                <li>+91 98765 43210</li>
                <li className="pt-4 flex flex-col gap-2">
                  <a href="#" className="hover:text-[#c4934f] transition-colors">Instagram</a>
                  <a href="#" className="hover:text-[#c4934f] transition-colors">Pinterest</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="container mx-auto px-8 md:px-16 max-w-7xl py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-[11px] tracking-wide text-[#f5f0e8]/25">
        <p>&copy; {new Date().getFullYear()} Indus Garden. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-[#f5f0e8]/60 transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#f5f0e8]/60 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
