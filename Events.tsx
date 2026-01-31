import { Music, Star, Calendar, Clock, Users, Sparkles, MessageCircle, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const WHATSAPP_LINK = 'https://wa.me/971522763941?text=' + encodeURIComponent('Hello! I would like to inquire about events and live music at Sargon Restaurant.');

export function Events() {
  const eventTypes = [
    {
      title: 'Live Arabic Music',
      desc: 'Every evening, immerse yourself in the enchanting melodies of traditional Arabic music. Our talented musicians create the perfect atmosphere for an unforgettable dining experience.',
      time: 'Every Evening',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
    },
    {
      title: 'Weekend Special Nights',
      desc: 'Experience our extended entertainment on weekends with special performances, themed nights, and enhanced menu selections.',
      time: 'Friday & Saturday',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80',
    },
    {
      title: 'Private Celebrations',
      desc: 'From birthdays to anniversaries, let us make your special occasions truly memorable with customized experiences and dedicated service.',
      time: 'By Reservation',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
    },
  ];

  const features = [
    { icon: Music, title: 'Live Entertainment', desc: 'Traditional Arabic music every evening' },
    { icon: Star, title: 'Premium Experience', desc: 'World-class ambiance and service' },
    { icon: Calendar, title: 'Special Events', desc: 'Themed nights and celebrations' },
    { icon: Users, title: 'Group Bookings', desc: 'Perfect for parties of all sizes' },
  ];

  const upcomingEvents = [
    { name: 'Arabic Night', day: 'Every Evening', time: '8:00 PM - Late', desc: 'Live Oud and vocals' },
    { name: 'Weekend Special', day: 'Fri & Sat', time: '9:00 PM - Late', desc: 'Extended entertainment' },
    { name: 'Family Brunch', day: 'Friday', time: '12:00 PM - 4:00 PM', desc: 'Live cooking stations' },
    { name: 'Ladies Night', day: 'Wednesday', time: '7:00 PM - 11:00 PM', desc: 'Special offers' },
  ];

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1920&q=80')`
            }}
          />
          <div className="absolute inset-0 bg-black/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold-500/20 border border-gold-400/30 mb-8">
            <Music className="w-10 h-10 text-gold-400" />
          </div>
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Entertainment</p>
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold gradient-text mb-6">
            Events & Live Music
          </h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto">
            Experience the magic of live Arabic music and entertainment at Sargon. 
            Every evening transforms into a celebration of culture and cuisine.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gradient-to-b from-black to-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-400/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gold-500/20 flex items-center justify-center group-hover:bg-gold-500/30 transition-all">
                  <feature.icon className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-semibold text-white mb-1 text-sm md:text-base">{feature.title}</h3>
                <p className="text-white/50 text-xs md:text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">What We Offer</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text">Entertainment at Sargon</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {eventTypes.map((event, index) => (
              <div 
                key={index}
                className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-gold-400/30 transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 text-gold-400 text-sm mb-3">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <h3 className="font-playfair text-2xl font-semibold text-white mb-3 group-hover:text-gold-400 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed">{event.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Music Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23d4a04a' fill-opacity='0.4'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Every Evening</p>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-8">
                Live <span className="gradient-text">Arabic Music</span>
              </h2>
              <div className="space-y-6 text-white/70 leading-relaxed">
                <p>
                  As the sun sets over Downtown Dubai and the Burj Khalifa begins its nightly light show, 
                  our restaurant transforms into a haven of culture and entertainment. Our talented 
                  musicians take the stage, filling the air with the enchanting sounds of traditional 
                  Arabic music.
                </p>
                <p>
                  From the soulful strains of the Oud to the rhythmic beats of the tabla, our live 
                  performances create an atmosphere that transports you to the heart of the Middle East. 
                  Whether you're here for a romantic dinner, a celebration, or simply to enjoy great 
                  food, our music adds an extra layer of magic to your evening.
                </p>
              </div>

              <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/10">
                <h4 className="font-semibold text-white mb-4 flex items-center">
                  <Sparkles className="w-5 h-5 text-gold-400 mr-2" />
                  What to Expect
                </h4>
                <ul className="space-y-2">
                  <li className="flex items-center text-white/70">
                    <span className="w-2 h-2 bg-gold-400 rounded-full mr-3"></span>
                    Traditional Oud performances
                  </li>
                  <li className="flex items-center text-white/70">
                    <span className="w-2 h-2 bg-gold-400 rounded-full mr-3"></span>
                    Arabic vocals and classics
                  </li>
                  <li className="flex items-center text-white/70">
                    <span className="w-2 h-2 bg-gold-400 rounded-full mr-3"></span>
                    Interactive entertainment
                  </li>
                  <li className="flex items-center text-white/70">
                    <span className="w-2 h-2 bg-gold-400 rounded-full mr-3"></span>
                    Special weekend performances
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&q=80"
                  alt="Live Arabic Music Performance"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 p-6 bg-black rounded-2xl border border-gold-400/30">
                <div className="flex items-center space-x-3">
                  <Music className="w-8 h-8 text-gold-400" />
                  <div>
                    <p className="text-white font-semibold">Live Every Night</p>
                    <p className="text-gold-400 text-sm">8 PM - Late</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Plan Your Visit</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text">Weekly Schedule</h2>
          </div>

          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div 
                key={index}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-400/30 transition-all duration-300 group"
              >
                <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                  <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-gold-400 transition-colors">
                      {event.name}
                    </h3>
                    <p className="text-white/50 text-sm">{event.desc}</p>
                  </div>
                </div>
                <div className="sm:text-right">
                  <p className="text-gold-400 font-medium">{event.day}</p>
                  <p className="text-white/60 text-sm">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Events CTA */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4">
          <div className="gold-border rounded-3xl p-8 md:p-12 bg-gradient-to-br from-gold-900/20 to-transparent text-center">
            <Sparkles className="w-12 h-12 text-gold-400 mx-auto mb-6" />
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-4">
              Host Your Private Event
            </h2>
            <p className="text-white/60 mb-8 max-w-xl mx-auto">
              Looking to host a private celebration? Whether it's a birthday, corporate event, 
              or any special occasion, we can create a customized experience just for you.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-gold-600 to-gold-500 text-black px-10 py-4 rounded-full font-semibold text-lg hover:from-gold-500 hover:to-gold-400 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/30"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Inquire Now</span>
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-t from-gold-900/10 to-transparent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            Join Us Tonight
          </h2>
          <p className="text-white/60 text-lg mb-10">
            Reserve your table and be part of the magic. Live music, exceptional cuisine, 
            and the best views in Dubai await you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/971522763941?text=Hello!%20I%20would%20like%20to%20make%20a%20reservation%20at%20Sargon%20Restaurant."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-600 to-green-500 text-white px-10 py-4 rounded-full font-semibold text-lg hover:from-green-500 hover:to-green-400 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/30"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Reserve a Table</span>
            </a>
            <Link
              to="/menu"
              className="inline-flex items-center space-x-3 border-2 border-white/30 text-white px-10 py-4 rounded-full font-semibold text-lg hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
            >
              <span>View Menu</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
