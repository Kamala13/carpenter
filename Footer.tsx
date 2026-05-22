import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-gray-300 pt-16 pb-8 border-t border-navy-light">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <h3 className="text-white text-xl font-bold">WoodConnect</h3>
          <p className="text-sm leading-relaxed">
            Connecting you with the finest craftsmen and high-quality furniture to create your dream home.
          </p>
          <div className="flex space-x-4 pt-2">
            <Facebook className="w-5 h-5 cursor-pointer hover:text-wood-light" />
            <Instagram className="w-5 h-5 cursor-pointer hover:text-wood-light" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-wood-light" />
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="/shop" className="hover:text-wood-light transition">Browse Furniture</a></li>
            <li><a href="/carpenters" className="hover:text-wood-light transition">Find Carpenters</a></li>
            <li><a href="/services" className="hover:text-wood-light transition">Woodworking Services</a></li>
            <li><a href="/about" className="hover:text-wood-light transition">Our Story</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Support</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-wood-light transition">Help Center</a></li>
            <li><a href="#" className="hover:text-wood-light transition">Shipping Info</a></li>
            <li><a href="#" className="hover:text-wood-light transition">Return Policy</a></li>
            <li><a href="#" className="hover:text-wood-light transition">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-wood-light shrink-0" />
              <span>123 Artisan Alley, Wood District, WD 45678</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-wood-light shrink-0" />
              <span>+1 (234) 567-8900</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-wood-light shrink-0" />
              <span>hello@woodconnect.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-navy-light text-center text-xs">
        <p>&copy; {new Date().getFullYear()} WoodConnect. All rights reserved.</p>
      </div>
    </footer>
  );
}
