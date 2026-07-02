import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { templeInfo } from "@/data/temple";

export default function Footer() {

  return (
    <footer className="bg-brown-dark text-cream-light pt-16 pb-8 border-t-4 border-saffron">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="text-2xl heading-font text-saffron mb-6">वीर बिग्गाजी मंदिर</h3>
            <p className="text-cream/80 leading-relaxed mb-6">
              {templeInfo.shortDescription}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-saffron hover:text-white transition-colors font-bold text-sm">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-saffron hover:text-white transition-colors font-bold text-sm">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-saffron hover:text-white transition-colors font-bold text-sm">
                TW
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-saffron hover:text-white transition-colors font-bold text-sm">
                YT
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-golden mb-6">त्वरित लिंक</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-cream/80 hover:text-saffron transition-colors">मंदिर का इतिहास</Link></li>
              <li><Link href="/gallery" className="text-cream/80 hover:text-saffron transition-colors">फोटो गैलरी</Link></li>
              <li><Link href="/festivals" className="text-cream/80 hover:text-saffron transition-colors">आरती का समय</Link></li>
              <li><Link href="/donate" className="text-cream/80 hover:text-saffron transition-colors">ऑनलाइन दान</Link></li>
              <li><Link href="/about" className="text-cream/80 hover:text-saffron transition-colors">संपर्क करें</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-golden mb-6">संपर्क जानकारी</h3>
            <ul className="space-y-4 text-cream/80">
              <li className="flex items-start gap-3">
                <MapPin className="text-saffron shrink-0 mt-1" size={20} />
                <span>{templeInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-saffron shrink-0" size={20} />
                <span>{templeInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-saffron shrink-0" size={20} />
                <span>{templeInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-cream/20 text-center">
          <p className="text-cream/60">
            &copy; {new Date().getFullYear()} वीर बिग्गाजी मंदिर। सभी अधिकार सुरक्षित।
          </p>
          <p className="text-cream/40 text-sm mt-2 flex items-center justify-center gap-1">
            Made with <span className="text-red-500">❤️</span> for devotees
          </p>
        </div>
      </div>
    </footer>
  );
}
