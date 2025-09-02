import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MapPin, Star, Users, Heart } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const About = () => {
  useScrollAnimation();
  
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Enhanced Hero Section */}
      <section className="pt-32 pb-24 bg-gradient-to-br from-luxury-cream via-background to-luxury-beige relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-gold rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-luxury-gold rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center animate-on-scroll">
            <div className="inline-block mb-6">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider">About Us</span>
            </div>
            <h1 className="font-playfair font-bold text-5xl md:text-7xl mb-8 text-luxury-charcoal leading-tight">
              About Casa Ans Villa
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Where luxury meets comfort in the heart of Accra. Discover our story of exceptional hospitality and unparalleled elegance.
            </p>
            
            {/* Decorative Elements */}
            <div className="flex justify-center items-center gap-4 mt-12">
              <div className="w-16 h-px bg-luxury-gold"></div>
              <div className="w-3 h-3 bg-luxury-gold rounded-full"></div>
              <div className="w-16 h-px bg-luxury-gold"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-gradient-to-br from-luxury-cream via-background to-luxury-beige">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-on-scroll">
              <h2 className="font-playfair font-bold text-4xl md:text-5xl mb-6 text-luxury-charcoal">
                Experience Casa Ans Villa
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Take a virtual tour of our luxury villa and discover the elegance and comfort that awaits you
              </p>
            </div>
            
            <div className="relative animate-on-scroll">
              <div className="relative rounded-2xl overflow-hidden shadow-luxury group">
                <video
                  className="w-full h-auto"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/src/assets/images/hero images/hero 1.JPG"
                >
                  <source src="/src/assets/intro video/CASA ANS villa 2.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                {/* Video Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Play Button Overlay (for when video is paused) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <div className="w-0 h-0 border-l-[12px] border-l-white border-y-[8px] border-y-transparent ml-1"></div>
                  </div>
                </div>
              </div>
              
              {/* Video Caption */}
              <div className="text-center mt-6">
                <p className="text-sm text-muted-foreground italic">
                  Casa Ans Villa - Your luxury escape in Accra
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Story Section */}
      <section className="py-24 bg-gradient-to-br from-background via-luxury-cream to-luxury-beige relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/2 left-0 w-64 h-64 bg-luxury-gold rounded-full blur-3xl transform -translate-y-1/2"></div>
          <div className="absolute top-1/2 right-0 w-64 h-64 bg-luxury-gold rounded-full blur-3xl transform -translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="animate-on-scroll">
              <div className="inline-block mb-6">
                <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider">Our Story</span>
              </div>
              <h2 className="font-playfair font-bold text-4xl md:text-5xl mb-8 text-luxury-charcoal leading-tight">
                Crafting Extraordinary
                <span className="block text-luxury-gold">Experiences</span>
              </h2>
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Casa Ans Villa was born from a passion for creating extraordinary experiences. 
                  Located in one of Accra's most prestigious neighborhoods, our luxury villa 
                  represents the perfect fusion of modern elegance and Ghanaian hospitality.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Every detail has been carefully curated to ensure our guests experience 
                  the highest standards of comfort and luxury. From our spacious bedrooms 
                  to our world-class amenities, we're committed to making your stay unforgettable.
                </p>
              </div>
              
              <div className="mt-10">
                <Link to="/contact">
                  <Button variant="luxury" size="lg" className="group">
                    Book Your Experience
                    <div className="w-2 h-2 bg-luxury-charcoal rounded-full ml-2 group-hover:scale-150 transition-transform duration-300"></div>
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="animate-on-scroll">
              <div className="bg-background/80 backdrop-blur-sm p-10 rounded-3xl shadow-luxury border border-luxury-beige/50 relative overflow-hidden">
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-luxury-gold/10 rounded-full blur-2xl"></div>
                
                <div className="relative z-10">
                  <h3 className="font-playfair font-bold text-3xl mb-8 text-luxury-charcoal">Why Casa Ans Villa?</h3>
                  <div className="space-y-8">
                    <div className="group flex items-start space-x-6 hover:bg-luxury-gold/5 p-4 rounded-xl transition-all duration-300">
                      <div className="luxury-gradient p-3 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <Star className="w-6 h-6 text-luxury-charcoal" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-2 text-luxury-charcoal">Luxury Standards</h4>
                        <p className="text-muted-foreground">Premium furnishings and world-class amenities</p>
                      </div>
                    </div>
                    <div className="group flex items-start space-x-6 hover:bg-luxury-gold/5 p-4 rounded-xl transition-all duration-300">
                      <div className="luxury-gradient p-3 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <MapPin className="w-6 h-6 text-luxury-charcoal" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-2 text-luxury-charcoal">Prime Location</h4>
                        <p className="text-muted-foreground">Heart of Accra with easy access to attractions</p>
                      </div>
                    </div>
                    <div className="group flex items-start space-x-6 hover:bg-luxury-gold/5 p-4 rounded-xl transition-all duration-300">
                      <div className="luxury-gradient p-3 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <Users className="w-6 h-6 text-luxury-charcoal" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-2 text-luxury-charcoal">Personalized Service</h4>
                        <p className="text-muted-foreground">Dedicated support for all your needs</p>
                      </div>
                    </div>
                    <div className="group flex items-start space-x-6 hover:bg-luxury-gold/5 p-4 rounded-xl transition-all duration-300">
                      <div className="luxury-gradient p-3 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <Heart className="w-6 h-6 text-luxury-charcoal" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-2 text-luxury-charcoal">Attention to Detail</h4>
                        <p className="text-muted-foreground">Every aspect designed for your comfort</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Mission Section */}
      <section className="py-24 bg-gradient-to-br from-luxury-charcoal via-luxury-charcoal to-luxury-charcoal/95 text-luxury-cream relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/2 w-96 h-96 bg-luxury-gold rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-luxury-gold rounded-full blur-3xl transform translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center animate-on-scroll">
            <div className="inline-block mb-8">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider">Our Mission</span>
            </div>
            <h2 className="font-playfair font-bold text-4xl md:text-6xl mb-12 leading-tight">
              Creating Memories That
              <span className="block text-luxury-gold">Last a Lifetime</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <div className="text-left">
                <p className="text-xl mb-6 text-luxury-cream/90 leading-relaxed">
                  To provide discerning travelers with an unparalleled luxury experience 
                  in Accra. We believe that exceptional accommodation goes beyond beautiful 
                  spaces—it's about creating memories that last a lifetime.
                </p>
              </div>
              <div className="text-left">
                <p className="text-lg text-luxury-cream/80 leading-relaxed">
                  Whether you're visiting for business or pleasure, traveling with family 
                  or friends, Casa Ans Villa is your home away from home in Ghana's vibrant capital.
                </p>
              </div>
            </div>
            
            {/* Mission Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="group">
                <div className="w-16 h-16 bg-luxury-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-luxury-gold/30 transition-colors duration-300">
                  <Heart className="w-8 h-8 text-luxury-gold" />
                </div>
                <h3 className="font-playfair font-semibold text-xl mb-3">Passion</h3>
                <p className="text-luxury-cream/80 text-sm">Driven by our love for exceptional hospitality</p>
              </div>
              <div className="group">
                <div className="w-16 h-16 bg-luxury-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-luxury-gold/30 transition-colors duration-300">
                  <Star className="w-8 h-8 text-luxury-gold" />
                </div>
                <h3 className="font-playfair font-semibold text-xl mb-3">Excellence</h3>
                <p className="text-luxury-cream/80 text-sm">Committed to the highest standards of service</p>
              </div>
              <div className="group">
                <div className="w-16 h-16 bg-luxury-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-luxury-gold/30 transition-colors duration-300">
                  <Users className="w-8 h-8 text-luxury-gold" />
                </div>
                <h3 className="font-playfair font-semibold text-xl mb-3">Community</h3>
                <p className="text-luxury-cream/80 text-sm">Building connections through shared experiences</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;