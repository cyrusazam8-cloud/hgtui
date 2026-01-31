import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Star, MapPin, Clock, Music, Car, Utensils, 
  ChevronRight, Phone, MessageCircle, Quote,
  Flame, Fish, Soup, X
} from 'lucide-react';
import { cn } from '@/utils/cn';

const WHATSAPP_LINK = 'https://wa.me/971522763941?text=' + encodeURIComponent('Hello! I would like to make a reservation at Sargon Restaurant.');

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-gold-400/20 rounded-full animate-float" />
      <div className="absolute bottom-40 right-20 w-48 h-48 border border-gold-400/10 rounded-full animate-float" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
        <div className="animate-fade-in-up">
          <p className="text-gold-400 tracking-[0.4em] text-sm md:text-base uppercase mb-4">Welcome to</p>
          <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold mb-4">
            <span className="gradient-text">SARGON</span>
          </h1>
          <p className="text-gold-400 text-lg md:text-xl tracking-[0.2em] mb-6">مطعم سرجون</p>
          <p className="font-cormorant text-2xl md:text-3xl lg:text-4xl text-white/90 italic mb-4">
            Authentic Levantine Cuisine
          </p>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            With Breathtaking Burj Khalifa Views in Downtown Dubai
          </p>
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-black/50 backdrop-blur-sm border border-gold-400/30 rounded-full px-6 py-2 mb-10">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn("w-4 h-4", i < 4 ? "text-gold-400 fill-gold-400" : "text-gold-400/50 fill-gold-400/50")} />
              ))}
            </div>
            <span className="text-white/80 text-sm">4.4 • 1,665+ Reviews</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center space-x-3 bg-gradient-to-r from-gold-600 to-gold-500 text-black px-8 py-4 rounded-full font-semibold text-lg hover:from-gold-500 hover:to-gold-400 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Reserve a Table</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              to="/menu"
              className="group flex items-center space-x-3 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
            >
              <Utensils className="w-5 h-5" />
              <span>View Menu</span>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-gold-400 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}

// Highlights Section
function HighlightsSection() {
  const highlights = [
    { icon: MapPin, title: 'Burj Khalifa View', desc: 'Prime Downtown Location' },
    { icon: Utensils, title: 'Levantine Cuisine', desc: 'Lebanese, Syrian & Turkish' },
    { icon: Music, title: 'Live Arabic Music', desc: 'Every Evening' },
    { icon: Clock, title: 'Open 24/7', desc: 'Always Ready to Serve' },
    { icon: Car, title: 'Free Parking', desc: 'Convenient Access' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-black via-zinc-950 to-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {highlights.map((item, index) => (
            <div 
              key={index}
              className="group text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-400/50 transition-all duration-500 hover:bg-gold-400/5"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-500/20 to-gold-600/20 flex items-center justify-center group-hover:from-gold-500/30 group-hover:to-gold-600/30 transition-all duration-300">
                <item.icon className="w-7 h-7 text-gold-400" />
              </div>
              <h3 className="font-semibold text-white mb-1">{item.title}</h3>
              <p className="text-white/50 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Why Guests Love Us Section
function WhyGuestsLoveSection() {
  const features = [
    { title: 'Exceptional Atmosphere', desc: 'Stunning views of Burj Khalifa create an unforgettable dining ambiance.' },
    { title: 'Authentic Flavors', desc: 'Traditional Levantine recipes passed down through generations.' },
    { title: 'Outstanding Service', desc: 'Warm Middle Eastern hospitality that makes every guest feel special.' },
    { title: 'Live Entertainment', desc: 'Arabic live music adding magic to your dining experience.' },
  ];

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23d4a04a' fill-opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">What Sets Us Apart</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text mb-6">Why Guests Love Sargon</h2>
          <div className="flex items-center justify-center space-x-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={cn("w-6 h-6", i < 4 ? "text-gold-400 fill-gold-400" : "text-gold-400/50 fill-gold-400/50")} />
              ))}
            </div>
            <span className="text-white/80 text-lg">4.4/5 on Google • 1,665+ Reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-gold-400/40 transition-all duration-500"
            >
              <div className="w-1 h-10 bg-gradient-to-b from-gold-400 to-gold-600 rounded-full mb-6" />
              <h3 className="font-playfair text-xl font-semibold text-white mb-3 group-hover:text-gold-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-white/60 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Menu Preview Section
function MenuPreviewSection() {
  const categories = [
    { icon: Soup, name: 'Cold & Hot Mezze', desc: 'Hummus, Mutabal, Fattoush, Kibbeh', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80' },
    { icon: Flame, name: 'Charcoal Grilled Kebabs', desc: 'Shish Tawook, Mixed Grill, Tikka', image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80' },
    { icon: Fish, name: 'Fresh Seafood', desc: 'Grilled Fish, Prawns, Calamari', image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&q=80' },
    { icon: Utensils, name: 'Signature Mains', desc: 'Lamb Shanks, Ouzi, Mansaf', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80' },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Discover Our Flavors</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text mb-6">Our Menu</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A culinary journey through the finest Levantine traditions, crafted with passion and served with love.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((cat, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer"
            >
              <img 
                src={cat.image} 
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="w-12 h-12 rounded-full bg-gold-500/20 backdrop-blur-sm flex items-center justify-center mb-4 border border-gold-400/30">
                  <cat.icon className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-white mb-2">{cat.name}</h3>
                <p className="text-white/60 text-sm">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/menu"
            className="inline-flex items-center space-x-3 bg-transparent border-2 border-gold-400 text-gold-400 px-10 py-4 rounded-full font-semibold hover:bg-gold-400 hover:text-black transition-all duration-300 group"
          >
            <span>Explore Full Menu</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// Chef's Specials Section
function ChefsSpecialsSection() {
  const specials = [
    {
      name: 'Mixed Grill Royal',
      desc: 'A majestic platter featuring succulent lamb chops, tender chicken tikka, and premium beef kofta, served on a bed of aromatic rice with grilled vegetables.',
      price: '185',
      tag: 'Signature'
    },
    {
      name: 'Whole Grilled Hammour',
      desc: 'Fresh local Hammour fish, marinated in our secret blend of Middle Eastern spices, grilled to perfection and served with tahini sauce.',
      price: '165',
      tag: 'Chef\'s Choice'
    },
    {
      name: 'Lamb Ouzi',
      desc: 'Slow-roasted lamb shoulder served over spiced rice with almonds, pine nuts, and traditional Arabic spices. A true celebration dish.',
      price: '220',
      tag: 'Premium'
    }
  ];

  return (
    <section className="py-24 bg-black relative">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-zinc-950 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Culinary Excellence</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text">Chef's Specials</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {specials.map((dish, index) => (
            <div 
              key={index}
              className="group p-8 rounded-3xl gold-border bg-gradient-to-b from-white/5 to-transparent hover:from-gold-400/10 transition-all duration-500"
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-xs font-semibold text-gold-400 border border-gold-400/30 rounded-full">
                  {dish.tag}
                </span>
              </div>
              <h3 className="font-playfair text-2xl font-semibold text-white mb-4 group-hover:text-gold-400 transition-colors">
                {dish.name}
              </h3>
              <p className="text-white/60 leading-relaxed mb-6">{dish.desc}</p>
              <p className="font-playfair text-3xl text-gold-400">
                <span className="text-lg">AED</span> {dish.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Live Music Section
function LiveMusicSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1920&q=80')`
        }}
      />
      <div className="absolute inset-0 bg-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold-500/20 border border-gold-400/30 mb-8">
          <Music className="w-10 h-10 text-gold-400" />
        </div>
        <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Every Evening</p>
        <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Live Arabic Music
        </h2>
        <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Immerse yourself in the enchanting melodies of traditional Arabic music while enjoying your meal under the stars with Burj Khalifa as your backdrop.
        </p>
        <Link
          to="/events"
          className="inline-flex items-center space-x-3 bg-gradient-to-r from-gold-600 to-gold-500 text-black px-10 py-4 rounded-full font-semibold text-lg hover:from-gold-500 hover:to-gold-400 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30"
        >
          <span>View Events</span>
          <ChevronRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}

// Gallery Section
function GallerySection() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  
  const images = [
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80',
    'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=80',
    'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Visual Journey</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text">Gallery</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, index) => (
            <div 
              key={index}
              className="relative aspect-square overflow-hidden rounded-xl cursor-pointer group"
              onClick={() => setLightboxImage(img)}
            >
              <img 
                src={img} 
                alt={`Sargon Restaurant Gallery ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-2xl">+</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/gallery"
            className="inline-flex items-center space-x-2 text-gold-400 hover:text-gold-300 transition-colors"
          >
            <span>View Full Gallery</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 lightbox-overlay flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-gold-400 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img 
            src={lightboxImage.replace('w=600', 'w=1200')} 
            alt="Gallery"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </div>
      )}
    </section>
  );
}

// Reviews Section
function ReviewsSection() {
  const reviews = [
    { name: 'Ahmed K.', country: 'UAE', rating: 5, text: 'Best Levantine food in Dubai! The mixed grill is absolutely amazing and the view of Burj Khalifa makes it even more special.' },
    { name: 'Sarah M.', country: 'UK', rating: 5, text: 'Wonderful atmosphere with live music. The staff was incredibly friendly and the hummus was the best I\'ve ever had.' },
    { name: 'Michael R.', country: 'USA', rating: 4, text: 'Great location, authentic food, and amazing service. Perfect spot for a romantic dinner with stunning views.' },
    { name: 'Fatima A.', country: 'Saudi Arabia', rating: 5, text: 'مطعم ممتاز! الطعام لذيذ جداً والخدمة رائعة. أنصح به بشدة لكل محبي المطبخ الشامي.' },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Testimonials</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text mb-6">Guest Reviews</h2>
          <div className="flex items-center justify-center space-x-3">
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-6 h-6" />
            <span className="text-white/80">4.4/5 based on 1,665+ reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-400/30 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-gold-400/30 mb-4" />
              <p className="text-white/70 text-sm leading-relaxed mb-6">"{review.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{review.name}</p>
                  <p className="text-white/50 text-sm">{review.country}</p>
                </div>
                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-400 fill-gold-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Reservation CTA Section
function ReservationCTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-gold-900/20 via-black to-gold-900/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Ready to Dine?</p>
        <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Reserve Your Table
        </h2>
        <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
          Secure your spot for an unforgettable dining experience. Our team is ready to welcome you 24/7.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-3 bg-gradient-to-r from-green-600 to-green-500 text-white px-10 py-5 rounded-full font-semibold text-lg hover:from-green-500 hover:to-green-400 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/30 w-full sm:w-auto justify-center"
          >
            <MessageCircle className="w-6 h-6" />
            <span>WhatsApp Reservation</span>
          </a>
          <a
            href="tel:+971522763941"
            className="group flex items-center space-x-3 border-2 border-gold-400 text-gold-400 px-10 py-5 rounded-full font-semibold text-lg hover:bg-gold-400 hover:text-black transition-all duration-300 w-full sm:w-auto justify-center"
          >
            <Phone className="w-6 h-6" />
            <span>Call Now</span>
          </a>
        </div>

        <p className="text-white/50 text-sm mt-6">
          Or call: +971 4 514 8123 | +971 52 235 8702
        </p>
      </div>
    </section>
  );
}

// Location Section
function LocationSection() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Find Us</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text mb-6">Our Location</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Address</h3>
                  <p className="text-white/60">
                    Emaar Blvd, opposite Address Downtown Hotel<br />
                    Burj Khalifa – Yansoon, Downtown Dubai, UAE
                  </p>
                  <p className="text-gold-400 text-sm mt-1">Plus Code: 57VH+4P</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Opening Hours</h3>
                  <p className="text-green-400 font-medium">Open 24 Hours</p>
                  <p className="text-white/60">Monday - Sunday</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <Car className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">Parking</h3>
                  <p className="text-white/60">Free parking available for guests</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Sargon+Restaurant+Downtown+Dubai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 mt-8 text-gold-400 hover:text-gold-300 transition-colors"
            >
              <span>Get Directions</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178509030474!2d55.27222661500914!3d25.197201983895076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348db73ae9%3A0x8af3c8e4c4f2a4b0!2sDowntown%20Dubai%2C%20Dubai%2C%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1679900000000!5m2!1sen!2s"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sargon Restaurant Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// Main Home Component
export function Home() {
  return (
    <>
      <HeroSection />
      <HighlightsSection />
      <WhyGuestsLoveSection />
      <MenuPreviewSection />
      <ChefsSpecialsSection />
      <LiveMusicSection />
      <GallerySection />
      <ReviewsSection />
      <ReservationCTASection />
      <LocationSection />
    </>
  );
}
