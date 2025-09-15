import React from 'react';
import { MapPin, Phone, Clock, MessageCircle, Mail } from 'lucide-react';

export default function Contact() {
  const handleOrderTakeout = () => {
    const message = encodeURIComponent("Hi! I'd like to place a takeout order from Blue Heaven restaurant. Could you please share the available menu and timings?");
    window.open(`https://wa.me/919748452939?text=${message}`, '_blank');
  };

  const handleCall = () => {
    window.open('tel:+919748452939', '_self');
  };

  const handleEmail = () => {
    window.open('mailto:info@blueheavenrestaurant.com', '_self');
  };

  return (
    <div className="min-h-screen pt-16 bg-[#FAFAFA]">
      {/* Header */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-6 font-montserrat fade-in">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
            We'd love to hear from you. Get in touch for reservations, orders, or just to say hello
          </p>
        </div>
      </section>

      {/* Contact Information & Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-[#1A1A1A] mb-8 font-montserrat">
                  Get in Touch
                </h2>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-lg">
                <div className="bg-[#FF7F50] p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">Visit Us</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Ward No 28, Holding No - 12<br />
                    Block no - C 26,02,08, VIP Rd<br />
                    Near Indraprastha Gate, Mondal Ganthi<br />
                    Kaikhali, West Bengal 700052
                  </p>
                  <a 
                    href="https://maps.app.goo.gl/BbyupH6r5o8TFsau6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-[#FF7F50] hover:text-[#FF6B35] font-semibold transition-colors"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-lg">
                <div className="bg-[#4CAF50] p-3 rounded-full">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">Call Us</h3>
                  <p className="text-gray-600 mb-2">
                    +91 97484 52939
                  </p>
                  <button 
                    onClick={handleCall}
                    className="text-[#4CAF50] hover:text-[#45A049] font-semibold transition-colors"
                  >
                    Call Now →
                  </button>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-lg">
                <div className="bg-[#7B1E3D] p-3 rounded-full">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">Email Us</h3>
                  <p className="text-gray-600 mb-2">
                    info@blueheavenrestaurant.com
                  </p>
                  <button 
                    onClick={handleEmail}
                    className="text-[#7B1E3D] hover:text-[#5D1729] font-semibold transition-colors"
                  >
                    Send Email →
                  </button>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-lg">
                <div className="bg-[#FFD54F] p-3 rounded-full">
                  <Clock className="w-6 h-6 text-[#1A1A1A]" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">Opening Hours</h3>
                  <div className="text-gray-600 space-y-1">
                    <p>Monday - Sunday</p>
                    <p className="font-semibold">7:00 AM - 11:00 PM</p>
                    <p className="text-sm text-[#FF7F50] mt-2">Open all days of the week!</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-gradient-to-r from-[#25D366] to-[#20BD5A] p-6 rounded-lg text-white">
                <div className="flex items-center space-x-4 mb-4">
                  <MessageCircle className="w-8 h-8" />
                  <div>
                    <h3 className="text-xl font-semibold">Quick Order via WhatsApp</h3>
                    <p className="opacity-90">Fast and convenient takeout ordering</p>
                  </div>
                </div>
                <button 
                  onClick={handleOrderTakeout}
                  className="bg-white text-[#25D366] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-200"
                >
                  Order Takeout Now
                </button>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="h-[600px] bg-white rounded-lg shadow-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3682.5508586172614!2d88.43492359999999!3d22.6332414!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89f9c3e635a29%3A0x391ee0655698f054!2sHappy%20wali%20Rasoi!5e0!3m2!1sen!2sin!4v1757773666543!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Blue Heaven Restaurant Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Special Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6 font-montserrat">
              Why Choose Blue Heaven?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🚗",
                title: "Free Parking",
                description: "Ample parking space available for all guests"
              },
              {
                icon: "📱",
                title: "Online Ordering",
                description: "Easy WhatsApp ordering for takeaway"
              },
              {
                icon: "👥",
                title: "Family Friendly",
                description: "Special menu and seating for families with kids"
              },
              {
                icon: "♿",
                title: "Accessible",
                description: "Wheelchair accessible entrance and seating"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="text-center p-6 bg-[#FAFAFA] rounded-lg hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2 font-montserrat">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-[#1A1A1A] text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-montserrat">
            Ready to Visit Blue Heaven?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Whether it's a family dinner, celebration, or quick takeaway - we're here to serve you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                const message = encodeURIComponent("Hi! I'd like to make a reservation at Blue Heaven restaurant. Could you please let me know the availability?");
                window.open(`https://wa.me/919748452939?text=${message}`, '_blank');
              }}
              className="btn-gradient-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Make Reservation
            </button>
            <button
              onClick={handleOrderTakeout}
              className="btn-gradient-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Order Takeaway
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
