import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  return (
    <section className="py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <h2 className="text-3xl md:text-4xl font-serif mb-6">Join our quiet garden.</h2>
        <p className="text-muted-foreground mb-10 text-lg font-light">
          Subscribe for seasonal planting guides, new harvest alerts, and slow living philosophy. No spam, just soil.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <Input 
            type="email" 
            placeholder="Your email address" 
            className="h-14 bg-transparent border-border focus-visible:ring-primary rounded-none"
          />
          <Button type="submit" className="h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90 rounded-none w-full sm:w-auto">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
