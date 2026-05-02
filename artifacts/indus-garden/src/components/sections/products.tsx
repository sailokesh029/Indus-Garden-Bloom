import { useState, useRef } from "react";
import { useCart } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { motion, useMotionValue, useTransform } from "framer-motion";

const PRODUCTS = [
  { id: "p1", name: "Tulsi Holy Basil", price: 299, image: "/images/tulsi.png", category: "Plants" },
  { id: "p2", name: "Jade Pothos", price: 450, image: "/images/jade-pothos.png", category: "Plants" },
  { id: "p3", name: "Peace Lily", price: 599, image: "/images/peace-lily.png", category: "Plants" },
  { id: "p4", name: "Fiddle Leaf Fig", price: 1299, image: "/images/fiddle-leaf.png", category: "Plants" },
  { id: "s1", name: "Heirloom Tomato Seeds", price: 149, image: "/images/tomato-seeds.png", category: "Seeds" },
  { id: "s2", name: "Sunflower Seeds", price: 129, image: "/images/sunflower-seeds.png", category: "Seeds" },
  { id: "o1", name: "Raw Tulsi Honey", price: 549, image: "/images/honey.png", category: "Organic" },
  { id: "o2", name: "Neem Leaf Powder", price: 249, image: "/images/neem-powder.png", category: "Organic" },
  { id: "o3", name: "Organic Rose Water", price: 349, image: "/images/rose-water.png", category: "Organic" },
];

function ProductCard({ product }: { product: typeof PRODUCTS[0] }) {
  const { addItem } = useCart();
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group cursor-pointer"
    >
      <div 
        className="aspect-[3/4] overflow-hidden bg-muted mb-6 relative rounded-sm"
        style={{ transform: "translateZ(30px)" }}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-500" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <Button 
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={(e) => {
              e.stopPropagation();
              addItem(product);
            }}
          >
            Add to Cart
          </Button>
        </div>
      </div>
      
      <div className="text-center" style={{ transform: "translateZ(40px)" }}>
        <p className="text-xs text-primary tracking-widest uppercase mb-2">{product.category}</p>
        <h3 className="text-xl font-serif mb-2">{product.name}</h3>
        <p className="text-muted-foreground tracking-wider">₹{product.price}</p>
      </div>
    </motion.div>
  );
}

export function Products() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  
  const categories = ["All", "Plants", "Seeds", "Organic"];
  
  const filteredProducts = PRODUCTS.filter(
    p => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <section id="products" className="py-32 px-6 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-serif mb-8">The Collection</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm tracking-widest uppercase pb-1 border-b-2 transition-colors ${
                  activeCategory === cat 
                    ? "border-primary text-primary" 
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto" style={{ perspective: 1000 }}>
          {filteredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
