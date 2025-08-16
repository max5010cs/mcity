import React from 'react';
import { 
  Smartphone, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Instagram, 
  MessageCircle,
  CreditCard,
  Truck,
  Shield,
  Clock
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                <Smartphone className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Mobile City</h3>
                <p className="text-blue-300 text-sm">Kelajak texnologiyalari</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              O'zbekistondagi eng yirik mobil texnologiyalar do'koni. 
              Biz sizga eng yangi va sifatli mahsulotlarni taklif qilamiz.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 hover:scale-110">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Tezkor Havolalar</h4>
            <ul className="space-y-3">
              {[
                'Telefonlar',
                'Aksessuarlar', 
                'Quloqchinlar',
                'Zaryadlovchilar',
                'Qoplamalar',
                'Yangi Mahsulotlar'
              ].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Mijozlar Xizmati</h4>
            <ul className="space-y-3">
              {[
                'Yordam Markazi',
                'Yetkazib Berish',
                'Qaytarish',
                'Kafolat',
                'To\'lov Usullari',
                'FAQ'
              ].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold">Aloqa</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium">+998 90 123 45 67</p>
                  <p className="text-sm text-gray-400">24/7 qo'llab-quvvatlash</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium">info@mobilecity.uz</p>
                  <p className="text-sm text-gray-400">Bizga yozing</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium">Toshkent, Amir Temur ko'chasi</p>
                  <p className="text-sm text-gray-400">Asosiy do'kon</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3 group">
              <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Truck className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="font-semibold text-sm">Bepul Yetkazib Berish</p>
                <p className="text-xs text-gray-400">500,000 so'mdan yuqori</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 group">
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-sm">2 Yil Kafolat</p>
                <p className="text-xs text-gray-400">Barcha mahsulotlarga</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 group">
              <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <CreditCard className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="font-semibold text-sm">Xavfsiz To'lov</p>
                <p className="text-xs text-gray-400">SSL shifrlash</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 group">
              <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <p className="font-semibold text-sm">24/7 Qo'llab-quvvatlash</p>
                <p className="text-xs text-gray-400">Har doim yordamda</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Mobile City. Barcha huquqlar himoyalangan.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors duration-300">Maxfiylik Siyosati</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Foydalanish Shartlari</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}