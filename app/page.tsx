import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Star, ShoppingBag, Menu, Search, Leaf, Droplets, Sparkles } from 'lucide-react'
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 md:hidden">
            <Button variant="ghost" size="icon" className="text-foreground">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Menu</span>
            </Button>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">
              Shop
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Journal
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Stores
            </Link>
          </nav>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Link href="/" className="font-serif text-3xl tracking-tighter font-bold">
              LUMIÈRE
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden md:flex text-foreground hover:bg-secondary/50">
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
            <Button variant="ghost" size="icon" className="text-foreground hover:bg-secondary/50 relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
              <span className="sr-only">Cart</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#F5F3EF]">
          <div className="absolute inset-0 z-0">
            <Image
              src="/luxury-skincare-model-minimal-clean-skin-soft-ligh.jpg"
              alt="Lumière Skincare Model"
              fill
              className="object-cover opacity-90"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-transparent to-background/20" />
          </div>

          <div className="container relative z-10 px-4 text-center">
            <div className="animate-fade-in-up space-y-6 max-w-4xl mx-auto">
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] text-primary tracking-tight">
                Optimal hydration <br />
                <span className="italic font-light">meets</span> exquisite design
              </h1>
              <p className="text-lg md:text-xl text-primary/80 max-w-xl mx-auto font-light leading-relaxed">
                Transform your daily ritual into a functional work of art with our scientifically formulated, nature-inspired solutions.
              </p>
              <div className="pt-8">
                <Button size="lg" className="rounded-full px-8 py-6 text-base bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300">
                  Discover the Collection
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-background">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center space-y-4 p-6">
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-2">
                  <Leaf className="h-6 w-6 text-primary/80" />
                </div>
                <h3 className="font-serif text-2xl">Clean Ingredients</h3>
                <p className="text-muted-foreground leading-relaxed max-w-xs">
                  Sourced from the purest environments, our botanicals are harvested with respect for nature.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-4 p-6">
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-2">
                  <Droplets className="h-6 w-6 text-primary/80" />
                </div>
                <h3 className="font-serif text-2xl">Deep Hydration</h3>
                <p className="text-muted-foreground leading-relaxed max-w-xs">
                  Advanced molecular technology ensures moisture penetrates deep into the skin barrier.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-4 p-6">
                <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-2">
                  <Sparkles className="h-6 w-6 text-primary/80" />
                </div>
                <h3 className="font-serif text-2xl">Visible Radiance</h3>
                <p className="text-muted-foreground leading-relaxed max-w-xs">
                  Clinically proven to enhance natural glow and texture within just two weeks of use.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Product Highlight - Best Sellers */}
        <section className="py-24 bg-secondary/30">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="space-y-2">
                <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground">Curated Selection</span>
                <h2 className="font-serif text-4xl md:text-5xl">Our Best Sellers</h2>
              </div>
              <Button variant="link" className="text-primary p-0 h-auto font-medium hover:no-underline group">
                View all products <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  name: "The Renewal Oil",
                  price: "$85.00",
                  category: "Face Oil",
                  image: "/luxury-skincare-bottle-minimal-oil.jpg",
                },
                {
                  name: "Hydrating Cream",
                  price: "$120.00",
                  category: "Moisturizer",
                  image: "/luxury-face-cream-jar-minimal.jpg",
                },
                {
                  name: "Purifying Cleanser",
                  price: "$45.00",
                  category: "Cleanser",
                  image: "/luxury-cleanser-bottle-minimal.jpg",
                },
                {
                  name: "Radiance Serum",
                  price: "$95.00",
                  category: "Serum",
                  image: "/luxury-serum-dropper-minimal.jpg",
                },
              ].map((product, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE8E4] mb-4">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <Button size="sm" className="bg-white text-black hover:bg-white/90 shadow-sm">
                        Quick Add
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{product.category}</p>
                    <h3 className="font-serif text-xl group-hover:underline decoration-1 underline-offset-4">
                      {product.name}
                    </h3>
                    <p className="text-sm font-medium">{product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ingredient Spotlight */}
        <section className="py-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[800px]">
            <div className="relative h-[500px] lg:h-auto bg-[#D4C5B0]">
              <Image
                src="/botanical-ingredients-nature-aesthetic-leaves.jpg"
                alt="Natural Ingredients"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#F5F3EF]">
              <span className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-6">Our Essence</span>
              <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">
                Powered by nature, <br />
                <span className="italic text-muted-foreground">perfected by science.</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed max-w-md">
                <p>
                  We believe in the potency of raw, active ingredients. Our formulas are crafted with rare botanicals sourced from sustainable farms around the globe.
                </p>
                <p>
                  Every drop is a concentration of vitality, designed to restore your skin's natural balance and resilience against modern stressors.
                </p>
              </div>
              <div className="pt-10">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-none px-8 py-6">
                  Explore Our Ingredients
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-background overflow-hidden">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl mb-4">Stories from our Community</h2>
              <p className="text-muted-foreground">Join thousands of others who have transformed their skin.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "I've never felt my skin this soft before. It's not just a product, it's a daily ritual I look forward to.",
                  author: "Elena R.",
                  role: "Verified Buyer",
                },
                {
                  quote: "The texture is exquisite and the scent is incredibly grounding. My complexion has never looked more radiant.",
                  author: "Sarah M.",
                  role: "Beauty Editor",
                },
                {
                  quote: "Finally, a luxury brand that actually delivers on its promises. Minimalist packaging with maximalist results.",
                  author: "James T.",
                  role: "Verified Buyer",
                },
              ].map((testimonial, index) => (
                <div key={index} className="bg-secondary/20 p-10 text-center space-y-6 hover:bg-secondary/40 transition-colors duration-300">
                  <div className="flex justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <blockquote className="font-serif text-xl leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="text-sm">
                    <cite className="not-italic font-bold block">{testimonial.author}</cite>
                    <span className="text-muted-foreground">{testimonial.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <Image
              src="/abstract-texture-cream-swirl.jpg"
              alt="Texture"
              fill
              className="object-cover"
            />
          </div>
          <div className="container relative z-10 px-4 mx-auto text-center space-y-8">
            <h2 className="font-serif text-5xl md:text-7xl">Begin your journey</h2>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto font-light">
              Experience the transformative power of Lumière. Join our newsletter for exclusive access to new releases.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto pt-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent border-b border-primary-foreground/30 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground w-full"
              />
              <Button variant="secondary" className="rounded-full px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1A1A] text-white py-16 border-t border-white/10">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <Link href="/" className="font-serif text-3xl font-bold">
                LUMIÈRE
              </Link>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                Defining the future of luxury skincare through science, nature, and art.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-lg mb-6">Shop</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><Link href="#" className="hover:text-white transition-colors">All Products</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Best Sellers</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Sets & Gifts</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Travel Size</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><Link href="#" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Ingredients</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Sustainability</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Store Locator</Link></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-white/40">
            <div className="flex gap-6 mb-4 md:mb-0">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
            <p>© 2025 Lumière Skincare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
