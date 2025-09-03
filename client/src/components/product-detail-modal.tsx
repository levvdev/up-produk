import { Product, Rating } from "@shared/schema";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";

interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
  onBuyProduct: (productId: string) => void;
  onShowRatingModal: (productId: string) => void;
  onDeleteRating: (ratingId: string) => void;
  isAdminMode: boolean;
}

export function ProductDetailModal({ 
  product, 
  open, 
  onClose, 
  onBuyProduct, 
  onShowRatingModal,
  onDeleteRating,
  isAdminMode
}: ProductDetailModalProps) {
  const { data: ratings = [] } = useQuery<Rating[]>({
    queryKey: ['/api/ratings'],
    enabled: !!product,
  });

  if (!product) return null;

  const productRatings = ratings.filter(r => r.productId === product.id);
  const avgRating = productRatings.length > 0 
    ? productRatings.reduce((sum, r) => sum + r.rating, 0) / productRatings.length 
    : 0;

  const discountPercentage = product.discountPrice 
    ? Math.round(((product.originalPrice - product.discountPrice) / product.originalPrice) * 100)
    : 0;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-screen overflow-y-auto" data-testid="product-detail-modal">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div>
            <img 
              src={product.image || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"} 
              alt={product.name} 
              className="w-full rounded-lg shadow-lg"
              data-testid={`img-detail-${product.id}`}
            />
          </div>
          
          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-4" data-testid={`text-detail-name-${product.id}`}>
                {product.name}
              </h3>
              
              <div className="flex items-center space-x-2 mb-2">
                {product.isBestseller && (
                  <span className="bestseller-badge text-white px-2 py-1 rounded text-sm font-medium">
                    Terlaris
                  </span>
                )}
                {product.isFlashSale && (
                  <span className="flash-sale-badge text-white px-2 py-1 rounded text-sm font-medium">
                    Flash Sale
                  </span>
                )}
              </div>
              
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex text-yellow-400">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span
                      key={i}
                      className={i < Math.floor(avgRating) ? "text-yellow-400" : "text-gray-300"}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({productRatings.length} ulasan)
                </span>
              </div>
              
              <div className="mb-4">
                {product.discountPrice ? (
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-3xl font-bold text-primary" data-testid={`text-detail-price-discount-${product.id}`}>
                        Rp {product.discountPrice.toLocaleString('id-ID')}
                      </span>
                      <span className="bg-destructive text-destructive-foreground px-2 py-1 rounded text-sm">
                        {discountPercentage}%
                      </span>
                    </div>
                    <span className="text-lg text-muted-foreground line-through" data-testid={`text-detail-price-original-${product.id}`}>
                      Rp {product.originalPrice.toLocaleString('id-ID')}
                    </span>
                  </div>
                ) : (
                  <span className="text-3xl font-bold text-primary" data-testid={`text-detail-price-${product.id}`}>
                    Rp {product.originalPrice.toLocaleString('id-ID')}
                  </span>
                )}
              </div>
              
              <p className="text-muted-foreground mb-6" data-testid={`text-detail-description-${product.id}`}>
                {product.description}
              </p>
              
              <div className="flex space-x-4">
                <Button 
                  className="flex-1" 
                  onClick={() => onBuyProduct(product.id)}
                  data-testid={`button-buy-${product.id}`}
                >
                  <i className="fas fa-shopping-cart mr-2"></i>
                  Beli Sekarang
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => onShowRatingModal(product.id)}
                  data-testid={`button-rate-${product.id}`}
                >
                  <i className="fas fa-star mr-2"></i>
                  Beri Rating
                </Button>
              </div>
            </div>
            
            {/* Ratings List */}
            <div>
              <h4 className="font-semibold mb-4">Ulasan Produk</h4>
              <div className="space-y-4 max-h-64 overflow-y-auto">
                {productRatings.map(rating => (
                  <div key={rating.id} className="border border-border rounded-lg p-4" data-testid={`rating-${rating.id}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium" data-testid={`text-rating-name-${rating.id}`}>
                          {rating.name}
                        </span>
                        <div className="flex text-yellow-400">
                          {Array.from({ length: 5 }, (_, i) => (
                            <span
                              key={i}
                              className={i < rating.rating ? "text-yellow-400" : "text-gray-300"}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                      </div>
                      {isAdminMode && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive/80"
                          onClick={() => onDeleteRating(rating.id)}
                          data-testid={`button-delete-rating-${rating.id}`}
                        >
                          <i className="fas fa-trash"></i>
                        </Button>
                      )}
                    </div>
                    <p className="text-muted-foreground" data-testid={`text-rating-message-${rating.id}`}>
                      {rating.message}
                    </p>
                  </div>
                ))}
                {productRatings.length === 0 && (
                  <p className="text-muted-foreground text-center py-4">
                    Belum ada ulasan untuk produk ini
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
