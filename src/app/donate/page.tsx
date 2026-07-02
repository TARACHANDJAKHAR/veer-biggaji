"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Landmark, QrCode, ShieldCheck, ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { topDonors } from "@/data/donors";

export default function Donate() {
  const [showAllDonors, setShowAllDonors] = useState(false);
  const displayedDonors = showAllDonors ? topDonors : topDonors.slice(0, 5);

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Banner */}
      <section className="relative py-24 w-full flex items-center justify-center overflow-hidden bg-brown-dark">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/full-mandeer.jpeg"
            alt="Donate Banner"
            fill
            className="object-cover grayscale"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-mandala opacity-10" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="w-16 h-16 bg-saffron/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8 text-saffron" fill="currentColor" />
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl heading-font text-golden mb-6 drop-shadow-md"
          >
            श्रद्धा और समर्पण
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-cream-light leading-relaxed font-medium"
          >
            "दान से धन घटता नहीं, बल्कि पवित्र होता है।" <br />
            आपके द्वारा दिया गया सहयोग मंदिर के विकास और सामाजिक कार्यों में उपयोग किया जाएगा।
          </motion.p>
        </div>
      </section>

      {/* Donation Details */}
      <section className="py-20 -mt-10 relative z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* QR Code Section */}
            <Card className="p-8 md:p-12 text-center bg-white shadow-xl border-t-4 border-saffron">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-saffron/10 text-saffron mb-6">
                <QrCode size={32} />
              </div>
              <h2 className="text-2xl font-bold text-brown-dark mb-4">UPI द्वारा दान करें</h2>
              <p className="text-brown-light mb-8">
                किसी भी UPI ऐप (Google Pay, PhonePe, Paytm आदि) से स्कैन करें।
              </p>
              
              <div className="bg-cream p-4 rounded-2xl inline-block border-2 border-saffron/20 mb-6">
                <div className="w-48 h-48 bg-white border border-gray-200 flex items-center justify-center text-gray-400 relative">
                  {/* Placeholder for actual QR */}
                  <div className="absolute inset-0 bg-gray-100 flex items-center justify-center flex-col gap-2">
                    <QrCode size={48} className="text-gray-400" />
                    <span className="text-xs">QR Code Placeholder</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-saffron/10 p-3 rounded-lg text-brown-dark font-mono font-medium text-lg border border-saffron/20">
                UPI ID: veerbiggaji@sbi
              </div>
            </Card>

            {/* Bank Details Section */}
            <Card className="p-8 md:p-12 bg-white shadow-xl border-t-4 border-maroon">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-maroon/10 text-maroon mb-6">
                <Landmark size={32} />
              </div>
              <h2 className="text-2xl font-bold text-brown-dark mb-4">बैंक खाते में जमा करें</h2>
              <p className="text-brown-light mb-8">
                आप सीधे मंदिर ट्रस्ट के बैंक खाते में भी राशि जमा करवा सकते हैं।
              </p>
              
              <div className="space-y-4 text-left bg-cream/50 p-6 rounded-xl border border-maroon/10">
                <div>
                  <p className="text-sm text-brown-light font-medium mb-1">खाता धारक का नाम</p>
                  <p className="text-lg font-bold text-brown-dark">वीर बिग्गाजी मंदिर विकास समिति</p>
                </div>
                <div>
                  <p className="text-sm text-brown-light font-medium mb-1">खाता संख्या</p>
                  <p className="text-lg font-mono font-bold text-brown-dark tracking-wider">1234 5678 9012</p>
                </div>
                <div>
                  <p className="text-sm text-brown-light font-medium mb-1">बैंक का नाम</p>
                  <p className="text-lg font-bold text-brown-dark">भारतीय स्टेट बैंक (SBI)</p>
                </div>
                <div>
                  <p className="text-sm text-brown-light font-medium mb-1">IFSC कोड</p>
                  <p className="text-lg font-mono font-bold text-brown-dark tracking-wider">SBIN0012345</p>
                </div>
              </div>
            </Card>

          </div>

          <div className="mt-12 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
              <ShieldCheck size={18} /> सुरक्षित और पारदर्शी लेनदेन
            </div>
            <p className="mt-4 text-brown-light">
              दान करने के पश्चात कृपया रसीद प्राप्त करने के लिए मंदिर कार्यालय में संपर्क करें या व्हाट्सएप पर स्क्रीनशॉट भेजें।
            </p>
          </div>
        </div>
      </section>

      {/* Top Donors Table */}
      <section className="py-20 bg-cream-light border-t border-saffron/20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionTitle title="दानदाता सूची" subtitle="मंदिर के विकास में महत्वपूर्ण योगदान देने वाले" />
          
          <div className="max-w-5xl mx-auto">
            <Card className="overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-saffron text-white">
                      <th className="p-4 font-semibold text-lg">क्र.सं.</th>
                      <th className="p-4 font-semibold text-lg">नाम</th>
                      <th className="p-4 font-semibold text-lg">ग्राम/शहर</th>
                      <th className="p-4 font-semibold text-lg">राशि</th>
                      <th className="p-4 font-semibold text-lg">दिनांक</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedDonors.map((donor, index) => (
                      <tr 
                        key={donor.id} 
                        className={`border-b border-cream-dark transition-colors hover:bg-cream ${
                          index === 0 ? "bg-golden/10 font-medium" : ""
                        }`}
                      >
                        <td className="p-4">
                          {index === 0 ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-golden text-white text-xs font-bold">1</span>
                          ) : (
                            index + 1
                          )}
                        </td>
                        <td className="p-4 text-brown-dark">{donor.name}</td>
                        <td className="p-4 text-brown-light">{donor.village}</td>
                        <td className={`p-4 font-bold ${index === 0 ? "text-saffron text-lg" : "text-brown-dark"}`}>
                          {donor.amount}
                        </td>
                        <td className="p-4 text-sm text-brown-light">{donor.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {topDonors.length > 5 && (
                <div className="p-6 text-center bg-white border-t border-cream-dark">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowAllDonors(!showAllDonors)}
                  >
                    {showAllDonors ? "कम दिखाएं" : "पूरी सूची देखें"} 
                    <ArrowRight className={`ml-2 w-4 h-4 transition-transform ${showAllDonors ? '-rotate-90' : 'rotate-90'}`} />
                  </Button>
                </div>
              )}
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
