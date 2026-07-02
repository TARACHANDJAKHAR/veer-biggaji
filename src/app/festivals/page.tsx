"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Calendar, Info, MapPin } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { aartiTimings } from "@/data/aarti";
import { upcomingFestivals } from "@/data/festivals";
import { pujariDetails } from "@/data/pujari";
import { templeInfo } from "@/data/temple";

export default function Festivals() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Banner */}
      <section className="relative h-[40vh] min-h-[300px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/full-mandeer.jpeg"
            alt="Festivals Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl heading-font text-saffron mb-4"
          >
            उत्सव एवं आरती
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-cream-light max-w-2xl mx-auto"
          >
            मंदिर में होने वाली दैनिक आरती और वार्षिक उत्सवों का विवरण
          </motion.p>
        </div>
      </section>

      {/* Daily Aarti Timeline */}
      <section className="py-20 bg-mandala">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle title="दैनिक आरती समय" />
          
          <div className="max-w-3xl mx-auto">
            <div className="relative border-l-4 border-saffron/30 ml-6 md:ml-12 space-y-12 pb-8">
              {aartiTimings.map((aarti, index) => (
                <motion.div 
                  key={aarti.id}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring" }}
                  className="relative pl-8 md:pl-12"
                >
                  <div className="absolute -left-[26px] top-1 w-12 h-12 bg-white border-4 border-saffron rounded-full flex items-center justify-center text-saffron shadow-md">
                    <Clock size={20} />
                  </div>
                  <Card className="bg-white/95">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <span className="text-sm font-bold text-saffron uppercase tracking-wider block mb-1">
                          {aarti.period}
                        </span>
                        <h3 className="text-2xl heading-font text-maroon">{aarti.name}</h3>
                      </div>
                      <div className="text-xl font-semibold text-brown-dark bg-cream px-4 py-2 rounded-lg inline-block">
                        {aarti.time}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-8 text-center text-brown-light bg-white/50 p-4 rounded-xl border border-saffron/20 text-sm">
              <Info className="inline-block w-4 h-4 mr-2 text-saffron" />
              विशेष पर्वों और त्यौहारों पर आरती के समय में परिवर्तन हो सकता है।
            </div>
          </div>
        </div>
      </section>

      {/* Festivals List */}
      <section className="py-20 bg-cream-light border-t border-saffron/20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle title="प्रमुख उत्सव" subtitle="वर्ष भर मनाए जाने वाले प्रमुख त्यौहार" />
          
          <div className="space-y-12 max-w-5xl mx-auto">
            {upcomingFestivals.map((fest, index) => (
              <motion.div
                key={fest.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-0 overflow-hidden flex flex-col md:flex-row group hover:shadow-xl transition-shadow bg-white">
                  <div className="w-full md:w-2/5 h-64 md:h-auto relative overflow-hidden">
                    <Image 
                      src={fest.imageUrl} 
                      alt={fest.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-maroon flex items-center gap-2 shadow-sm">
                      <Calendar size={14} />
                      {fest.date}
                    </div>
                  </div>
                  <div className="w-full md:w-3/5 p-8 flex flex-col justify-center">
                    <h3 className="text-3xl heading-font text-brown-dark mb-4 group-hover:text-saffron transition-colors">
                      {fest.name}
                    </h3>
                    <p className="text-lg text-brown-light leading-relaxed mb-6">
                      {fest.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-brown font-medium bg-cream/50 w-fit px-4 py-2 rounded-lg">
                      <MapPin size={16} className="text-saffron" />
                      स्थान: मंदिर प्रांगण
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
