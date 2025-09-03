import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";

interface HomeProps {
  isAdminMode: boolean;
  onAdminLogin?: () => void;
}

export default function Home({ isAdminMode, onAdminLogin }: HomeProps) {
  const [supportTapCount, setSupportTapCount] = useState(0);
  const { data: whatsappSetting } = useQuery({
    queryKey: ['/api/settings/whatsappNumber'],
  });

  const handleContactUs = () => {
    const whatsappNumber = (whatsappSetting as any)?.value || '6283861518933';
    const message = encodeURIComponent('Halo MannShop, saya tertarik dengan produk digital yang tersedia. Mohon informasi lebih lanjut.');
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleSupportTap = () => {
    setSupportTapCount(prev => {
      const newCount = prev + 1;
      if (newCount >= 5 && onAdminLogin) {
        onAdminLogin();
        setSupportTapCount(0);
      }
      return newCount;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <Header isAdminMode={isAdminMode} />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-green-50 via-white to-white">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <div className="floating-animation inline-block mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <i className="fas fa-shopping-bag text-white text-4xl"></i>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent mb-6">
              MannShop
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Penyedia Layanan Digital Terbaik untuk Bot WhatsApp, Bot Telegram, dan APK Premium
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/products">
                <button className="bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-700 transition-all duration-300 shadow-xl hover:shadow-2xl" data-testid="button-explore-products">
                  <i className="fas fa-rocket mr-3"></i>
                  Jelajahi Produk
                </button>
              </Link>
              <button 
                onClick={handleContactUs}
                className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-600 hover:text-white transition-all duration-300 shadow-xl hover:shadow-2xl" 
                data-testid="button-contact-us"
              >
                <i className="fab fa-whatsapp mr-3"></i>
                Hubungi Kami
              </button>
            </div>
          </div>
        </div>
        
        
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Mengapa Pilih MannShop?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kami menghadirkan solusi digital terdepan dengan kualitas premium dan layanan terpercaya
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-green-50 rounded-3xl hover:bg-green-100 transition-all duration-300 transform hover:scale-105 bounce-animation" style={{animationDelay: '0.5s'}}>
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 pulse-green">
                <i className="fas fa-check-circle text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">100% Original & Legal</h3>
              <p className="text-gray-600">Semua produk digital kami dijamin original dan berlisensi resmi</p>
            </div>
            
            <div className="text-center p-8 bg-blue-50 rounded-3xl hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 bounce-animation" style={{animationDelay: '1s'}}>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 pulse-green">
                <i className="fas fa-download text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Instant Download</h3>
              <p className="text-gray-600">Akses langsung produk digital setelah pembayaran berhasil</p>
            </div>
            
            <div className="text-center p-8 bg-purple-50 rounded-3xl hover:bg-purple-100 transition-all duration-300 transform hover:scale-105 bounce-animation" style={{animationDelay: '2s'}}>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 pulse-green">
                <i className="fas fa-headset text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4" onClick={handleSupportTap} style={{cursor: 'pointer'}}>Support 24/7</h3>
              <p className="text-gray-600">Tim support profesional siap membantu Anda kapan saja</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Kategori Produk Digital</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Pilih kategori produk digital sesuai kebutuhan bisnis Anda
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/whatsapp-bots">
              <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer group" data-testid="card-whatsapp-category">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center floating-animation">
                    <i className="fab fa-whatsapp text-white text-3xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 group-hover:text-green-600 transition-colors">Bot WhatsApp</h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Otomatisasi chat WhatsApp, auto reply, manajemen grup, broadcast message, dan fitur canggih lainnya untuk meningkatkan efisiensi bisnis Anda.
                </p>
                <div className="flex items-center text-green-600 font-semibold group-hover:text-green-700">
                  <span>Lihat Produk</span>
                  <i className="fas fa-arrow-right ml-2 transform group-hover:translate-x-2 transition-transform"></i>
                </div>
              </div>
            </Link>
            
            <Link href="/telegram-bots">
              <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer group" data-testid="card-telegram-category">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center floating-animation" style={{animationDelay: '1s'}}>
                    <i className="fab fa-telegram text-white text-3xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">Bot Telegram</h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Bot Telegram dengan fitur lengkap untuk manajemen komunitas, auto moderasi, sistem poin, quiz interaktif, dan berbagai automasi lainnya.
                </p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                  <span>Lihat Produk</span>
                  <i className="fas fa-arrow-right ml-2 transform group-hover:translate-x-2 transition-transform"></i>
                </div>
              </div>
            </Link>
            
            <Link href="/premium-apks">
              <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 cursor-pointer group" data-testid="card-apk-category">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center floating-animation" style={{animationDelay: '2s'}}>
                    <i className="fas fa-mobile-alt text-white text-3xl"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 group-hover:text-purple-600 transition-colors">APK Premium</h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Koleksi aplikasi Android premium dengan fitur unlock, mod version, dan akses penuh ke semua fitur pro tanpa batasan.
                </p>
                <div className="flex items-center text-purple-600 font-semibold group-hover:text-purple-700">
                  <span>Lihat Produk</span>
                  <i className="fas fa-arrow-right ml-2 transform group-hover:translate-x-2 transition-transform"></i>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-800 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-800 opacity-95"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="floating-animation inline-block mb-8">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
              <i className="fas fa-star text-green-600 text-3xl"></i>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Siap Meningkatkan Bisnis Digital Anda?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan customer yang telah mempercayai MannShop sebagai partner digital terbaik
          </p>
          <Link href="/products">
            <button className="bg-white text-green-600 px-12 py-4 rounded-2xl font-bold text-xl hover:bg-green-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105" data-testid="button-get-started">
              <i className="fas fa-rocket mr-3"></i>
              Mulai Sekarang
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <i className="fas fa-shopping-bag text-white text-lg"></i>
                </div>
                <span className="text-2xl font-bold">MannShop</span>
              </div>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Platform terpercaya untuk produk digital berkualitas tinggi dengan layanan support 24/7 dan garansi kepuasan customer.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors p-2 rounded-lg hover:bg-gray-800">
                  <i className="fab fa-whatsapp text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors p-2 rounded-lg hover:bg-gray-800">
                  <i className="fab fa-telegram text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors p-2 rounded-lg hover:bg-gray-800">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors p-2 rounded-lg hover:bg-gray-800">
                  <i className="fab fa-youtube text-xl"></i>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-6 text-lg">Navigasi Cepat</h3>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link href="/" className="hover:text-green-400 transition-colors">Home</Link></li>
                <li><Link href="/products" className="hover:text-green-400 transition-colors">Semua Produk</Link></li>
                <li><Link href="/whatsapp-bots" className="hover:text-green-400 transition-colors">Bot WhatsApp</Link></li>
                <li><Link href="/telegram-bots" className="hover:text-green-400 transition-colors">Bot Telegram</Link></li>
                <li><Link href="/premium-apks" className="hover:text-green-400 transition-colors">APK Premium</Link></li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-semibold mb-6 text-lg">Kategori Produk</h3>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link href="/whatsapp-bots" className="hover:text-green-400 transition-colors flex items-center space-x-2"><i className="fab fa-whatsapp text-green-400"></i><span>Bot WhatsApp</span></Link></li>
                <li><Link href="/telegram-bots" className="hover:text-green-400 transition-colors flex items-center space-x-2"><i className="fab fa-telegram text-blue-400"></i><span>Bot Telegram</span></Link></li>
                <li><Link href="/premium-apks" className="hover:text-green-400 transition-colors flex items-center space-x-2"><i className="fas fa-mobile-alt text-purple-400"></i><span>APK Premium</span></Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold mb-6 text-lg">Hubungi Kami</h3>
              <div className="space-y-4 text-sm text-gray-400">
                <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-800 transition-colors">
                  <i className="fab fa-whatsapp text-green-400 text-lg"></i>
                  <span>+62 838-6151-8933</span>
                </div>
                <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-800 transition-colors">
                  <i className="fas fa-envelope text-green-400 text-lg"></i>
                  <span>cs@mannshop.com</span>
                </div>
                <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-800 transition-colors">
                  <i className="fas fa-clock text-green-400 text-lg"></i>
                  <span>Support 24/7</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 MannShop - Penyedia Layanan Digital Terpercaya. Semua hak dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}