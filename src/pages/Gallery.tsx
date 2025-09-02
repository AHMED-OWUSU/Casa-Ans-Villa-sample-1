import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Camera, Play } from "lucide-react";
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Gallery = () => {
  useScrollAnimation();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  
  // Placeholder gallery items - in a real app these would be actual images
  const galleryItems = [
    { id: 1, type: "image", title: "Villa Exterior", category: "exterior" },
    { id: 2, type: "image", title: "Master Suite", category: "bedrooms" },
    { id: 3, type: "image", title: "Living Area", category: "common" },
    { id: 4, type: "image", title: "Kitchen", category: "common" },
    { id: 5, type: "image", title: "Pool Area", category: "exterior" },
    { id: 6, type: "image", title: "Deluxe Room", category: "bedrooms" },
    { id: 7, type: "image", title: "Dining Area", category: "common" },
    { id: 8, type: "image", title: "Garden View", category: "exterior" },
    { id: 9, type: "video", title: "Virtual Tour", category: "tour" },
  ];

  const categories = ["all", "exterior", "bedrooms", "common", "tour"];
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = activeCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 luxury-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="font-playfair font-bold text-5xl md:text-6xl mb-6 text-luxury-charcoal">
              Villa Gallery
            </h1>
            <p className="text-xl text-muted-foreground">
              Explore the beauty and elegance of Casa Ans Villa
            </p>
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-lg transition-luxury font-medium capitalize ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-elegant"
                    : "bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {category === "all" ? "All" : category.replace(/([A-Z])/g, ' $1').trim()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <div 
                key={item.id}
                className="group relative aspect-square bg-gradient-to-br from-luxury-beige to-luxury-cream rounded-xl overflow-hidden shadow-elegant hover:shadow-luxury transition-luxury cursor-pointer animate-on-scroll"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedImage(item.id)}
              >
                {/* Placeholder Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    {item.type === "video" ? (
                      <Play className="w-16 h-16 mx-auto mb-4" />
                    ) : (
                      <Camera className="w-16 h-16 mx-auto mb-4" />
                    )}
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm capitalize">{item.category}</p>
                  </div>
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-luxury-charcoal/0 group-hover:bg-luxury-charcoal/20 transition-luxury" />
                
                {/* Video Play Icon */}
                {item.type === "video" && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-luxury-charcoal/80 rounded-full p-2">
                      <Play className="w-5 h-5 text-luxury-cream" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-20 bg-luxury-charcoal text-luxury-cream">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-on-scroll">
            <h2 className="font-playfair font-bold text-4xl md:text-5xl mb-6">
              Take a Virtual Tour
            </h2>
            <p className="text-xl mb-8 text-luxury-cream/90">
              Experience Casa Ans Villa from the comfort of your home with our 
              immersive 360° virtual tour.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="luxury" size="xl">
                <Play className="w-5 h-5" />
                Start Virtual Tour
              </Button>
              <Link to="/contact">
                <Button variant="hero" size="xl">
                  Schedule Visit
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-luxury-gold transition-colors text-xl"
            >
              ✕
            </button>
            <div className="bg-gradient-to-br from-luxury-beige to-luxury-cream aspect-video rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Camera className="w-24 h-24 mx-auto mb-4" />
                <p className="text-lg">
                  {galleryItems.find(item => item.id === selectedImage)?.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;