import { MessageCircle, Phone, Clock, MapPin, Users, Calendar, Star, CheckCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '971522763941';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=` + encodeURIComponent('Hello! I would like to make a reservation at Sargon Restaurant.');

export function Reservations() {
  const benefits = [
    { icon: Clock, title: 'Open 24/7', desc: 'Book any time, we\'re always ready' },
    { icon: MapPin, title: 'Prime Location', desc: 'Stunning Burj Khalifa views' },
    { icon: Users, title: 'All Group Sizes', desc: 'From intimate to large parties' },
    { icon: Calendar, title: 'Special Events', desc: 'Private dining available' },
  ];

  const occasions = [
    'Birthday Celebrations',
    'Anniversary Dinners',
    'Business Meetings',
    'Family Gatherings',
    'Romantic Dinners',
    'Corporate Events',
    'Wedding Parties',
    'Graduation Celebrations',
  ];

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')`
            }}
          />
          <div className="absolute inset-0 bg-black/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Table Reservations</p>
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold gradient-text mb-6">
            Reserve Your Table
          </h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto mb-10">
            Secure your spot for an unforgettable dining experience with stunning Burj Khalifa views 
            and authentic Levantine cuisine.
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
              <span>Call to Reserve</span>
            </a>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-16 bg-gradient-to-b from-black to-zinc-950">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 rounded-2xl bg-gradient-to-br from-green-900/30 to-green-800/10 border border-green-500/30 hover:border-green-400/50 transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center group-hover:bg-green-500/30 transition-all">
                <MessageCircle className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">WhatsApp</h3>
              <p className="text-green-400 font-medium">+971 52 276 3941</p>
              <p className="text-white/50 text-sm mt-2">Instant Response</p>
            </a>

            <a
              href="tel:+971522763941"
              className="group p-8 rounded-2xl bg-gradient-to-br from-gold-900/30 to-gold-800/10 border border-gold-500/30 hover:border-gold-400/50 transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-500/20 flex items-center justify-center group-hover:bg-gold-500/30 transition-all">
                <Phone className="w-8 h-8 text-gold-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Call Us</h3>
              <p className="text-gold-400 font-medium">+971 52 276 3941</p>
              <p className="text-white/50 text-sm mt-2">Primary Line</p>
            </a>

            <a
              href="tel:+97145148123"
              className="group p-8 rounded-2xl bg-gradient-to-br from-blue-900/30 to-blue-800/10 border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-all">
                <Phone className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Landline</h3>
              <p className="text-blue-400 font-medium">+971 4 514 8123</p>
              <p className="text-white/50 text-sm mt-2">Restaurant Line</p>
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Why Book With Us</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text">The Sargon Experience</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-400/30 transition-all duration-300 group"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-500/20 to-gold-600/20 flex items-center justify-center group-hover:from-gold-500/30 group-hover:to-gold-600/30 transition-all">
                  <benefit.icon className="w-7 h-7 text-gold-400" />
                </div>
                <h3 className="font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-white/60 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Perfect For</p>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-8">
                Every <span className="gradient-text">Occasion</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-8">
                Whether you're celebrating a special milestone, hosting a business dinner, or simply 
                enjoying a night out with loved ones, Sargon provides the perfect setting for any occasion.
              </p>
              
              <div className="grid grid-cols-2 gap-3">
                {occasions.map((occasion, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-gold-400 flex-shrink-0" />
                    <span className="text-white/80 text-sm">{occasion}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80"
                  alt="Special Occasions at Sargon"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-black p-6 rounded-2xl border border-gold-400/30">
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gold-400 fill-gold-400" />
                    ))}
                  </div>
                </div>
                <p className="text-white font-semibold mt-2">1,665+ Happy Guests</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private Dining */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Exclusive Experience</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text mb-6">Private Dining</h2>
          <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto">
            For larger groups or exclusive events, we offer private dining options with customized menus 
            and dedicated service. Contact us to discuss your requirements.
          </p>
          
          <div className="gold-border rounded-2xl p-8 bg-white/5">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-3xl font-playfair text-gold-400 mb-2">10-50</p>
                <p className="text-white/60">Guests Capacity</p>
              </div>
              <div>
                <p className="text-3xl font-playfair text-gold-400 mb-2">Custom</p>
                <p className="text-white/60">Menu Options</p>
              </div>
              <div>
                <p className="text-3xl font-playfair text-gold-400 mb-2">Dedicated</p>
                <p className="text-white/60">Service Team</p>
              </div>
            </div>
          </div>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=` + encodeURIComponent('Hello! I would like to inquire about private dining options at Sargon Restaurant.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-gold-600 to-gold-500 text-black px-10 py-4 rounded-full font-semibold text-lg hover:from-gold-500 hover:to-gold-400 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30 mt-10"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Inquire About Private Dining</span>
          </a>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-gold-900/20 via-black to-gold-900/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-600/10 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience Sargon?
          </h2>
          <p className="text-white/70 text-lg mb-10">
            Don't wait – secure your table now and prepare for an unforgettable culinary journey.
          </p>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-600 to-green-500 text-white px-12 py-6 rounded-full font-semibold text-xl hover:from-green-500 hover:to-green-400 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/30 animate-pulse-glow"
          >
            <MessageCircle className="w-7 h-7" />
            <span>Reserve Now on WhatsApp</span>
          </a>

          <p className="text-white/50 text-sm mt-8">
            Or call: +971 52 276 3941 • +971 4 514 8123 • +971 52 235 8702
          </p>
        </div>
      </section>
    </div>
  );
}
