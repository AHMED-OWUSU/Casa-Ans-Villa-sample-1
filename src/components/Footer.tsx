import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-luxury-charcoal text-luxury-cream">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="/src/assets/images/casa logo.png" 
                alt="Casa Ans Villa Logo" 
                className="h-10 w-auto"
              />
              <div>
                <h3 className="font-playfair font-bold text-xl">Casa Ans Villa</h3>
                <p className="text-sm text-luxury-cream/80">Luxury Short Stay</p>
              </div>
            </div>
            <p className="text-luxury-cream/80 text-sm leading-relaxed">
              Experience the finest luxury accommodation in Accra. Our 5-bedroom villa 
              offers unparalleled comfort and elegance for your perfect getaway.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-playfair font-semibold text-lg">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/about" className="text-luxury-cream/80 hover:text-luxury-gold transition-smooth text-sm">
                About Us
              </Link>
              <Link to="/accommodation" className="text-luxury-cream/80 hover:text-luxury-gold transition-smooth text-sm">
                Accommodation
              </Link>
              <Link to="/amenities" className="text-luxury-cream/80 hover:text-luxury-gold transition-smooth text-sm">
                Amenities
              </Link>
              <Link to="/gallery" className="text-luxury-cream/80 hover:text-luxury-gold transition-smooth text-sm">
                Gallery
              </Link>
              <Link to="/contact" className="text-luxury-cream/80 hover:text-luxury-gold transition-smooth text-sm">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-playfair font-semibold text-lg">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-luxury-cream/80 text-sm">
                <MapPin className="w-4 h-4 text-luxury-gold" />
                <span>Accra, Ghana</span>
              </div>
              <div className="flex items-center space-x-3 text-luxury-cream/80 text-sm">
                <Phone className="w-4 h-4 text-luxury-gold" />
                <span>+233 XX XXX XXXX</span>
              </div>
              <div className="flex items-center space-x-3 text-luxury-cream/80 text-sm">
                <Mail className="w-4 h-4 text-luxury-gold" />
                <span>info@casaansvilla.com</span>
              </div>
            </div>
          </div>

          {/* Book Now */}
          <div className="space-y-4">
            <h4 className="font-playfair font-semibold text-lg">Ready to Book?</h4>
            <p className="text-luxury-cream/80 text-sm">
              Start your luxury experience today. Contact us for availability and special offers.
            </p>
            <Link to="/contact">
              <Button variant="luxury" size="lg" className="w-full">
                <Phone className="w-4 h-4" />
                Book Now
              </Button>
            </Link>
            
            {/* Social Links */}
            <div className="flex space-x-4 pt-4">
              <a href="#" className="text-luxury-cream/60 hover:text-luxury-gold transition-smooth">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-luxury-cream/60 hover:text-luxury-gold transition-smooth">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-luxury-cream/60 hover:text-luxury-gold transition-smooth">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-luxury-cream/20 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-luxury-cream/60 text-sm">
            © 2024 Casa Ans Villa. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="text-luxury-cream/60 hover:text-luxury-gold text-sm transition-smooth">
              Privacy Policy
            </a>
            <a href="#" className="text-luxury-cream/60 hover:text-luxury-gold text-sm transition-smooth">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;