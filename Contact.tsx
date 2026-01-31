import { MapPin, Phone, Clock, MessageCircle, Instagram, Facebook, Navigation, Car } from 'lucide-react';

const WHATSAPP_LINK = 'https://wa.me/971522763941?text=' + encodeURIComponent('Hello! I would like to get in touch with Sargon Restaurant.');

export function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone Numbers',
      items: [
        { label: 'Primary / WhatsApp', value: '+971 52 276 3941', link: 'tel:+971522763941' },
        { label: 'Landline', value: '+971 4 514 8123', link: 'tel:+97145148123' },
        { label: 'Alternative', value: '+971 52 235 8702', link: 'tel:+971522358702' },
      ]
    },
    {
      icon: MapPin,
      title: 'Location',
      items: [
        { label: 'Address', value: 'Emaar Blvd, opposite Address Downtown Hotel', link: null },
        { label: 'Area', value: 'Burj Khalifa – Yansoon, Downtown Dubai, UAE', link: null },
        { label: 'Plus Code', value: '57VH+4P Dubai', link: 'https://maps.google.com/?q=57VH%2B4P+Dubai' },
      ]
    },
    {
      icon: Clock,
      title: 'Opening Hours',
      items: [
        { label: 'Status', value: 'Open 24 Hours', link: null },
        { label: 'Days', value: 'Monday - Sunday', link: null },
        { label: 'Live Music', value: 'Every Evening 8PM+', link: null },
      ]
    },
  ];

  const socialLinks = [
    { icon: Instagram, name: 'Instagram', handle: '@sargon.ae', url: 'https://www.instagram.com/sargon.ae', color: 'from-purple-600 via-pink-600 to-orange-500' },
    { icon: Facebook, name: 'Facebook', handle: 'Sargon Restaurant', url: 'https://www.facebook.com/sargon.restaurant.official', color: 'from-blue-600 to-blue-500' },
    { icon: MessageCircle, name: 'WhatsApp', handle: '+971 52 276 3941', url: WHATSAPP_LINK, color: 'from-green-600 to-green-500' },
  ];

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold-900/10 via-black to-black" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Get In Touch</p>
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold gradient-text mb-6">Contact Us</h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            We'd love to hear from you. Reach out for reservations, inquiries, or just to say hello.
          </p>
        </div>
      </section>

      {/* Quick Contact Buttons */}
      <section className="py-12 bg-gradient-to-b from-black to-zinc-950">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 bg-gradient-to-r from-green-600 to-green-500 text-white px-6 py-4 rounded-full font-semibold hover:from-green-500 hover:to-green-400 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp</span>
            </a>
            <a
              href="tel:+971522763941"
              className="flex items-center justify-center space-x-3 bg-gradient-to-r from-gold-600 to-gold-500 text-black px-6 py-4 rounded-full font-semibold hover:from-gold-500 hover:to-gold-400 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </a>
            <a
              href="https://maps.google.com/?q=Sargon+Restaurant+Downtown+Dubai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 border-2 border-white/30 text-white px-6 py-4 rounded-full font-semibold hover:border-gold-400 hover:text-gold-400 transition-all duration-300"
            >
              <Navigation className="w-5 h-5" />
              <span>Directions</span>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-gold-400/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-gold-500/20 flex items-center justify-center mb-6">
                  <info.icon className="w-7 h-7 text-gold-400" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-white mb-6">{info.title}</h3>
                <div className="space-y-4">
                  {info.items.map((item, idx) => (
                    <div key={idx}>
                      <p className="text-white/50 text-sm">{item.label}</p>
                      {item.link ? (
                        <a 
                          href={item.link} 
                          target={item.link.startsWith('http') ? '_blank' : undefined}
                          rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-white hover:text-gold-400 transition-colors font-medium"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white font-medium">{item.value}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Find Us</p>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text mb-6">
                Our Location
              </h2>
              <p className="text-white/60 leading-relaxed mb-8">
                Located in the heart of Downtown Dubai on Emaar Boulevard, Sargon offers the perfect 
                blend of accessibility and prestige. Just opposite the Address Downtown Hotel, our 
                restaurant provides stunning views of the iconic Burj Khalifa.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Full Address</h3>
                    <p className="text-white/60">
                      Emaar Blvd, opposite Address Downtown Hotel<br />
                      Burj Khalifa – Yansoon, Downtown Dubai, UAE
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                    <Car className="w-6 h-6 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Parking</h3>
                    <p className="text-white/60">
                      Free parking available for guests<br />
                      Valet service available on weekends
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                    <Navigation className="w-6 h-6 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Landmarks</h3>
                    <p className="text-white/60">
                      Opposite Address Downtown Hotel<br />
                      Near Dubai Mall & Burj Khalifa
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Sargon+Restaurant+Downtown+Dubai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-gold-600 to-gold-500 text-black px-8 py-4 rounded-full font-semibold mt-8 hover:from-gold-500 hover:to-gold-400 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30"
              >
                <Navigation className="w-5 h-5" />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178509030474!2d55.27222661500914!3d25.197201983895076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348db73ae9%3A0x8af3c8e4c4f2a4b0!2sDowntown%20Dubai%2C%20Dubai%2C%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1679900000000!5m2!1sen!2s"
                width="100%"
                height="450"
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

      {/* Social Media */}
      <section className="py-20 bg-gradient-to-b from-zinc-950 to-black">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold-400 tracking-widest uppercase text-sm mb-4">Follow Us</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold gradient-text">Stay Connected</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300 text-center"
              >
                <div className={`w-14 h-14 mx-auto mb-4 rounded-full bg-gradient-to-r ${social.color} flex items-center justify-center`}>
                  <social.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-1">{social.name}</h3>
                <p className="text-white/60 text-sm">{social.handle}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-t from-gold-900/10 to-transparent">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
            We're Here for You
          </h2>
          <p className="text-white/60 text-lg mb-10">
            Whether you have a question, want to make a reservation, or just want to share your 
            experience, we'd love to hear from you. Our team is available 24/7.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-600 to-green-500 text-white px-10 py-4 rounded-full font-semibold text-lg hover:from-green-500 hover:to-green-400 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/30"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Message on WhatsApp</span>
            </a>
            <a
              href="tel:+971522763941"
              className="inline-flex items-center space-x-3 border-2 border-gold-400 text-gold-400 px-10 py-4 rounded-full font-semibold text-lg hover:bg-gold-400 hover:text-black transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </a>
          </div>

          <p className="text-white/40 text-sm mt-8">
            Open 24 Hours • 7 Days a Week
          </p>
        </div>
      </section>
    </div>
  );
}
