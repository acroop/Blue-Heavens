import React, { useState } from 'react';
import { Star } from 'lucide-react';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('dishes');

const menuCategories = {
  dishes: {
    title: "Main Dishes",
    items: [
      {
        name: "Paneer Butter Masala",
        price: "₹280",
        description: "Rich and creamy tomato-based curry with soft paneer cubes, served with aromatic basmati rice",
        image: "/butter-paneer.jpg",
        isSpecial: true
      },
      {
        name: "Dal Makhani",
        price: "₹220",
        description: "Slow-cooked black lentils in butter and cream, a house specialty",
        image: "/dal-makhani.jpg",
        isSpecial: true
      },
      {
        name: "Chole Bhature",
        price: "₹200",
        description: "Spicy chickpea curry served with fluffy deep-fried bread",
        image: "/chole-bhature.png",
        isSpecial: false
      },
      {
        name: "Rajma Chawal",
        price: "₹180",
        description: "Red kidney bean curry served with steamed basmati rice",
        image: "/rajma-chawal.jpg",
        isSpecial: false
      },
      {
        name: "Aloo Gobi",
        price: "₹160",
        description: "Dry curry of potatoes and cauliflower with traditional spices",
        image: "/aloo-gobi.jpg",
        isSpecial: false
      },
      {
        name: "Palak Paneer",
        price: "₹250",
        description: "Fresh cottage cheese cubes in creamy spinach gravy",
        image: "/palaak-paneer.jpg",
        isSpecial: false
      }
    ]
  },
  specialties: {
    title: "Chef's Specialties",
    items: [
      {
        name: "Blue Heaven Special Biryani",
        price: "₹320",
        description: "Aromatic basmati rice with mixed vegetables, dry fruits, and saffron",
        image: "/biriyani.jpg",
        isSpecial: true
      },
      {
        name: "Tandoori Platter",
        price: "₹380",
        description: "Assorted tandoori vegetables including paneer tikka, stuffed capsicum",
        image: "/chapatis.jpg",
        isSpecial: true
      },
      {
        name: "Stuffed Kulcha Combo",
        price: "₹240",
        description: "Choice of aloo, paneer, or mixed kulcha served with chole and raita",
        image: "/kulcha-combo.webp",
        isSpecial: true
      },
      {
        name: "South Indian Thali",
        price: "₹280",
        description: "Complete meal with sambar, rasam, rice, curries, and traditional sides",
        image: "/masala-dosa.jpg",
        isSpecial: false
      },
      {
        name: "Gujarati Thali",
        price: "₹300",
        description: "Traditional Gujarati meal with dal, sabzi, rice, roti, and sweets",
        image: "/gujarati-thali.jpg",
        isSpecial: false
      }
    ]
  },
  drinks: {
    title: "Beverages & Desserts",
    items: [
      {
        name: "Fresh Lime Water",
        price: "₹60",
        description: "Refreshing lime water with mint, salt or sweet",
        image: "/lemon-soda.jpeg",
        isSpecial: false
      },
      {
        name: "Mango Lassi",
        price: "₹100",
        description: "Thick yogurt drink blended with fresh mango pulp",
        image: "/mango-lassi.webp",
        isSpecial: true
      },
      {
        name: "Masala Chai",
        price: "₹40",
        description: "Traditional Indian tea brewed with aromatic spices",
        image: "/masala-chai.jpg",
        isSpecial: false
      },
      {
        name: "Fresh Fruit Juice",
        price: "₹80",
        description: "Seasonal fresh fruit juices - orange, sweet lime, pomegranate",
        image: "/fresh-fruit-juice.webp",
        isSpecial: false
      },
      {
        name: "Gulab Jamun",
        price: "₹120",
        description: "Soft milk dumplings in cardamom-flavored sugar syrup",
        image: "/gulab-jamun.jpg",
        isSpecial: true
      },
      {
        name: "Kulfi Faluda",
        price: "₹140",
        description: "Traditional Indian ice cream with vermicelli and rose syrup",
        image: "/kulfi-falooda.jpg",
        isSpecial: true
      }
    ]
  }
};


  const categories = [
    { id: 'dishes', name: 'Main Dishes', count: menuCategories.dishes.items.length },
    { id: 'specialties', name: 'Specialties', count: menuCategories.specialties.items.length },
    { id: 'drinks', name: 'Beverages', count: menuCategories.drinks.items.length }
  ];

  return (
    <div className="min-h-screen pt-16 bg-[#FAFAFA]">
      {/* Header */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-6 font-montserrat fade-in">
            Our Menu
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
            Discover a world of flavors with our carefully crafted vegetarian dishes, 
            made with love and the finest ingredients
          </p>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="sticky top-16 bg-white shadow-sm z-30 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-[#FF7F50] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
                <span className="ml-2 text-sm opacity-75">({category.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-[#1A1A1A] text-center mb-2 font-montserrat">
              {menuCategories[activeCategory as keyof typeof menuCategories].title}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuCategories[activeCategory as keyof typeof menuCategories].items.map((item, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover-zoom transform hover:shadow-xl transition-all duration-300"
              >
                <div className="relative">
                  <div 
                    className="h-48 bg-cover bg-center"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  {item.isSpecial && (
                    <div className="absolute top-4 right-4 bg-[#FFD54F] text-[#7B1E3D] px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Chef's Choice
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-semibold text-[#1A1A1A] font-montserrat">
                      {item.name}
                    </h3>
                    <span className="text-[#FF7F50] font-bold text-xl">
                      {item.price}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  
                  <button 
                    onClick={() => {
                      const message = encodeURIComponent(`Hi! I'd like to order ${item.name} from Blue Heaven restaurant.`);
                      window.open(`https://wa.me/919748452939?text=${message}`);
                    }}
                    className="w-full btn-gradient-orange text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#1A1A1A] text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-montserrat">
            Can't Decide? Let Us Help!
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us for recommendations or special dietary requirements
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                const message = encodeURIComponent("Hi! I'd like some menu recommendations for my order at Blue Heaven restaurant.");
                window.open(`https://wa.me/919748452939?text=${message}`, '_blank');
              }}
              className="btn-gradient-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Get Recommendations
            </button>
            <button
              onClick={() => window.open('tel:+919748452939', '_self')}
              className="btn-gradient-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Call Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
