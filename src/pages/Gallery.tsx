import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      src: "/dining.png",
      alt: "Blue Heaven Restaurant Interior",
      category: "Interior"
    },
    {
      src: "/butter-paneer.jpg", 
      alt: "Paneer Butter Masala",
      category: "Food"
    },
    {
      src: "/images/gallery/kitchen-chef.jpg",
      alt: "Chef preparing food in kitchen",
      category: "Kitchen"
    },
    {
      src: "/dal-makhani.jpg",
      alt: "Dal Makhani close-up",
      category: "Food"
    },
    {
      src: "/restaurant-interior.jpg",
      alt: "Dining area with customers",
      category: "Interior"
    },
    {
      src: "/images/gallery/biryani-preparation.jpg",
      alt: "Biryani being prepared",
      category: "Kitchen"
    },
    {
      src: "/images/gallery/fresh-vegetables-prep.jpg",
      alt: "Fresh vegetables preparation",
      category: "Kitchen"
    },
    {
      src: "/chapatis.jpg",
      alt: "Tandoori dishes",
      category: "Food"
    },
    {
      src: "/images/gallery/customers-dining.jpg",
      alt: "Happy customers dining",
      category: "Ambiance"
    },
    {
      src: "/images/gallery/spices-display.jpg",
      alt: "Traditional spices display",
      category: "Kitchen"
    },
    {
      src: "/gulab-jamun.jpg",
      alt: "Dessert plating",
      category: "Food"
    },
    {
      src: "/images/gallery/entrance-view.jpg",
      alt: "Restaurant entrance",
      category: "Interior"
    },
    {
      src: "/images/gallery/family-celebration.jpg",
      alt: "Family celebrating at Blue Heaven",
      category: "Ambiance"
    },
    {
      src: "/images/gallery/chef-cooking.jpg",
      alt: "Chef cooking in action",
      category: "Kitchen"
    },
    
    {
      src: "/gujarati-thali.jpg",
      alt: "Variety of dishes spread",
      category: "Food"
    },
    {
      src: "/images/gallery/evening-ambiance.jpg",
      alt: "Evening restaurant ambiance",
      category: "Ambiance"
    },
    {
      src: "/fresh-naan.jpg",
      alt: "Fresh naan from tandoor",
      category: "Food"
    }
  ];

  const categories = ['All', 'Food', 'Interior', 'Kitchen', 'Ambiance'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (selectedImage !== null) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    }
  };

  React.useEffect(() => {
    document.addEventListener('keydown', handleKeyDown as any);
    return () => document.removeEventListener('keydown', handleKeyDown as any);
  }, [selectedImage]);

  return (
    <div className="min-h-screen pt-16 bg-[#FAFAFA]">
      {/* Header */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-6 font-montserrat fade-in">
            Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
            Take a visual journey through Blue Heaven - from our delicious dishes to our warm ambiance 
            and the people who make it all possible
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                  activeCategory === category
                    ? 'bg-[#FF7F50] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="masonry">
            {filteredImages.map((image, index) => (
              <div 
                key={index}
                className="masonry-item cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="bg-white rounded-lg shadow-lg overflow-hidden hover-zoom transform hover:shadow-xl transition-all duration-300">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                  <div className="p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{image.alt}</span>
                      <span className="inline-block bg-[#FF7F50] text-white px-2 py-1 rounded text-xs font-semibold">
                        {image.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
          <div className="relative max-w-7xl max-h-full p-4">
            {/* Close Button */}
            <button 
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation Buttons */}
            {filteredImages.length > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              </>
            )}

            {/* Image */}
            <img 
              src={filteredImages[selectedImage].src}
              alt={filteredImages[selectedImage].alt}
              className="max-w-full max-h-full object-contain"
            />

            {/* Image Info */}
            <div className="absolute bottom-4 left-4 right-4 text-white text-center">
              <p className="text-lg font-semibold mb-1">
                {filteredImages[selectedImage].alt}
              </p>
              <p className="text-sm opacity-75">
                {selectedImage + 1} of {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-16 bg-[#1A1A1A] text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-montserrat">
            Experience Blue Heaven Yourself
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Pictures can only tell part of the story. Visit us to experience the full Blue Heaven experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                const message = encodeURIComponent("Hi! I'd like to make a reservation at Blue Heaven restaurant.");
                window.open(`https://wa.me/919748452939?text=${message}`, '_blank');
              }}
              className="btn-gradient-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Make a Reservation
            </button>
            <button
              onClick={() => {
                const message = encodeURIComponent("Hi! I'd like to place an order for takeaway from Blue Heaven restaurant.");
                window.open(`https://wa.me/919748452939?text=${message}`, '_blank');
              }}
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
