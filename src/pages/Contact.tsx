import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, MessageCircle, Calendar, Users } from "lucide-react";
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Contact = () => {
  useScrollAnimation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to your backend
    console.log("Booking inquiry:", formData);
    alert("Thank you! We'll contact you soon about your booking inquiry.");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 luxury-gradient">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="font-playfair font-bold text-5xl md:text-6xl mb-6 text-luxury-charcoal">
              Contact & Booking
            </h1>
            <p className="text-xl text-muted-foreground">
              Ready to experience luxury? Let's plan your perfect stay
            </p>
          </div>
        </div>
      </section>

      {/* Contact & Booking Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Information */}
            <div className="animate-on-scroll">
              <h2 className="font-playfair font-bold text-3xl md:text-4xl mb-8">
                Get in Touch
              </h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start space-x-4">
                  <div className="luxury-gradient p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-luxury-charcoal" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Phone</h3>
                    <p className="text-muted-foreground">+233 XX XXX XXXX</p>
                    <p className="text-sm text-muted-foreground">Available 24/7</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="luxury-gradient p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-luxury-charcoal" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Email</h3>
                    <p className="text-muted-foreground">info@casaansvilla.com</p>
                    <p className="text-sm text-muted-foreground">We respond within 2 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="luxury-gradient p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-luxury-charcoal" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Location</h3>
                    <p className="text-muted-foreground">Premium Area, Accra, Ghana</p>
                    <p className="text-sm text-muted-foreground">Central location, easy access</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="luxury-gradient p-3 rounded-lg">
                    <MessageCircle className="w-6 h-6 text-luxury-charcoal" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">WhatsApp</h3>
                    <p className="text-muted-foreground">+233 XX XXX XXXX</p>
                    <p className="text-sm text-muted-foreground">Quick booking & support</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Book */}
              <div className="bg-card p-6 rounded-xl shadow-elegant">
                <h3 className="font-playfair font-semibold text-xl mb-4">Quick Book via WhatsApp</h3>
                <p className="text-muted-foreground mb-6">
                  For instant booking and immediate responses, contact us directly on WhatsApp.
                </p>
                <Button variant="luxury" size="lg" className="w-full">
                  <MessageCircle className="w-5 h-5" />
                  Book on WhatsApp
                </Button>
              </div>
            </div>

            {/* Booking Form */}
            <div className="animate-on-scroll">
              <div className="bg-card p-8 rounded-xl shadow-elegant">
                <h2 className="font-playfair font-bold text-3xl mb-6">Booking Inquiry</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+233 XX XXX XXXX"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="checkIn">Check-in Date *</Label>
                      <Input
                        id="checkIn"
                        name="checkIn"
                        type="date"
                        value={formData.checkIn}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="checkOut">Check-out Date *</Label>
                      <Input
                        id="checkOut"
                        name="checkOut"
                        type="date"
                        value={formData.checkOut}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="guests">Number of Guests *</Label>
                    <Input
                      id="guests"
                      name="guests"
                      type="number"
                      min="1"
                      max="10"
                      value={formData.guests}
                      onChange={handleInputChange}
                      placeholder="1-10 guests"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Special Requests or Questions</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about any special requirements, occasions, or questions you might have..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" variant="luxury" size="lg" className="w-full">
                    <Calendar className="w-5 h-5" />
                    Send Booking Inquiry
                  </Button>
                </form>

                <p className="text-sm text-muted-foreground mt-4 text-center">
                  * Required fields. We'll respond to your inquiry within 2 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12 animate-on-scroll">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl mb-6">
              Find Us in Accra
            </h2>
            <p className="text-lg text-muted-foreground">
              Located in a premium area with easy access to Accra's main attractions
            </p>
          </div>
          
          {/* Map placeholder */}
          <div className="bg-gradient-to-br from-luxury-beige to-luxury-cream rounded-xl h-96 flex items-center justify-center shadow-elegant animate-on-scroll">
            <div className="text-center text-muted-foreground">
              <MapPin className="w-16 h-16 mx-auto mb-4" />
              <p className="text-lg font-medium">Interactive Map</p>
              <p className="text-sm">Premium Location in Accra, Ghana</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;