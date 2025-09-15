import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  const handleCall = () => {
    window.open('tel:+919748452939', '_self');
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hi! I'd like to place an order at Blue Heaven restaurant.");
    window.open(`https://wa.me/919748452939?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-40">
      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="bg-[#25D366] hover:bg-[#20BD5A] text-white p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} />
      </button>

      {/* Call Button */}
      <button
        onClick={handleCall}
        className="bg-[#FF7F50] hover:bg-[#FF6B35] text-white p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200"
        aria-label="Call"
      >
        <Phone size={24} />
      </button>
    </div>
  );
}
