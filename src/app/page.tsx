"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Calendar, Clock } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";
import { templeInfo } from "@/data/temple";
import { galleryPhotos } from "@/data/gallery";
import { aartiTimings } from "@/data/aarti";
import { upcomingFestivals } from "@/data/festivals";
import { topDonors } from "@/data/donors";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/full-mandeer.jpeg"
            alt="Veer Biggaji Temple"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl heading-font text-saffron mb-6 drop-shadow-lg leading-tight md:leading-tight lg:leading-[1.2] py-2">
              {templeInfo.name}
            </h1>
            <p className="text-xl md:text-2xl text-cream-light mb-10 font-medium drop-shadow-md leading-relaxed">
              {templeInfo.shortDescription}
            </p>
            <Link href="/about">
              <Button size="lg" className="text-lg">
                मंदिर देखें
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-mandala bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              className="w-full md:w-1/2 relative h-[400px] rounded-2xl overflow-hidden shadow-2xl border-4 border-saffron"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/images/full-mandeer.jpeg"
                alt="Temple Intro"
                fill
                className="object-cover"
              />
            </motion.div>
            <div className="w-full md:w-1/2">
              <SectionTitle title="मंदिर का संक्षिप्त परिचय" centered={false} />
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-4 text-brown text-lg"
              >
                {templeInfo.history.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-cream-light">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle title="चित्रावली" subtitle="मंदिर के कुछ अद्भुत दृश्य" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {galleryPhotos.slice(0, 6).map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative h-64 rounded-xl overflow-hidden group cursor-pointer shadow-md"
              >
                <Image
                  src={photo.url}
                  alt={photo.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <h3 className="text-white font-semibold text-lg p-4 w-full">
                    {photo.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/gallery">
              <Button variant="outline" className="group">
                सभी चित्र देखें 
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Aarti & Festivals Preview */}
      <section className="py-20 bg-mandala bg-cream border-y border-saffron/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Aarti Timings */}
            <div>
              <SectionTitle title="आरती समय" centered={false} />
              <div className="space-y-4">
                {aartiTimings.slice(0, 4).map((aarti, index) => (
                  <Card key={aarti.id} className="flex justify-between items-center bg-white/80 border-saffron/20">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-saffron/10 flex items-center justify-center text-saffron">
                        <Clock className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-semibold text-brown-dark">{aarti.name}</h3>
                    </div>
                    <span className="text-lg font-medium text-maroon">{aarti.time}</span>
                  </Card>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/festivals">
                  <Button variant="ghost">सभी विवरण देखें <ArrowRight className="ml-2 w-4 h-4" /></Button>
                </Link>
              </div>
            </div>

            {/* Upcoming Festivals */}
            <div>
              <SectionTitle title="आगामी प्रमुख उत्सव" centered={false} />
              <div className="space-y-6">
                {upcomingFestivals.slice(0, 2).map((fest) => (
                  <Card key={fest.id} className="p-0 overflow-hidden group">
                    <div className="flex flex-col sm:flex-row">
                      <div className="w-full sm:w-1/3 h-48 sm:h-auto relative">
                        <Image src={fest.imageUrl} alt={fest.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div className="w-full sm:w-2/3 p-6 flex flex-col justify-center bg-white/90">
                        <div className="flex items-center gap-2 text-saffron mb-2">
                          <Calendar className="w-4 h-4" />
                          <span className="font-medium">{fest.date}</span>
                        </div>
                        <h3 className="text-2xl font-bold text-brown-dark mb-2 heading-font">{fest.name}</h3>
                        <p className="text-brown-light">{fest.description}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/festivals">
                  <Button variant="ghost">सभी उत्सव <ArrowRight className="ml-2 w-4 h-4" /></Button>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Top Donors */}
      <section className="py-20 bg-cream-light">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle title="शीर्ष दानदाता" subtitle="मंदिर के विकास में योगदान देने वाले पुण्यात्मा" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topDonors.slice(0, 3).map((donor, index) => (
              <Card key={donor.id} className="text-center relative pt-12 border-golden/30 border-2">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-golden to-yellow-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg border-2 border-white">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold text-brown-dark mb-2">{donor.name}</h3>
                <p className="text-maroon font-medium mb-4">{donor.village}</p>
                <div className="text-3xl font-bold text-saffron mb-4">{donor.amount}</div>
                <p className="text-sm text-brown-light">{donor.date}</p>
              </Card>
            ))}
          </div>
          
          <div className="mt-10 text-center">
            <Link href="/donate">
              <Button variant="outline" className="group">
                पूरी सूची देखें
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Donation & Map Call to Action */}
      <section className="py-20 bg-brown-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mandala opacity-10" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Donation Call */}
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20">
              <h2 className="text-3xl md:text-4xl heading-font text-golden mb-4">दान करें</h2>
              <p className="text-lg text-cream/90 mb-8 leading-relaxed">
                आपके द्वारा दिया गया दान मंदिर के विकास, गौ सेवा और सामाजिक कार्यों में उपयोग किया जाएगा। आपके सहयोग के लिए मंदिर समिति आपकी आभारी है।
              </p>
              <Link href="/donate">
                <Button size="lg" className="w-full md:w-auto bg-golden text-brown-dark hover:bg-yellow-500">
                  दान विवरण देखें
                </Button>
              </Link>
            </div>

            {/* Map Preview */}
            <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                <MapPin className="text-saffron" />
                मंदिर का स्थान
              </h3>
              <div className="w-full h-[250px] rounded-xl overflow-hidden relative group cursor-pointer">
                <iframe 
                  src={templeInfo.mapUrl} 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="mt-4 text-center">
                <a href={templeInfo.mapUrl} target="_blank" rel="noreferrer">
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    मार्ग देखें <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
