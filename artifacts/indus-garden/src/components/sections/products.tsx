import { useState, useRef } from "react";
import { useCart } from "@/lib/store";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Plus } from "lucide-react";

const PRODUCTS = [
  { id: "p1", name: "Tulsi Holy Basil", price: 299, image: "/images/tulsi.png", category: "Plants", desc: "Sacred herb. Adaptogenic. Air-purifying." },
  { id: "p2", name: "Jade Pothos", price: 450, image: "/images/jade-pothos.png", category: "Plants", desc: "Trailing vine. Low-light tolerant. Hardy." },
  { id: "p3", name: "Peace Lily", price: 599, image: "/images/peace-lily.png", category: "Plants", desc: "Shade-loving. Elegant white blooms." },
  { id: "p4", name: "Fiddle Leaf Fig", price: 1299, image: "/images/fiddle-leaf.png", category: "Plants", desc: "Statement plant. Architectural form." },
  { id: "s1", name: "Heirloom Tomato Seeds", price: 149, image: "/images/tomato-seeds.png", category: "Seeds", desc: "Open-pollinated. 12-15 varieties per pack." },
  { id: "s2", name: "Sunflower Seeds", price: 129, image: "/images/sunflower-seeds.png", category: "Seeds", desc: "Giant cultivar. Heavy-headed blooms." },
  { id: "o1", name: "Raw Tulsi Honey", price: 549, image: "/images/honey.png", category: "Organic", desc: "Unfiltered. Cold-extracted. Adaptogenic." },
  { id: "o2", name: "Neem Leaf Powder", price: 249, image: "/images/neem-powder.png", category: "Organic", desc: "Purifying. Ancient remedy. Food-grade." },
  { id: "o3", name: "Organic Rose Water", price: 349, image: "/images/rose-water.png", category: "Organic", desc: "Steam-distilled. Multi-use botanical." },
];

function ProductCard({ product, index }: { product: typeof PRODUCTS[0]; index: number }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-80, 80], [6, -6]);
  const rotateY = useTransform(x, [-80, 80], [-6, 6]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() { x.set(0); y.set(0); }

  function handleAdd() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08 }}
      className="group relative cursor-pointer"
      data-testid={`card-product-${product.id}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#1a2e1a]/5 mb-5">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* Add button overlay */}
        <button
          onClick={handleAdd}
          className="absolute bottom-4 right-4 w-10 h-10 flex items-center justify-center bg-[#c4934f] text-[#1a2e1a] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
          aria-label={`Add ${product.name} to cart`}
          data-testid={`button-add-to-cart-${product.id}`}
        >
          {added ? <span className="text-xs font-bold">✓</span> : <Plus className="w-4 h-4" />}
        </button>
        <div className="absolute top-3 left-3">
          <span className="text-[9px] tracking-[0.35em] uppercase text-[#f5f0e8]/70 bg-[#1a2e1a]/60 backdrop-blur-sm px-2 py-1">
            {product.category}
          </span>
        </div>
      </div>

      {/* Info */}
      <div style={{ transform: "translateZ(20px)" }}>
        <h3 className="font-serif text-lg text-[#1a2e1a] leading-tight">{product.name}</h3>
        <p className="text-[#1a2e1a]/45 text-xs mt-1 mb-3 font-light">{product.desc}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[#1a2e1a]">&#8377;{product.price}</span>
          <button
            onClick={handleAdd}
            className="text-[10px] tracking-[0.2em] uppercase text-[#c4934f] hover:text-[#1a2e1a] transition-colors duration-200 font-medium"
            data-testid={`button-add-below-${product.id}`}
          >
            {added ? "Added" : "Add to cart"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Products() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const categories = ["All", "Plants", "Seeds", "Organic"];
  const filtered = PRODUCTS.filter(p => activeCategory === "All" || p.category === activeCategory);

  return (
    <section id="products" className="py-24 md:py-32 bg-[#f5f0e8]" style={{ perspective: "1200px" }}>
      <div className="container mx-auto px-8 md:px-16 max-w-7xl">

        {/* Header row — left label, right filter */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="text-[#c4934f] text-[10px] tracking-[0.4em] uppercase">The Collection</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1a2e1a] mt-2">
              What we grow.
            </h2>
          </div>
          <div className="flex gap-6">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[11px] tracking-[0.25em] uppercase transition-colors duration-200 ${
                  activeCategory === cat
                    ? "text-[#1a2e1a] font-semibold"
                    : "text-[#1a2e1a]/35 hover:text-[#1a2e1a]/70"
                }`}
                data-testid={`filter-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-14 lg:gap-x-10 lg:gap-y-20">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
