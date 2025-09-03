
import { useState } from "react";
import { Link, useLocation } from "wouter";

interface HeaderProps {
  isAdminMode?: boolean;
}

export default function Header({ isAdminMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <header className="bg-white shadow-lg border-b-2 border-green-50 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg pulse-green">
                <i className="fas fa-shopping-bag text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">MannShop</span>
            </div>
          </Link>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className={`${isActive('/') ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors font-medium`}>Home</Link>
            <Link href="/products" className={`${isActive('/products') ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors font-medium`} data-testid="link-all-products">Semua Produk</Link>
            <Link href="/whatsapp-bots" className={`${isActive('/whatsapp-bots') ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors font-medium`} data-testid="link-whatsapp">Bot WhatsApp</Link>
            <Link href="/telegram-bots" className={`${isActive('/telegram-bots') ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors font-medium`} data-testid="link-telegram">Bot Telegram</Link>
            <Link href="/premium-apks" className={`${isActive('/premium-apks') ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors font-medium`} data-testid="link-apk">APK Premium</Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-600 hover:text-green-600 transition-colors" 
              data-testid="button-mobile-menu"
            >
              <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-green-100 bg-white shadow-lg">
            <div className="px-4 py-2 space-y-2">
              <Link href="/" className={`block py-3 ${isActive('/') ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors border-b border-green-100`} onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link href="/products" className={`block py-3 ${isActive('/products') ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors`} onClick={() => setMobileMenuOpen(false)} data-testid="mobile-link-all-products">Semua Produk</Link>
              <Link href="/whatsapp-bots" className={`block py-3 ${isActive('/whatsapp-bots') ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors`} onClick={() => setMobileMenuOpen(false)} data-testid="mobile-link-whatsapp">Bot WhatsApp</Link>
              <Link href="/telegram-bots" className={`block py-3 ${isActive('/telegram-bots') ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors`} onClick={() => setMobileMenuOpen(false)} data-testid="mobile-link-telegram">Bot Telegram</Link>
              <Link href="/premium-apks" className={`block py-3 ${isActive('/premium-apks') ? 'text-green-600 font-semibold' : 'text-gray-600 hover:text-green-600'} transition-colors`} onClick={() => setMobileMenuOpen(false)} data-testid="mobile-link-apk">APK Premium</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
