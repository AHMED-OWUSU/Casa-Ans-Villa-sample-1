import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Wifi, Car, Shield, ChefHat, Coffee, Tv, Bath, Wine, Utensils, Home, Users } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Amenities = () => {
  useScrollAnimation();
  const amenities = [
    {
      category: "Kitchen & Dining",
      icon: ChefHat,
      items: [
        {
          icon: Coffee,
          title: "Fully Equipped Kitchen",
          description: "Modern appliances, cookware, and everything needed for self-catering"
        },
        {
          icon: Utensils,
          title: "Optional Chef Service",
          description: "Professional chef available for special occasions and meals"
        },
        {
          icon: Wine,
          title: "Minibar",
          description: "Complimentary beverages and premium spirits selection"
        }
      ]
    },
    {
      category: "Comfort & Entertainment",
      icon: Home,
      items: [
        {
          icon: Tv,
          title: "Smart TVs",
          description: "Premium entertainment systems in all bedrooms and living areas"
        },
        {
          icon: Wifi,
          title: "High-Speed WiFi",
          description: "Complimentary high-speed internet throughout the property"
        },
        {
          icon: Bath,
          title: "Premium Toiletries",
          description: "Luxury bath amenities and fresh towels daily"
        }
      ]
    },
    {
      category: "Security & Convenience",
      icon: Shield,
      items: [
        {
          icon: Shield,
          title: "24/7 Security",
          description: "Round-the-clock security for your peace of mind"
        },
        {
          icon: Car,
          title: "Free Parking",
          description: "Secure parking space included with your stay"
        },
        {
          icon: Users,
          title: "Concierge Service",
          description: "Airport pickup and local assistance available upon request"
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 luxury-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="font-playfair font-bold text-5xl md:text-6xl mb-6 text-luxury-charcoal">
              Premium Amenities
            </h1>
            <p className="text-xl text-muted-foreground">
              Every comfort and convenience for your luxury stay
            </p>
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {amenities.map((category, categoryIndex) => (
              <div key={categoryIndex} className="animate-on-scroll">
                <div className="text-center mb-12">
                  <div className="luxury-gradient w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <category.icon className="w-10 h-10 text-luxury-charcoal" />
                  </div>
                  <h2 className="font-playfair font-bold text-3xl md:text-4xl text-luxury-charcoal">
                    {category.category}
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {category.items.map((item, itemIndex) => (
                    <div 
                      key={itemIndex}
                      className="bg-card p-8 rounded-xl shadow-elegant hover:shadow-luxury transition-luxury text-center"
                      style={{ animationDelay: `${itemIndex * 0.1}s` }}
                    >
                      <div className="bg-accent w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
                        <item.icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="font-playfair font-semibold text-xl mb-4">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-luxury-charcoal text-luxury-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-on-scroll">
            <h2 className="font-playfair font-bold text-4xl md:text-5xl mb-8">
              Additional Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="space-y-4">
                <h3 className="font-playfair font-semibold text-xl text-luxury-gold">
                  Available Upon Request
                </h3>
                <ul className="space-y-3 text-luxury-cream/90">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                    <span>Airport pickup and drop-off</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                    <span>Private chef services</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                    <span>Daily housekeeping</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                    <span>Laundry services</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="font-playfair font-semibold text-xl text-luxury-gold">
                  Complimentary
                </h3>
                <ul className="space-y-3 text-luxury-cream/90">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                    <span>Welcome refreshments</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                    <span>Bottled water</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                    <span>Local area information</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                    <span>24/7 support hotline</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-12">
              <Link to="/contact">
                <Button variant="luxury" size="xl">
                  Book Your Stay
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

export default Amenities;