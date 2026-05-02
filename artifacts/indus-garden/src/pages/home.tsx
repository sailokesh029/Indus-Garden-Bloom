import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Products } from "@/components/sections/products";
import { Philosophy } from "@/components/sections/philosophy";
import { Testimonials } from "@/components/sections/testimonials";
import { Newsletter } from "@/components/sections/newsletter";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <About />
      <Products />
      <Philosophy />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}
