"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-cream px-4">
      <div className="text-center max-w-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-8xl md:text-9xl heading-font text-saffron mb-4 drop-shadow-md">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-brown-dark mb-4">
            पृष्ठ नहीं मिला
          </h2>
          <p className="text-brown-light mb-8 text-lg">
            क्षमा करें, आप जिस पृष्ठ की तलाश कर रहे हैं वह मौजूद नहीं है या हटा दिया गया है।
          </p>
          <Link href="/">
            <Button size="lg" className="w-full sm:w-auto">
              <Home className="mr-2 w-5 h-5" /> मुखपृष्ठ पर लौटें
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
