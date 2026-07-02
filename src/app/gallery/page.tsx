"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, PlayCircle } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { galleryPhotos } from "@/data/gallery";

// Dummy Video Data for demonstration
const galleryVideos = [
  { id: "v1", thumbnailUrl: "/images/full-mandeer.jpeg", title: "वार्षिक मेले की झलक", category: "Festival" },
  { id: "v2", thumbnailUrl: "/images/full-mandeer.jpeg", title: "विशेष महाआरती", category: "Aarti" },
];

const categories = ["All", "Temple", "Aarti", "Festival", "Events"];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<"photos" | "videos">("photos");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredPhotos = galleryPhotos.filter(
    (photo) => activeCategory === "All" || photo.category === activeCategory
  );

  const filteredVideos = galleryVideos.filter(
    (video) => activeCategory === "All" || video.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-cream py-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title="चित्रावली" subtitle="मंदिर के दिव्य दर्शन और उत्सवों की झलकियां" />

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab("photos")}
            className={`px-8 py-3 rounded-full font-semibold transition-all ${
              activeTab === "photos"
                ? "bg-saffron text-white shadow-lg"
                : "bg-white text-brown hover:bg-saffron/10 border border-saffron/20"
            }`}
          >
            फोटो
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`px-8 py-3 rounded-full font-semibold transition-all ${
              activeTab === "videos"
                ? "bg-saffron text-white shadow-lg"
                : "bg-white text-brown hover:bg-saffron/10 border border-saffron/20"
            }`}
          >
            वीडियो
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === category
                  ? "bg-maroon text-white"
                  : "bg-white text-brown border border-maroon/20 hover:bg-maroon/10"
              }`}
            >
              {category === "All" ? "सभी" : category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "photos" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPhotos.map((photo) => (
                  <motion.div
                    key={photo.id}
                    layoutId={`photo-${photo.id}`}
                    className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer shadow-md bg-white"
                    onClick={() => setSelectedImage(photo.url)}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4 w-full">
                        <span className="text-saffron text-xs font-bold uppercase tracking-wider mb-1 block">
                          {photo.category}
                        </span>
                        <h3 className="text-white font-semibold text-lg">
                          {photo.title}
                        </h3>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredVideos.map((video) => (
                  <div key={video.id} className="group cursor-pointer">
                    <div className="relative aspect-video rounded-xl overflow-hidden shadow-md mb-4 bg-black">
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        fill
                        className="object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <PlayCircle className="text-white w-16 h-16 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                      </div>
                    </div>
                    <div className="px-2">
                      <span className="text-saffron text-xs font-bold uppercase tracking-wider mb-1 block">
                        {video.category}
                      </span>
                      <h3 className="text-brown-dark font-semibold text-xl">
                        {video.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {(activeTab === "photos" && filteredPhotos.length === 0) || 
             (activeTab === "videos" && filteredVideos.length === 0) ? (
              <div className="text-center py-20 text-brown-light">
                <p>इस श्रेणी में कोई परिणाम नहीं मिला।</p>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-black/50 p-2 rounded-full"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(null);
                }}
              >
                <X className="w-8 h-8" />
              </button>
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative max-w-5xl w-full max-h-[90vh] aspect-[4/3] md:aspect-video rounded-xl overflow-hidden border border-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={selectedImage}
                  alt="Enlarged view"
                  fill
                  className="object-contain"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
