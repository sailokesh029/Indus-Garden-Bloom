import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/lib/store";
import { CartDrawer } from "./cart-drawer";
import { Button } from "@/components/ui/button";

export function Nav() {
  const { totalItems, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="/" className="text-2xl font-serif font-bold text-primary">
              Indus Garden
            </a>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm tracking-widest uppercase hover:text-primary transition-colors">
              Our Roots
            </a>
            <a href="#products" className="text-sm tracking-widest uppercase hover:text-primary transition-colors">
              Collection
            </a>
            <a href="#why-organic" className="text-sm tracking-widest uppercase hover:text-primary transition-colors">
              Philosophy
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:text-primary transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center translate-x-1/4 -translate-y-1/4">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-sm pt-24 px-6 md:hidden flex flex-col gap-6">
          <a
            href="#about"
            className="text-2xl font-serif border-b border-border pb-4"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Our Roots
          </a>
          <a
            href="#products"
            className="text-2xl font-serif border-b border-border pb-4"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Collection
          </a>
          <a
            href="#why-organic"
            className="text-2xl font-serif border-b border-border pb-4"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Philosophy
          </a>
        </div>
      )}

      <CartDrawer />
    </>
  );
}
