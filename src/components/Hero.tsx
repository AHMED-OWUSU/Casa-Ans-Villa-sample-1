import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Users, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

// Import hero images using dynamic imports to handle spaces in filenames
const heroImage1 = new URL("@/assets/images/hero images/hero 1.JPG", import.meta.url).href;
const heroImage2 = new URL("@/assets/images/hero images/hero 2.JPG", import.meta.url).href;
const heroImage3 = new URL("@/assets/images/hero images/hero 3.JPG", import.meta.url).href;

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroImages = [heroImage1, heroImage2, heroImage3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images with Fade Transition */}
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}
      
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-background px-4 max-w-4xl mx-auto pt-20 md:pt-0">
        <div className="animate-fade-in">
          <h1 className="font-playfair font-bold text-3xl sm:text-4xl md:text-7xl lg:text-8xl mb-4 md:mb-6 leading-tight">
            Casa Ans Villa
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 text-background/90 font-light max-w-2xl mx-auto px-2">
            Experience luxury in our exquisite 5-bedroom villa in the heart of Accra. 
            Where elegance meets comfort for the perfect short stay.
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 mb-6 md:mb-10 text-background/80">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm font-medium">Up to 10 Guests</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm font-medium">Short Stay</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-xs sm:text-sm font-medium">Luxury Experience</span>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <Link to="/accommodation">
              <Button variant="luxury" size="lg" className="group w-full sm:w-auto">
                Explore Rooms
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-smooth group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                Book Your Stay
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Image Navigation Dots */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 sm:space-x-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              index === currentImageIndex
                ? 'bg-background scale-125'
                : 'bg-background/50 hover:bg-background/75'
            }`}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-16 sm:bottom-20 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-background/50 rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-background/50 rounded-full mt-1.5 sm:mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;