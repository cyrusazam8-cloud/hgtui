import { Link } from 'react-router-dom';
import { Award, Users, Clock, Heart, Star, ChevronRight, MessageCircle } from 'lucide-react';

const WHATSAPP_LINK = 'https://wa.me/971522763941?text=' + encodeURIComponent('Hello! I would like to make a reservation at Sargon Restaurant.');

export function About() {
  const milestones = [
    { year: 'Heritage', title: 'Levantine Roots', desc: 'Our recipes are passed down through generations of Syrian and Lebanese culinary traditions.' },
    { year: 'Location', title: 'Downtown Dubai', desc: 'Strategically located on Emaar Boulevard with stunning views of the iconic Burj Khalifa.' },
    { year: 'Experience', title: '24/7 Service', desc: 'We never close. Whether it\'s a late-night craving or an early breakfast, we\'re here.' },
    { year: 'Excellence', title: '1,665+ Reviews', desc: 'Our guests have spoken, and we\'re honored by their trust and loyalty.' },
  ];

  const values = [
    { icon: Heart, title: 'Authentic Flavors', desc: 'We use traditional recipes and the finest ingredients to bring you genuine Levantine taste.' },
    { icon: Users, title: 'Warm Hospitality', desc: 'Experience the legendary Middle Eastern hospitality that makes every guest feel like family.' },
    { icon: Award, title: 'Quality Excellence', desc: 'Every dish is prepared with meticulous attention to detail and quality standards.' },
    { icon: Clock, title: 'Always Open', desc: 'Our doors are open 24/7 because great food and hospitality have no schedule.' },
  ];

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80')`
            }}
          />
          <div className="absolute inset-0 bg-black/80" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Our Story</p>
            <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold gradient-text mb-6">About Sargon</h1>
            <p className="text-white/70 text-xl leading-relaxed">
              Named after the great Akkadian king Sargon, our restaurant embodies the rich culinary heritage of the Levant, 
              bringing authentic flavors from Syria, Lebanon, and Turkey to the heart of Dubai.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">The Beginning</p>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-8">
                A Legacy of <span className="gradient-text">Flavor</span>
              </h2>
              <div className="space-y-6 text-white/70 leading-relaxed">
                <p>
                  Sargon Restaurant was born from a passion for preserving and sharing the authentic culinary traditions 
                  of the Levant. Our founders, with roots deep in the culinary heritage of Syria and Lebanon, envisioned 
                  a dining destination where guests could experience the true essence of Middle Eastern hospitality.
                </p>
                <p>
                  Located in the prestigious Downtown Dubai, with breathtaking views of the iconic Burj Khalifa, 
                  Sargon offers more than just a meal – it offers an experience. From the moment you step through 
                  our doors, you're transported to a world where ancient recipes meet modern luxury.
                </p>
                <p>
                  Every dish at Sargon tells a story. Our mezze platters speak of shared meals with family, 
                  our grilled meats recall festive celebrations, and our desserts carry the sweetness of 
                  generations of love and care poured into each recipe.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80"
                  alt="Sargon Restaurant Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-2xl overflow-hidden border-4 border-black shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80"
                  alt="Sargon Cuisine"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Our Journey</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text">What Defines Us</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((item, index) => (
              <div 
                key={index}
                className="relative p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 group hover:border-gold-400/30 transition-all duration-500"
              >
                <span className="text-gold-400 font-semibold text-sm tracking-wider mb-4 block">
                  {item.year}
                </span>
                <h3 className="font-playfair text-xl font-semibold text-white mb-3 group-hover:text-gold-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Our Philosophy</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text">What We Believe</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-400/30 transition-all duration-500 group"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold-500/20 to-gold-600/20 flex items-center justify-center group-hover:from-gold-500/30 group-hover:to-gold-600/30 transition-all">
                  <value.icon className="w-8 h-8 text-gold-400" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Chef Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23d4a04a' fill-opacity='0.4'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Culinary Mastery</p>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-8">
                Our <span className="gradient-text">Kitchen</span>
              </h2>
              <div className="space-y-6 text-white/70 leading-relaxed">
                <p>
                  At the heart of Sargon is our exceptional culinary team, led by chefs who have mastered 
                  the art of Levantine cuisine through years of dedication and passion. Each chef brings 
                  their own unique touch while respecting the time-honored traditions that define our food.
                </p>
                <p>
                  Our kitchen is a symphony of flavors, where the aroma of freshly baked bread mingles with 
                  the smoky essence of charcoal-grilled meats. We source the finest ingredients, from locally 
                  grown herbs to premium imported spices, ensuring every dish meets our exacting standards.
                </p>
                <p>
                  Whether it's our signature mixed grill, the delicate mezze platters, or our legendary 
                  lamb ouzi, each creation is a testament to our commitment to culinary excellence.
                </p>
              </div>
              
              <div className="flex items-center space-x-4 mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold-400 fill-gold-400" />
                  ))}
                </div>
                <div>
                  <p className="text-white font-semibold">Exceptional Quality</p>
                  <p className="text-white/60 text-sm">Recognized by 1,665+ happy guests</p>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80"
                  alt="Sargon Kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-t from-gold-900/10 to-transparent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            Experience Our Story
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto">
            Join us for an unforgettable dining experience where every dish tells a story 
            and every guest becomes part of our family.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-gold-600 to-gold-500 text-black px-10 py-4 rounded-full font-semibold text-lg hover:from-gold-500 hover:to-gold-400 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Reserve a Table</span>
              <ChevronRight className="w-5 h-5" />
            </a>
            <Link
              to="/menu"
              className="inline-flex items-center space-x-3 border-2 border-white/30 text-white px-10 py-4 rounded-full font-semibold text-lg hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
            >
              <span>View Our Menu</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
