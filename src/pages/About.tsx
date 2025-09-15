import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function About() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Priya Sharma",
      rating: 5,
      text: "Absolutely amazing food! The paneer butter masala was divine and the service was exceptional. Will definitely come back!",
      date: "2 weeks ago"
    },
    {
      name: "Rajesh Kumar",
      rating: 5,
      text: "Best vegetarian restaurant in the area. Fresh ingredients, great taste, and very hygienic. Highly recommended!",
      date: "1 month ago"
    },
    {
      name: "Anita Patel",
      rating: 5,
      text: "The biryani here is outstanding! Great ambiance and friendly staff. Perfect place for family dining.",
      date: "3 weeks ago"
    },
    {
      name: "Vikram Singh",
      rating: 5,
      text: "Incredible flavors and authentic taste. The dal makhani is the best I've ever had. Five stars!",
      date: "1 week ago"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-6 font-montserrat fade-in">
              Our Story
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
              A journey of passion, tradition, and the pursuit of culinary excellence
            </p>
          </div>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Story Content */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6 font-montserrat">
                A Culinary Legacy Born from Love
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Blue Heaven was born from a simple dream - to create a place where families and friends could 
                gather to enjoy authentic, wholesome vegetarian cuisine in an atmosphere that feels like home.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Founded in 2010 by Chef Ramesh and his wife Sunita, our restaurant has grown from a small 
                family-run establishment to one of the most beloved dining destinations in the city. What hasn't 
                changed is our commitment to using only the freshest ingredients and traditional cooking methods 
                passed down through generations.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Every dish that leaves our kitchen is crafted with the same care and attention we would give 
                to meals for our own family. We believe that great food has the power to bring people together, 
                create memories, and nourish both body and soul.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center p-4 bg-[#FAFAFA] rounded-lg">
                  <div className="text-3xl font-bold text-[#FF7F50] mb-2">13+</div>
                  <div className="text-gray-600">Years of Excellence</div>
                </div>
                <div className="text-center p-4 bg-[#FAFAFA] rounded-lg">
                  <div className="text-3xl font-bold text-[#4CAF50] mb-2">50K+</div>
                  <div className="text-gray-600">Happy Customers</div>
                </div>
              </div>
            </div>

            {/* Owner Image */}
            <div className="relative">
              <div 
                className="rounded-lg shadow-2xl overflow-hidden"
                style={{ paddingBottom: '75%' }}
              >
                <img 
                  src="/images/owner-chef.jpg" 
                  alt="Chef Ramesh and Sunita - Owners of Blue Heaven"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#7B1E3D] text-white p-6 rounded-lg shadow-lg">
                <h3 className="font-bold text-lg mb-2">Meet the Founders</h3>
                <p className="text-sm opacity-90">Chef Ramesh & Sunita</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6 font-montserrat">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Blue Heaven
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality First",
                description: "We source only the finest ingredients and maintain the highest standards in every aspect of our service.",
                icon: "🌟"
              },
              {
                title: "Traditional Recipes",
                description: "Our dishes are prepared using time-honored recipes that have been perfected over generations.",
                icon: "📖"
              },
              {
                title: "Family Values",
                description: "We treat every guest like family and create an environment where everyone feels welcome and cherished.",
                icon: "❤️"
              }
            ].map((value, index) => (
              <div 
                key={index}
                className="text-center p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-[#1A1A1A] mb-4 font-montserrat">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6 font-montserrat">
              What Our Guests Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real reviews from our valued customers who have experienced Blue Heaven
            </p>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-[#FAFAFA] rounded-lg p-8 md:p-12 shadow-lg">
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-[#FFD54F] fill-current" />
                ))}
              </div>
              
              <blockquote className="text-xl md:text-2xl text-gray-700 text-center mb-6 font-playfair italic">
                "{testimonials[currentTestimonial].text}"
              </blockquote>
              
              <div className="text-center">
                <div className="font-semibold text-[#1A1A1A] text-lg mb-1">
                  {testimonials[currentTestimonial].name}
                </div>
                <div className="text-gray-500 text-sm">
                  {testimonials[currentTestimonial].date}
                </div>
              </div>
            </div>
            
            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow duration-200"
            >
              <ChevronLeft className="w-6 h-6 text-[#1A1A1A]" />
            </button>
            
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:shadow-xl transition-shadow duration-200"
            >
              <ChevronRight className="w-6 h-6 text-[#1A1A1A]" />
            </button>
            
            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentTestimonial ? 'bg-[#FF7F50]' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
