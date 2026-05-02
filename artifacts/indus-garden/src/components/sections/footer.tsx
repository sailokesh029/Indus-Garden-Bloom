export function Footer() {
  return (
    <footer className="bg-card text-card-foreground pt-20 pb-10 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-serif text-primary mb-6">Indus Garden</h3>
            <p className="text-muted-foreground max-w-sm font-light">
              Cultivating ancient wisdom for the modern home. Organic seeds, heirloom plants, and pure botanicals from our farm to your hands.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm tracking-widest uppercase mb-6 text-primary">Explore</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#products" className="hover:text-foreground transition-colors">Plants</a></li>
              <li><a href="#products" className="hover:text-foreground transition-colors">Seeds</a></li>
              <li><a href="#products" className="hover:text-foreground transition-colors">Organic Goods</a></li>
              <li><a href="#about" className="hover:text-foreground transition-colors">Our Story</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm tracking-widest uppercase mb-6 text-primary">Contact</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li>hello@indusgarden.com</li>
              <li>+91 98765 43210</li>
              <li className="pt-4 flex gap-4">
                <a href="#" className="hover:text-primary transition-colors">Instagram</a>
                <a href="#" className="hover:text-primary transition-colors">Pinterest</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Indus Garden. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
