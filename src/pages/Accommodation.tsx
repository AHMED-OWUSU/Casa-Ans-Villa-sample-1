import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Bed, Users, Bath, Wifi, Tv, Coffee, Star, Maximize2, ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useState } from "react";

const Accommodation = () => {
  useScrollAnimation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Carousel navigation functions
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % masterSuiteImages.length);
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + masterSuiteImages.length) % masterSuiteImages.length);
  };
  
  const goToImage = (index: number) => {
    setCurrentImageIndex(index);
  };
  
  // Master Suite Images
  const masterSuiteImages = [
    { src: "/src/assets/images/master suite/master 1.JPG", alt: "Master Suite - Bedroom View 1" },
    { src: "/src/assets/images/master suite/master 2.JPG", alt: "Master Suite - Bedroom View 2" },
    { src: "/src/assets/images/master suite/master 3.JPG", alt: "Master Suite - Bedroom View 3" },
    { src: "/src/assets/images/master suite/master 4.JPG", alt: "Master Suite - Bedroom View 4" },
    { src: "/src/assets/images/master suite/master 5.JPG", alt: "Master Suite - Bedroom View 5" },
    { src: "/src/assets/images/master suite/master 6.JPG", alt: "Master Suite - Bedroom View 6" },
    { src: "/src/assets/images/master suite/master 7.JPG", alt: "Master Suite - Bedroom View 7" },
    { src: "/src/assets/images/master suite/master 8.JPG", alt: "Master Suite - Bedroom View 8" },
    { src: "/src/assets/images/master suite/master 9.JPG", alt: "Master Suite - Bedroom View 9" },
    { src: "/src/assets/images/master suite/master 10.JPG", alt: "Master Suite - Bedroom View 10" },
    { src: "/src/assets/images/master suite/master washroom 1.JPG", alt: "Master Suite - Bathroom 1" },
    { src: "/src/assets/images/master suite/master washroom 2.JPG", alt: "Master Suite - Bathroom 2" }
  ];

  const rooms = [
    {
      id: 1,
      name: "Master Suite",
      size: "King Size",
      guests: "2 Guests",
      bathrooms: "En-suite + Walk-in Closet",
      features: ["Private Balcony", "Smart TV", "Mini Bar", "Work Desk"],
      description: "Expansive master bedroom with luxury furnishings and panoramic city views."
    },
    {
      id: 2,
      name: "Deluxe Room 1",
      size: "Queen Size",
      guests: "2 Guests", 
      bathrooms: "Private Bathroom",
      features: ["Garden View", "Smart TV", "Reading Nook", "Premium Linens"],
      description: "Elegant room with sophisticated décor and garden views for a peaceful stay."
    },
    {
      id: 3,
      name: "Deluxe Room 2",
      size: "Queen Size",
      guests: "2 Guests",
      bathrooms: "Private Bathroom", 
      features: ["Pool View", "Smart TV", "Seating Area", "Premium Amenities"],
      description: "Stylish accommodation overlooking the pool area with modern amenities."
    },
    {
      id: 4,
      name: "Twin Room 1",
      size: "Twin Beds",
      guests: "2 Guests",
      bathrooms: "Shared Bathroom",
      features: ["Natural Light", "Smart TV", "Study Area", "Quality Furnishings"],
      description: "Comfortable twin room perfect for friends or colleagues traveling together."
    },
    {
      id: 5,
      name: "Twin Room 2", 
      size: "Twin Beds",
      guests: "2 Guests",
      bathrooms: "Shared Bathroom",
      features: ["Bright & Airy", "Smart TV", "Storage Space", "Modern Design"],
      description: "Well-appointed twin room with contemporary design and excellent natural light."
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
              Luxury Accommodation
            </h1>
            <p className="text-xl text-muted-foreground">
              5 beautifully designed bedrooms for up to 10 guests
            </p>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section className="py-16 bg-gradient-to-br from-luxury-cream via-background to-luxury-beige">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12 animate-on-scroll">
            <div className="inline-block mb-4">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider">Our Rooms</span>
            </div>
            <h2 className="font-playfair font-bold text-3xl md:text-4xl mb-4 text-luxury-charcoal">
              Luxury Accommodation
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our carefully designed rooms, each offering comfort and elegance
            </p>
          </div>

          {/* Master Suite Card */}
          <div className="max-w-4xl mx-auto mb-16 animate-on-scroll">
            <div className="bg-background/80 backdrop-blur-sm rounded-2xl shadow-luxury border border-luxury-beige/50 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Image Carousel */}
                <div className="relative">
                  <div className="aspect-[4/3] overflow-hidden group cursor-pointer" onClick={() => setSelectedImage(masterSuiteImages[currentImageIndex].src)}>
                    <img 
                      src={masterSuiteImages[currentImageIndex].src} 
                      alt={masterSuiteImages[currentImageIndex].alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <Maximize2 className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Navigation Arrows */}
                    <button 
                      onClick={(e) => { e.stopPropagation(); prevImage(); }}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300 opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    
                    <button 
                      onClick={(e) => { e.stopPropagation(); nextImage(); }}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300 opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* Thumbnail Navigation */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {masterSuiteImages.slice(0, 6).map((image, index) => (
                        <button
                          key={index}
                          onClick={() => goToImage(index)}
                          className={`relative flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden transition-all duration-300 ${
                            index === currentImageIndex 
                              ? 'ring-2 ring-white scale-105' 
                              : 'opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img 
                            src={image.src} 
                            alt={image.alt}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Room Details */}
                <div className="p-8">
                  <div className="mb-6">
                    <h3 className="font-playfair font-bold text-2xl mb-2 text-luxury-charcoal">Master Suite</h3>
                    <p className="text-luxury-gold font-medium">Premium Experience</p>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Our crown jewel - a spacious master suite with king-size bed, en-suite bathroom, 
                    and premium amenities for the ultimate luxury experience.
                  </p>

                  {/* Quick Specs */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-3 bg-luxury-gold/5 rounded-lg">
                      <Bed className="w-5 h-5 text-luxury-gold mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Bed</p>
                      <p className="text-sm font-medium">King Size</p>
                    </div>
                    <div className="text-center p-3 bg-luxury-gold/5 rounded-lg">
                      <Users className="w-5 h-5 text-luxury-gold mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Guests</p>
                      <p className="text-sm font-medium">2</p>
                    </div>
                    <div className="text-center p-3 bg-luxury-gold/5 rounded-lg">
                      <Bath className="w-5 h-5 text-luxury-gold mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Bathroom</p>
                      <p className="text-sm font-medium">En-suite</p>
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-sm mb-3 text-luxury-charcoal">Key Features</h4>
                    <div className="flex flex-wrap gap-2">
                      {["Private Balcony", "Smart TV", "Mini Bar", "City Views"].map((feature, idx) => (
                        <span key={idx} className="px-3 py-1 bg-luxury-gold/10 text-luxury-gold text-xs rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link to="/contact">
                    <Button variant="luxury" size="lg" className="w-full group">
                      Book Master Suite
                      <Star className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform duration-300" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <img 
              src={selectedImage} 
              alt="Master Suite" 
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Common Amenities */}
      <section className="py-20 luxury-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16 animate-on-scroll">
            <h2 className="font-playfair font-bold text-4xl md:text-5xl mb-6 text-luxury-charcoal">
              Shared Amenities
            </h2>
            <p className="text-lg text-muted-foreground">
              All guests enjoy access to our premium shared facilities
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Wifi, name: "High-Speed WiFi" },
              { icon: Tv, name: "Smart TVs" },
              { icon: Coffee, name: "Full Kitchen" },
              { icon: Bath, name: "Premium Toiletries" }
            ].map((amenity, index) => (
              <div 
                key={index}
                className="text-center animate-on-scroll"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-background w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-elegant">
                  <amenity.icon className="w-8 h-8 text-primary" />
                </div>
                <p className="font-medium text-luxury-charcoal">{amenity.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Accommodation;