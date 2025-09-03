import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Product, Rating } from "@shared/schema";
import { ProductCard } from "@/components/product-card";
import { ProductDetailModal } from "@/components/product-detail-modal";
import { RatingModal } from "@/components/rating-modal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";

interface ProductsProps {
  isAdminMode: boolean;
}

export default function Products({ isAdminMode }: ProductsProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [ratingProductId, setRatingProductId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  const queryClient = useQueryClient();

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const { data: ratings = [] } = useQuery<Rating[]>({
    queryKey: ['/api/ratings'],
  });

  const { data: whatsappSetting } = useQuery({
    queryKey: ['/api/settings/whatsappNumber'],
  });

  const deleteRatingMutation = useMutation({
    mutationFn: async (ratingId: string) => {
      return apiRequest("DELETE", `/api/ratings/${ratingId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ratings"] });
    }
  });

  const handleBuyProduct = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const whatsappNumber = (whatsappSetting as any)?.value || '6283861518933';
    let message = product.whatsappMessage || `Halo kak.\nsaya tertarik dengan produk nomor ${productId} dan berniat untuk membelinya.`;
    message = message.replace('{productId}', productId);
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleDeleteRating = (ratingId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus rating ini?')) {
      deleteRatingMutation.mutate(ratingId);
    }
  };

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (productsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Memuat produk...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-2 border-green-50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center space-x-3 cursor-pointer">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <i className="fas fa-shopping-bag text-white text-xl"></i>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">MannShop</span>
              </div>
            </Link>
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Home</Link>
              <Link href="/products" className="text-green-600 font-semibold">Semua Produk</Link>
              <Link href="/whatsapp-bots" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Bot WhatsApp</Link>
              <Link href="/telegram-bots" className="text-gray-600 hover:text-green-600 transition-colors font-medium">Bot Telegram</Link>
              <Link href="/premium-apks" className="text-gray-600 hover:text-green-600 transition-colors font-medium">APK Premium</Link>
            </nav>
            
          </div>
        </div>
      </header>

      {/* Search Bar - Below header */}
      <div className="bg-purple-50 border-b border-purple-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-md mx-auto">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Cari semua produk..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-6 pr-14 py-3 border-2 border-white rounded-xl focus:ring-4 focus:ring-purple-100 focus:border-purple-400 transition-all duration-200 shadow-sm bg-white"
                data-testid="input-search"
              />
              <button className="absolute right-4 top-1/2 transform -translate-y-1/2 text-purple-400 hover:text-purple-600 transition-colors">
                <i className="fas fa-search text-lg"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-bold text-gray-800 flex items-center space-x-3">
              <i className="fas fa-grid-3x3 text-green-600"></i>
              <span>Semua Produk Digital</span>
            </h1>
            <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
              {filteredProducts.length} produk tersedia
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <i className="fas fa-search text-6xl text-gray-300 mb-4"></i>
              <p className="text-gray-500 text-lg">
                {searchQuery ? "Tidak ada produk yang ditemukan" : "Belum ada produk"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6" data-testid="all-products-grid">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  ratings={ratings}
                  onClick={() => setSelectedProduct(product)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onBuyProduct={handleBuyProduct}
        onShowRatingModal={setRatingProductId}
        onDeleteRating={handleDeleteRating}
        isAdminMode={isAdminMode}
      />

      {/* Rating Modal */}
      <RatingModal
        productId={ratingProductId}
        open={!!ratingProductId}
        onClose={() => setRatingProductId(null)}
      />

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