import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Wifi, Car, Shield, ChefHat, Star, Wine, Bed, Bath } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Index = () => {
  useScrollAnimation();
  const highlights = [
    {
      icon: Bed,
      title: "5 Spacious Bedrooms",
      description: "Perfect for families seeking comfort or business groups needing privacy and luxury"
    },
    {
      icon: Wine,
      title: "Inbuilt Minibar",
      description: "Premium beverages and snacks available in your room"
    },
    {
      icon: ChefHat,
      title: "Full Kitchen",
      description: "Fully equipped kitchen with optional chef service"
    },
    {
      icon: Car,
      title: "Free Parking",
      description: "Secure parking space for your convenience"
    },
    {
      icon: Wifi,
      title: "High-Speed WiFi",
      description: "Stay connected with complimentary internet"
    },
    {
      icon: Shield,
      title: "Secure Environment",
      description: "24/7 security for your peace of mind"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      
      {/* Enhanced Why Choose Us Section */}
      <section className="py-24 bg-gradient-to-br from-luxury-cream via-background to-luxury-beige relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-luxury-gold rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-luxury-gold rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 animate-on-scroll">
            <div className="inline-block mb-4">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            </div>
            <h2 className="font-playfair font-bold text-4xl md:text-6xl mb-6 text-luxury-charcoal leading-tight">
              Experience Luxury
              <span className="block text-luxury-gold">Redefined</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Discover the perfect blend of luxury, comfort, and convenience in the heart of Accra. 
              Our villa offers everything you need for an unforgettable stay with world-class amenities.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="group relative bg-background/80 backdrop-blur-sm rounded-2xl p-8 shadow-elegant hover:shadow-luxury transition-all duration-500 animate-on-scroll border border-luxury-beige/50 hover:border-luxury-gold/30 hover:-translate-y-2"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Icon Container with Enhanced Animation */}
                <div className="relative mb-8">
                  <div className="luxury-gradient w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg group-hover:shadow-luxury">
                    <highlight.icon className="w-10 h-10 text-luxury-charcoal group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  {/* Decorative Element */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-luxury-gold/20 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-150"></div>
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <h3 className="font-playfair font-bold text-2xl mb-4 text-luxury-charcoal group-hover:text-luxury-gold transition-colors duration-300">
                    {highlight.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {highlight.description}
                  </p>
                </div>
                
                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-luxury-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            ))}
          </div>
          
          {/* Bottom CTA */}
          <div className="text-center mt-16 animate-on-scroll">
            <div className="inline-flex items-center gap-4 bg-background/80 backdrop-blur-sm rounded-full px-8 py-4 shadow-elegant border border-luxury-beige/50">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-luxury-gold rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-luxury-charcoal">Premium Experience</span>
              </div>
              <div className="w-px h-4 bg-luxury-beige"></div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-luxury-gold rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <span className="text-sm font-medium text-luxury-charcoal">24/7 Support</span>
              </div>
              <div className="w-px h-4 bg-luxury-beige"></div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-luxury-gold rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                <span className="text-sm font-medium text-luxury-charcoal">Luxury Amenities</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-luxury-charcoal text-luxury-cream">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto animate-on-scroll">
            <h2 className="font-playfair font-bold text-4xl md:text-5xl mb-6">
              Ready for Your Luxury Escape?
            </h2>
            <p className="text-xl mb-8 text-luxury-cream/90">
              Book your stay at Casa Ans Villa and experience the finest accommodation in Accra. 
              Your perfect getaway awaits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/accommodation">
                <Button variant="luxury" size="xl">
                  View Rooms
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="hero" size="xl">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
