import { Product, Rating } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  ratings: Rating[];
  onClick: () => void;
}

export function ProductCard({ product, ratings, onClick }: ProductCardProps) {
  const productRatings = ratings.filter(r => r.productId === product.id);
  const avgRating = productRatings.length > 0 
    ? productRatings.reduce((sum, r) => sum + r.rating, 0) / productRatings.length 
    : 0;

  const discountPercentage = product.discountPrice 
    ? Math.round(((product.originalPrice - product.discountPrice) / product.originalPrice) * 100)
    : 0;

  return (
    <div 
      className="product-card bg-white border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group"
      onClick={onClick}
      data-testid={`card-product-${product.id}`}
    >
      <div className="relative overflow-hidden">
        <img 
          src={product.image || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"} 
          alt={product.name} 
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          data-testid={`img-product-${product.id}`}
        />
        {product.isBestseller && (
          <div className="absolute top-2 left-2 bestseller-badge text-white px-2 py-1 rounded text-xs font-medium">
            <i className="fas fa-crown mr-1"></i>
            Terlaris
          </div>
        )}
        {product.isFlashSale && (
          <div className="absolute top-2 right-2 flash-sale-badge text-white px-2 py-1 rounded text-xs font-medium">
            <i className="fas fa-bolt mr-1"></i>
            Flash Sale
          </div>
        )}
        {product.discountPrice && (
          <div className="absolute bottom-2 left-2 bg-destructive text-destructive-foreground px-2 py-1 rounded text-xs font-bold">
            -{discountPercentage}%
          </div>
        )}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
      </div>
      
      <div className="p-4">
        <h3 className="font-medium text-sm mb-2 line-clamp-2" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>
        
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400 text-xs">
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className={i < Math.floor(avgRating) ? "text-yellow-400" : "text-gray-300"}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-1">
            ({productRatings.length})
          </span>
        </div>
        
        <div className="space-y-1">
          {product.discountPrice ? (
            <div className="space-y-1">
              <p className="text-lg font-bold text-red-600" data-testid={`text-price-discount-${product.id}`}>
                Rp {product.discountPrice.toLocaleString('id-ID')}
              </p>
              <div className="flex items-center space-x-2">
                <p className="text-sm text-muted-foreground line-through" data-testid={`text-price-original-${product.id}`}>
                  Rp {product.originalPrice.toLocaleString('id-ID')}
                </p>
                <span className="text-xs text-red-600 font-semibold bg-red-100 px-1 py-0.5 rounded">
                  Hemat {((product.originalPrice - product.discountPrice) / 1000).toFixed(0)}rb
                </span>
              </div>
            </div>
          ) : (
            <p className="text-lg font-bold text-primary" data-testid={`text-price-${product.id}`}>
              Rp {product.originalPrice.toLocaleString('id-ID')}
            </p>
          )}
        </div>

        {/* Quick Action Buttons */}
        <div className="flex space-x-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            className="flex-1 bg-primary text-primary-foreground py-1 px-2 rounded text-xs font-medium hover:bg-primary/90 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
          >
            <i className="fas fa-eye mr-1"></i>
            Lihat
          </button>
          <button 
            className="bg-green-600 text-white p-1 rounded text-xs hover:bg-green-700 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              // Add to wishlist logic here
            }}
          >
            <i className="fas fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
