import React, { useState } from 'react';
import { Calendar, Clock, X } from 'lucide-react';

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<any>(null);

  const blogPosts = [
    {
      id: 1,
      title: "The Secret Behind Our Famous Dal Makhani",
      snippet: "Discover the traditional cooking techniques and premium ingredients that make our Dal Makhani a customer favorite...",
      content: `
        <p>Our Dal Makhani is more than just a dish – it's a testament to the power of patience and tradition. This beloved recipe has been passed down through generations and refined to perfection at Blue Heaven.</p>
        
        <h3>The Secret Ingredients</h3>
        <p>What sets our Dal Makhani apart is our commitment to using only the finest black lentils (urad dal) and kidney beans (rajma), sourced directly from the foothills of the Himalayas. These premium legumes are known for their rich flavor and creamy texture.</p>
        
        <h3>The Slow Cooking Process</h3>
        <p>The magic happens in our traditional clay ovens where the dal is slow-cooked for over 6 hours. This extended cooking time allows the flavors to develop fully and creates that signature creamy consistency that our guests love.</p>
        
        <h3>The Perfect Balance</h3>
        <p>Our chef's secret lies in the perfect balance of spices – cardamom, cinnamon, bay leaves, and our special garam masala blend. Combined with fresh butter and cream added at just the right moment, it creates a harmony of flavors that's simply irresistible.</p>
        
        <p>Next time you visit Blue Heaven, take a moment to savor each spoonful of our Dal Makhani. You're not just tasting a dish – you're experiencing centuries of culinary tradition.</p>
      `,
      image: "/images/dal-makhani-blog.jpg",
      date: "March 15, 2024",
      readTime: "3 min read",
      category: "Recipes"
    },
    {
      id: 2,
      title: "Farm to Table: Our Fresh Ingredient Journey",
      snippet: "Learn about our commitment to sourcing the freshest vegetables and spices directly from local organic farms...",
      content: `
        <p>At Blue Heaven, our farm-to-table philosophy isn't just a trend – it's a commitment to serving you the freshest, most flavorful dishes possible. Every morning before dawn, our team begins the journey to bring you the best ingredients nature has to offer.</p>
        
        <h3>Local Partnerships</h3>
        <p>We've built strong relationships with over 15 local organic farms within a 50-kilometer radius of our restaurant. These partnerships ensure that our vegetables are harvested at peak freshness and reach our kitchen within hours.</p>
        
        <h3>Seasonal Menu Changes</h3>
        <p>Our menu evolves with the seasons to showcase the best produce available. Spring brings us tender peas and fresh fenugreek, while summer offers an abundance of tomatoes and okra. This seasonal approach not only ensures freshness but also supports sustainable farming practices.</p>
        
        <h3>Quality Standards</h3>
        <p>Every ingredient that enters our kitchen goes through rigorous quality checks. Our chefs personally inspect each delivery to ensure it meets our high standards for freshness, color, and texture.</p>
        
        <p>When you dine at Blue Heaven, you're not just enjoying a meal – you're supporting local agriculture and experiencing the true taste of fresh, seasonal ingredients.</p>
      `,
      image: "/images/fresh-vegetables.jpg",
      date: "March 12, 2024",
      readTime: "4 min read",
      category: "Sustainability"
    },
    {
      id: 3,
      title: "Celebrating Holi with Traditional Sweets",
      snippet: "Join us this Holi season as we prepare special traditional sweets and festive dishes to make your celebration memorable...",
      content: `
        <p>Holi, the festival of colors, is just around the corner, and Blue Heaven is excited to bring you a special menu featuring traditional sweets and festive delicacies that will make your celebration truly memorable.</p>
        
        <h3>Special Holi Menu</h3>
        <p>This year, we're introducing a limited-time Holi special menu featuring classic favorites like Gujiya, Malpua, and Thandai. Each sweet is prepared using authentic recipes that have been cherished in Indian households for generations.</p>
        
        <h3>The Art of Gujiya Making</h3>
        <p>Our signature Gujiya is handcrafted daily by our skilled chefs. The delicate pastry is filled with a rich mixture of khoya, dry fruits, and aromatic spices, then carefully deep-fried to golden perfection. Each bite delivers a burst of traditional flavors that transport you to childhood memories.</p>
        
        <h3>Thandai - The Festival Drink</h3>
        <p>No Holi celebration is complete without Thandai. Our special blend includes almonds, pistachios, cardamom, rose petals, and a secret mix of cooling spices that create the perfect festive beverage.</p>
        
        <p>Visit Blue Heaven this Holi season and let us add sweetness to your colorful celebration. Book your table in advance to enjoy our special festive menu with family and friends.</p>
      `,
      image: "/images/holi-sweets.jpg",
      date: "March 10, 2024",
      readTime: "2 min read",
      category: "Festivals"
    },
    {
      id: 4,
      title: "The Art of Perfect Paneer: Behind the Scenes",
      snippet: "Take a behind-the-scenes look at how we prepare our fresh paneer daily and the techniques that make it so special...",
      content: `
        <p>Paneer is the heart of many beloved Indian dishes, and at Blue Heaven, we take immense pride in making fresh paneer daily in our kitchen. This commitment to freshness is what sets our paneer dishes apart from the rest.</p>
        
        <h3>Daily Fresh Preparation</h3>
        <p>Every morning at 5 AM, our kitchen team begins the process of making fresh paneer using only the finest quality milk sourced from local dairy farms. The milk is slowly heated and curdled using fresh lemon juice, ensuring a clean, fresh taste.</p>
        
        <h3>The Perfect Texture</h3>
        <p>The secret to our paneer's perfect texture lies in the gentle pressing technique we use. The curds are wrapped in fine muslin cloth and pressed for exactly 2 hours – not too long to make it hard, not too short to keep it too soft.</p>
        
        <h3>Quality Control</h3>
        <p>Each batch of paneer is personally tested by our head chef for texture, freshness, and taste. Only batches that meet our stringent quality standards make it to your plate.</p>
        
        <p>This dedication to fresh, quality paneer is evident in every dish we serve, from our famous Paneer Butter Masala to the delicate Palak Paneer. When you taste the difference, you'll understand why fresh makes all the difference.</p>
      `,
      image: "/images/fresh-paneer.jpg",
      date: "March 8, 2024",
      readTime: "3 min read",
      category: "Behind the Scenes"
    },
    {
      id: 5,
      title: "Customer Spotlight: Celebrating 10 Years with the Sharma Family",
      snippet: "Meet the Sharma family, our loyal customers who have been dining with us for over a decade and their favorite memories...",
      content: `
        <p>Today, we're honored to share the story of the Sharma family, who have been our valued guests for over 10 years. Their loyalty and love for Blue Heaven have made them an extended part of our restaurant family.</p>
        
        <h3>A Decade of Memories</h3>
        <p>Mrs. Priya Sharma first visited Blue Heaven in 2014 for her wedding anniversary dinner. Since then, the family has celebrated countless birthdays, anniversaries, and special occasions with us. "Blue Heaven feels like our second home," says Mrs. Sharma.</p>
        
        <h3>Their Favorite Dishes</h3>
        <p>The Sharma family's go-to order includes our signature Dal Makhani, Paneer Butter Masala, and fresh Kulcha. Their children, now teenagers, still get excited about our special Mango Kulfi, which has been their favorite dessert since childhood.</p>
        
        <h3>Special Memories</h3>
        <p>"One of our most cherished memories was celebrating our daughter's 16th birthday here," shares Mr. Rajesh Sharma. "The staff went above and beyond to make it special, and we felt so cared for."</p>
        
        <p>Families like the Sharmas remind us why we do what we do. They're not just customers – they're part of the Blue Heaven family, and we're grateful for their continued trust and love.</p>
      `,
      image: "/images/sharma-family.jpg",
      date: "March 5, 2024",
      readTime: "2 min read",
      category: "Customer Stories"
    },
    {
      id: 6,
      title: "Spice Education: Understanding Indian Spice Blends",
      snippet: "Explore the fascinating world of Indian spices and learn about the unique blends we use to create our signature flavors...",
      content: `
        <p>Indian cuisine is renowned for its complex spice blends, and at Blue Heaven, we take great pride in our carefully crafted masala combinations. Each blend tells a story and adds depth to our dishes.</p>
        
        <h3>Garam Masala - The Heart of Indian Cooking</h3>
        <p>Our house-made garam masala is a blend of 12 different whole spices, roasted and ground fresh weekly. The combination includes cardamom, cinnamon, cloves, cumin, coriander, and our secret ingredients that give it a unique Blue Heaven signature.</p>
        
        <h3>Regional Variations</h3>
        <p>Different regions of India have their own spice preferences. Our menu celebrates this diversity with Punjabi-style robust flavors, South Indian curry leaves and mustard seeds, and Gujarati-style sweet and savory combinations.</p>
        
        <h3>The Roasting Technique</h3>
        <p>The key to great spice blends is proper roasting. Our spices are dry-roasted on low heat until they release their essential oils and develop deep, complex flavors. This traditional technique ensures maximum flavor in every dish.</p>
        
        <p>Next time you visit, ask your server about the spices in your dish. We love sharing our knowledge and helping you understand the art behind the flavors you enjoy.</p>
      `,
      image: "/images/indian-spices.jpg",
      date: "March 1, 2024",
      readTime: "4 min read",
      category: "Education"
    }
  ];

  const categories = ['All', 'Recipes', 'Sustainability', 'Festivals', 'Behind the Scenes', 'Customer Stories', 'Education'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const openModal = (post: any) => {
    setSelectedPost(post);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedPost(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="min-h-screen pt-16 bg-[#FAFAFA]">
      {/* Header */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-6 font-montserrat fade-in">
            Today's Feed
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in">
            Discover stories from our kitchen, learn about our ingredients, and get behind-the-scenes 
            glimpses of what makes Blue Heaven special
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

      {/* Blog Posts Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article 
                key={post.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover-zoom transform hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => openModal(post)}
              >
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block bg-[#FF7F50] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  
                  <h2 className="text-xl font-semibold text-[#1A1A1A] mb-3 font-montserrat line-clamp-2">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.snippet}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-gray-500 text-sm">
                      <Calendar className="w-4 h-4 mr-1" />
                      {post.date}
                    </div>
                    <button className="text-[#FF7F50] font-semibold hover:text-[#FF6B35] transition-colors">
                      Read More
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl max-h-[90vh] overflow-y-auto w-full">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-[#1A1A1A] font-montserrat">
                {selectedPost.title}
              </h2>
              <button 
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6">
              <div 
                className="h-64 bg-cover bg-center rounded-lg mb-6"
                style={{ backgroundImage: `url(${selectedPost.image})` }}
              />
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <span className="inline-block bg-[#FF7F50] text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {selectedPost.category}
                  </span>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {selectedPost.date}
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {selectedPost.readTime}
                  </div>
                </div>
              </div>
              
              <div 
                className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: selectedPost.content }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-16 bg-[#1A1A1A] text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-montserrat">
            Stay Updated with Blue Heaven
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Follow us for more stories, recipes, and behind-the-scenes content
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                const message = encodeURIComponent("Hi! I'd like to stay updated with Blue Heaven's latest news and offers.");
                window.open(`https://wa.me/919748452939?text=${message}`, '_blank');
              }}
              className="btn-gradient-orange text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Subscribe for Updates
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
