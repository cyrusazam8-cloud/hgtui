import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { cn } from '@/utils/cn';

const WHATSAPP_LINK = 'https://wa.me/971522763941?text=' + encodeURIComponent('Hello! I would like to make a reservation at Sargon Restaurant.');

interface GalleryImage {
  url: string;
  alt: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  // Food
  { url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80', alt: 'Fresh Mezze Platter', category: 'Food' },
  { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', alt: 'Grilled Kebabs', category: 'Food' },
  { url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80', alt: 'Premium Steak', category: 'Food' },
  { url: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&q=80', alt: 'Mixed Grill Platter', category: 'Food' },
  { url: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=800&q=80', alt: 'Grilled Seafood', category: 'Food' },
  { url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80', alt: 'Fresh Salads', category: 'Food' },
  { url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80', alt: 'Appetizers', category: 'Food' },
  { url: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&q=80', alt: 'Desserts', category: 'Food' },
  
  // Ambiance
  { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', alt: 'Restaurant Interior', category: 'Ambiance' },
  { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', alt: 'Fine Dining Setup', category: 'Ambiance' },
  { url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80', alt: 'Bar Area', category: 'Ambiance' },
  { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80', alt: 'Outdoor Seating', category: 'Ambiance' },
  { url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80', alt: 'Evening Ambiance', category: 'Ambiance' },
  { url: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80', alt: 'Lounge Area', category: 'Ambiance' },
  
  // Views
  { url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80', alt: 'Dubai Skyline View', category: 'Views' },
  { url: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80', alt: 'Night View', category: 'Views' },
  { url: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=800&q=80', alt: 'Burj Khalifa Night', category: 'Views' },
  { url: 'https://images.unsplash.com/photo-1546412414-e1885259563a?w=800&q=80', alt: 'Downtown Dubai', category: 'Views' },
  
  // Events
  { url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80', alt: 'Live Music Night', category: 'Events' },
  { url: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80', alt: 'Private Dining', category: 'Events' },
  { url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80', alt: 'Celebration', category: 'Events' },
  { url: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800&q=80', alt: 'Special Occasion', category: 'Events' },
];

const categories = ['All', 'Food', 'Ambiance', 'Views', 'Events'];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold-900/10 via-black to-black" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Visual Journey</p>
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold gradient-text mb-6">Gallery</h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Explore the beauty of Sargon through our lens. From exquisite dishes to stunning views of Burj Khalifa.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === cat
                    ? "bg-gradient-to-r from-gold-600 to-gold-500 text-black"
                    : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className="relative aspect-square overflow-hidden rounded-xl cursor-pointer group"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-sm font-medium">{image.alt}</p>
                  <p className="text-gold-400 text-xs">{image.category}</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-white text-2xl">+</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-20 bg-gradient-to-t from-gold-900/10 to-transparent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-6">
            Follow Us on Instagram
          </h2>
          <p className="text-white/60 mb-8">
            Stay updated with our latest dishes, events, and behind-the-scenes moments.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/sargon.ae"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white px-10 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-all duration-300"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span>@sargon.ae</span>
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 border-2 border-gold-400 text-gold-400 px-10 py-4 rounded-full font-semibold text-lg hover:bg-gold-400 hover:text-black transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Reserve a Table</span>
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/98 lightbox-overlay flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-gold-400 transition-colors z-10"
            onClick={closeLightbox}
          >
            <X className="w-8 h-8" />
          </button>
          
          <button 
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all z-10"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all z-10"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[90vh] p-4" onClick={(e) => e.stopPropagation()}>
            <img 
              src={filteredImages[lightboxIndex].url.replace('w=800', 'w=1600')} 
              alt={filteredImages[lightboxIndex].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg mx-auto"
            />
            <div className="text-center mt-4">
              <p className="text-white font-medium">{filteredImages[lightboxIndex].alt}</p>
              <p className="text-gold-400 text-sm">{lightboxIndex + 1} / {filteredImages.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
