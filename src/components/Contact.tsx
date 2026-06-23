import React from 'react';
import { Phone, MapPin, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export const Contact: React.FC = () => {
  const businessHours = [
    { days: 'Monday - Friday', hours: '12:00 PM - 11:00 PM' },
    { days: 'Saturday - Sunday', hours: '11:30 AM - 11:30 PM' },
    { status: 'Open 7 Days a week' }
  ];

  return (
    <section id="contact" className="relative bg-black py-20 overflow-hidden">
      {/* Background neon lights */}
      <div className="absolute left-1/4 bottom-0 h-64 w-64 rounded-full bg-neon-green/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center">
          <h2 className="font-display text-xs font-bold tracking-widest text-neon-green uppercase">
            VISIT OR CONNECT
          </h2>
          <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
            Get In Touch
          </p>
          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-neon-green" />
        </div>

        {/* Contact Grid */}
        <div className="mt-16 grid grid-cols-1 items-stretch gap-12 lg:grid-cols-2">
          
          {/* Contact Details Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-neutral-900 bg-zinc-950 p-8 md:p-10">
            <div>
              <h3 className="font-display text-2xl font-black text-white uppercase tracking-tight">
                Speedy Bite
              </h3>
              <p className="text-xs font-bold text-neon-green uppercase tracking-wider mt-1">
                B Block, Pitampura, Delhi
              </p>

              <div className="mt-8 space-y-6">
                
                {/* Address row */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-900 text-neon-green border border-neutral-800">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wide">Our Address</h4>
                    <p className="text-sm text-neutral-400 mt-1 leading-relaxed">
                      B Block, Pitampura, Delhi - 110034 <br />
                      (Opposite B Block Market, Near Pitampura Metro Station)
                    </p>
                  </div>
                </div>

                {/* Timings row */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-900 text-neon-green border border-neutral-800">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="w-full">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wide">Business Hours</h4>
                    <div className="mt-2 space-y-1 text-sm text-neutral-400">
                      {businessHours.map((item, index) => 
                        item.days ? (
                          <div key={index} className="flex justify-between border-b border-neutral-900/50 pb-1 max-w-xs">
                            <span className="font-medium">{item.days}</span>
                            <span className="font-mono text-xs">{item.hours}</span>
                          </div>
                        ) : (
                          <p key={index} className="text-xs font-bold text-neon-green uppercase tracking-wide pt-1">
                            {item.status}
                          </p>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* Direct Order Support row */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-900 text-neon-green border border-neutral-800">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wide">Phone Orders</h4>
                    <p className="text-sm text-neutral-400 mt-1">
                      Dial <a href="tel:7827273152" className="font-mono font-bold text-white hover:text-neon-green">7827273152</a> to place quick orders with Free Delivery.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Action Triggers */}
            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <a
                href="tel:7827273152"
                className="flex items-center justify-center gap-2 rounded-xl bg-neon-green px-6 py-4 font-display font-bold text-black neon-btn-glow transition-all hover:bg-neon-green-dark"
              >
                <Phone className="h-5 w-5" />
                <span>Click To Call</span>
              </a>

              <a
                href="https://wa.me/917827273152?text=Hi%20Speedy%20Bite%21%20I%20want%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900 px-6 py-4 font-display font-semibold text-white transition-all hover:border-green-500 hover:bg-neutral-900"
              >
                <MessageCircle className="h-5 w-5 text-green-500 fill-green-500" />
                <span>WhatsApp Us</span>
              </a>
            </div>

          </div>

          {/* Interactive Google Map iframe container */}
          <div className="relative overflow-hidden rounded-3xl border border-neutral-900 bg-neutral-950 h-[400px] lg:h-auto neon-border">
            <iframe
              src="https://maps.google.com/maps?q=B%20Block%20Pitampura%20Delhi&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 h-full w-full grayscale contrast-125 border-0"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Speedy Bite Map Location"
            />
            {/* Dark maps tint block for high-contrast coherence */}
            <div className="absolute inset-0 bg-neon-green/5 pointer-events-none" />
            
            {/* Directions overlay card */}
            <a
              href="https://maps.google.com/?q=B+Block+Pitampura+Delhi"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl bg-black/90 backdrop-blur-md border border-neutral-900 p-4 text-white hover:border-neon-green/40 transition-all group pointer-events-auto"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neon-green leading-none">Find Us On Google Maps</p>
                <p className="text-xs text-neutral-400 mt-1 leading-none">B Block, Pitampura, Delhi</p>
              </div>
              <ExternalLink className="h-4 w-4 text-neutral-400 group-hover:text-neon-green transition-colors" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
