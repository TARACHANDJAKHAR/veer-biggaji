"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, CalendarHeart } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { templeInfo } from "@/data/temple";
import { pujariDetails } from "@/data/pujari";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      {/* Header Banner */}
      <section className="relative h-[40vh] min-h-[300px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/full-mandeer.jpeg"
            alt="Temple History Banner"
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
            मंदिर परिचय
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-cream-light"
          >
            वीर बिग्गाजी महाराज का गौरवशाली इतिहास
          </motion.p>
        </div>
      </section>

      {/* History and Importance */}
      <section className="py-20 bg-mandala">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <SectionTitle title="इतिहास एवं महत्व" />
            <div className="space-y-6 text-lg text-brown-dark bg-white/80 p-8 md:p-12 rounded-3xl shadow-lg border border-saffron/20 backdrop-blur-sm">
              {templeInfo.history.map((para, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="leading-relaxed"
                >
                  {para}
                </motion.p>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-8 pt-8 border-t border-saffron/30"
              >
                <h3 className="text-2xl heading-font text-maroon mb-4">मंदिर की परंपराएं</h3>
                <p className="leading-relaxed">
                  मंदिर में सदियों से चली आ रही परंपराओं का निर्वहन पूर्ण श्रद्धा के साथ किया जाता है। यहाँ सभी धर्म और जाति के लोग दर्शन के लिए आते हैं। मंदिर परिसर में गौशाला का भी संचालन किया जाता है, जो वीर बिग्गाजी महाराज के गौ-प्रेम का प्रतीक है।
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Management and Pujari */}
      <section className="py-20 bg-cream-light border-y border-saffron/20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle title="व्यवस्थापन एवं पुजारी" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <Card className="text-center p-8 bg-white/90">
              <h3 className="text-2xl font-bold text-brown-dark mb-4">वर्तमान मंदिर समिति</h3>
              <p className="text-brown-light mb-6">
                मंदिर का प्रबंधन और विकास कार्य एक समर्पित समिति द्वारा किया जाता है।
              </p>
              <ul className="text-left space-y-3 bg-cream/50 p-6 rounded-xl">
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-saffron" /> अध्यक्ष: श्री रामकुमार जी</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-saffron" /> सचिव: श्री मोहनलाल जी</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-saffron" /> कोषाध्यक्ष: श्री शंकरलाल जी</li>
              </ul>
            </Card>

            <Card className="p-8 bg-white/90">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-saffron shadow-lg shrink-0">
                  <Image src={pujariDetails.image} alt={pujariDetails.name} fill className="object-cover" />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-2xl font-bold text-maroon mb-2">{pujariDetails.name}</h3>
                  <div className="inline-flex items-center gap-1 bg-saffron/10 text-saffron px-3 py-1 rounded-full text-sm font-medium mb-3">
                    <CalendarHeart size={16} /> अनुभव: {pujariDetails.experience}
                  </div>
                  <p className="text-brown-dark">{pujariDetails.responsibilities}</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information & Timings */}
      <section className="py-20 bg-mandala">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle title="संपर्क एवं दर्शन समय" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Contact Details */}
            <Card className="lg:col-span-1 bg-white/95">
              <h3 className="text-xl font-bold text-brown-dark mb-6 border-b pb-2 border-saffron/30">संपर्क सूत्र</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-saffron/10 p-3 rounded-full text-saffron shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brown-dark">पता</h4>
                    <p className="text-brown-light mt-1">{templeInfo.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-saffron/10 p-3 rounded-full text-saffron shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brown-dark">फोन</h4>
                    <p className="text-brown-light mt-1">{templeInfo.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-saffron/10 p-3 rounded-full text-saffron shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-brown-dark">ईमेल</h4>
                    <p className="text-brown-light mt-1">{templeInfo.email}</p>
                  </div>
                </li>
              </ul>
            </Card>

            {/* Timings */}
            <Card className="lg:col-span-1 bg-maroon text-white text-center flex flex-col justify-center p-8">
              <div className="bg-white/10 w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6">
                <Clock size={40} className="text-golden" />
              </div>
              <h3 className="text-2xl heading-font text-golden mb-6">दर्शन का समय</h3>
              <div className="space-y-4 text-xl">
                <div>
                  <p className="text-white/70 text-sm uppercase tracking-wider mb-1">खुलने का समय</p>
                  <p className="font-bold">{templeInfo.timings.open}</p>
                </div>
                <div className="w-12 h-px bg-white/20 mx-auto" />
                <div>
                  <p className="text-white/70 text-sm uppercase tracking-wider mb-1">बंद होने का समय</p>
                  <p className="font-bold">{templeInfo.timings.close}</p>
                </div>
              </div>
              <p className="mt-8 text-sm text-white/60">
                (विशेष उत्सवों के दौरान समय में परिवर्तन संभव है)
              </p>
            </Card>

            {/* Map */}
            <Card className="lg:col-span-1 p-2 bg-white overflow-hidden flex flex-col">
              <h3 className="text-xl font-bold text-brown-dark p-4 border-b pb-2 mb-4 border-saffron/30 mx-2">नक्शा</h3>
              <div className="flex-grow w-full rounded-xl overflow-hidden min-h-[300px]">
                <iframe 
                  src={templeInfo.mapUrl} 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
