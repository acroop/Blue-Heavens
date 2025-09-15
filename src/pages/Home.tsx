import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Clock, Award } from 'lucide-react';

export default function Home() {
  const handleOrderNow = () => {
    const message = encodeURIComponent("Hi! I'd like to place an order at Blue Heaven restaurant. Please share the menu and availability.");
    window.open(`https://wa.me/919748452939?text=${message}`, '_blank');
  };

  const highlights = [
    {
      icon: <Star className="w-6 h-6 text-[#FFD54F]" />,
      title: "Pure Veg",
      description: "100% vegetarian cuisine"
    },
    {
      icon: <Users className="w-6 h-6 text-[#4CAF50]" />,
      title: "Hygienic Kitchen",
      description: "Maintained to highest standards"
    },
    {
      icon: <Clock className="w-6 h-6 text-[#FF7F50]" />,
      title: "Fresh Ingredients",
      description: "Daily sourced premium ingredients"
    },
    {
      icon: <Award className="w-6 h-6 text-[#7B1E3D]" />,
      title: "Award Winning",
      description: "Recognized for excellence"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center hero-overlay">
        <video 
  className="absolute inset-0 w-full h-full object-cover"
  src="/hero-section.mp4"
  autoPlay
  loop
  muted
  playsInline
/>
<div className="absolute inset-0  bg-opacity-40" />

        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-montserrat">
            Blue Heaven
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-playfair italic">
            Where Every Meal is a Divine Experience
          </p>
          <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90">
            Indulge in authentic flavors crafted with love, served in an atmosphere that feels like home.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleOrderNow}
              className="btn-gradient-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 pulse"
            >
              Order Now
            </button>
            <Link
              to="/menu"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-[#1A1A1A] transition-all duration-200"
            >
              View Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Highlights */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4 font-montserrat">
              Why Choose Blue Heaven?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the perfect blend of tradition and quality that makes us special
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 hover-zoom"
              >
                <div className="flex justify-center mb-4">
                  {highlight.icon}
                </div>
                <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2 font-montserrat">
                  {highlight.title}
                </h3>
                <p className="text-gray-600">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4 font-montserrat">
              Chef's Specialties
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our most beloved dishes that keep our guests coming back
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Paneer Butter Masala",
                description: "Rich and creamy tomato-based curry with soft paneer cubes",
                price: "₹280",
                image: "/butter-paneer.jpg"
              },
              {
                name: "Dal Makhani",
                description: "Slow-cooked black lentils in butter and cream",
                price: "₹220",
                image: "/dal-makhani.jpg"
              },
              {
                name: "Biryani Special",
                description: "Aromatic basmati rice with vegetables and traditional spices",
                price: "₹320",
                image: "/biriyani.jpg"
              }
            ].map((dish, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover-zoom"
              >
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${dish.image})` }}
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-[#1A1A1A] font-montserrat">
                      {dish.name}
                    </h3>
                    <span className="text-[#FF7F50] font-bold text-lg">
                      {dish.price}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{dish.description}</p>
                  <div className="flex items-center text-[#FFD54F]">
                    <Star className="w-4 h-4 mr-1" />
                    <span className="text-sm font-medium text-[#7B1E3D]">
                      Chef's Choice
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="btn-gradient-orange text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#1A1A1A] text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-montserrat">
            Ready to Experience Blue Heaven?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book your table or order takeaway for an unforgettable dining experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleOrderNow}
              className="btn-gradient-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Order Takeaway
            </button>
            <Link
              to="/contact"
              className="btn-gradient-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
