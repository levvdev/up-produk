import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Product, Rating } from "@shared/schema";
import { AdminLayout } from "@/components/admin-layout";
import { ProductFormModal } from "@/components/product-form-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

interface AdminProps {
  onLogout: () => void;
}

export default function Admin({ onLogout }: AdminProps) {
  const [currentSection, setCurrentSection] = useState("dashboard");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showProductModal, setShowProductModal] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState("");
  
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const isMobile = useIsMobile();

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const { data: ratings = [] } = useQuery<Rating[]>({
    queryKey: ['/api/ratings'],
  });

  const { data: whatsappSetting } = useQuery({
    queryKey: ['/api/settings/whatsappNumber'],
  });

  // Update WhatsApp number when setting is loaded
  useEffect(() => {
    if ((whatsappSetting as any)?.value) {
      setWhatsappNumber((whatsappSetting as any).value);
    }
  }, [whatsappSetting]);

  const deleteProductMutation = useMutation({
    mutationFn: async (productId: string) => {
      return apiRequest("DELETE", `/api/products/${productId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/ratings"] });
      toast({
        title: "Produk berhasil dihapus!",
      });
    }
  });

  const deleteRatingMutation = useMutation({
    mutationFn: async (ratingId: string) => {
      return apiRequest("DELETE", `/api/ratings/${ratingId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ratings"] });
      toast({
        title: "Rating berhasil dihapus!",
      });
    }
  });

  const updateSettingMutation = useMutation({
    mutationFn: async (data: { key: string; value: string }) => {
      return apiRequest("PUT", `/api/settings/${data.key}`, { value: data.value });
    },
    onSuccess: () => {
      toast({
        title: "Pengaturan berhasil disimpan!",
      });
    }
  });

  const handleDeleteProduct = (productId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      deleteProductMutation.mutate(productId);
    }
  };

  const handleDeleteRating = (ratingId: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus rating ini?')) {
      deleteRatingMutation.mutate(ratingId);
    }
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setShowProductModal(true);
  };

  const handleSaveSettings = () => {
    updateSettingMutation.mutate({
      key: 'whatsappNumber',
      value: whatsappNumber
    });
  };

  const handleBackup = async () => {
    try {
      const response = await fetch('/api/backup');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mannshop_backup_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      toast({
        title: "Gagal membuat backup",
        description: "Silakan coba lagi.",
        variant: "destructive",
      });
    }
  };

  const renderDashboard = () => (
    <div>
      <h1 className={`${isMobile ? 'text-2xl' : 'text-3xl'} font-bold mb-6`}>Dashboard</h1>
      <div className={`grid grid-cols-1 ${isMobile ? 'gap-4' : 'md:grid-cols-3 gap-6'}`}>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-primary/10 rounded-lg">
                <i className="fas fa-box text-primary text-xl"></i>
              </div>
              <div className="ml-4">
                <p className="text-muted-foreground">Total Produk</p>
                <p className="text-2xl font-bold" data-testid="stat-total-products">
                  {products.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-500/10 rounded-lg">
                <i className="fas fa-star text-yellow-500 text-xl"></i>
              </div>
              <div className="ml-4">
                <p className="text-muted-foreground">Total Rating</p>
                <p className="text-2xl font-bold" data-testid="stat-total-ratings">
                  {ratings.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <i className="fas fa-crown text-green-500 text-xl"></i>
              </div>
              <div className="ml-4">
                <p className="text-muted-foreground">Produk Terlaris</p>
                <p className="text-2xl font-bold" data-testid="stat-bestseller-count">
                  {products.filter(p => p.isBestseller).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div>
      <div className={`flex ${isMobile ? 'flex-col space-y-4' : 'justify-between items-center'} mb-6`}>
        <h1 className={`${isMobile ? 'text-2xl' : 'text-3xl'} font-bold`}>Kelola Produk</h1>
        <Button onClick={handleAddProduct} data-testid="button-add-product" className={isMobile ? 'w-full' : ''}>
          <i className="fas fa-plus mr-2"></i>
          Tambah Produk
        </Button>
      </div>
      
      {isMobile ? (
        <div className="space-y-4">
          {products.map(product => {
            const productRatings = ratings.filter(r => r.productId === product.id);
            const avgRating = productRatings.length > 0 
              ? (productRatings.reduce((sum, r) => sum + r.rating, 0) / productRatings.length).toFixed(1)
              : '0.0';

            return (
              <Card key={product.id} data-testid={`card-product-${product.id}`}>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3 mb-3">
                    <img 
                      src={product.image || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"} 
                      alt={product.name} 
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{product.name}</h3>
                      <p className="text-xs text-muted-foreground">ID: {product.id}</p>
                      <div className="flex items-center space-x-1 mt-1">
                        <span className="text-yellow-400 text-sm">★</span>
                        <span className="text-sm">{avgRating}</span>
                        <span className="text-xs text-muted-foreground">({productRatings.length})</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    {product.discountPrice ? (
                      <div>
                        <p className="font-semibold text-primary text-sm">
                          Rp {product.discountPrice.toLocaleString('id-ID')}
                        </p>
                        <p className="text-xs text-muted-foreground line-through">
                          Rp {product.originalPrice.toLocaleString('id-ID')}
                        </p>
                      </div>
                    ) : (
                      <p className="font-semibold text-sm">
                        Rp {product.originalPrice.toLocaleString('id-ID')}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {product.isBestseller && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                        Terlaris
                      </span>
                    )}
                    {product.isFlashSale && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">
                        Flash Sale
                      </span>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditProduct(product)}
                      data-testid={`button-edit-product-${product.id}`}
                      className="flex-1"
                    >
                      <i className="fas fa-edit mr-1"></i>
                      Edit
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteProduct(product.id)}
                      data-testid={`button-delete-product-${product.id}`}
                      className="flex-1"
                    >
                      <i className="fas fa-trash mr-1"></i>
                      Hapus
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Produk</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Harga</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Rating</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {products.map(product => {
                  const productRatings = ratings.filter(r => r.productId === product.id);
                  const avgRating = productRatings.length > 0 
                    ? (productRatings.reduce((sum, r) => sum + r.rating, 0) / productRatings.length).toFixed(1)
                    : '0.0';

                  return (
                    <tr key={product.id} data-testid={`row-product-${product.id}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={product.image || "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"} 
                            alt={product.name} 
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-muted-foreground">ID: {product.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {product.discountPrice ? (
                          <div>
                            <p className="font-semibold text-primary">
                              Rp {product.discountPrice.toLocaleString('id-ID')}
                            </p>
                            <p className="text-sm text-muted-foreground line-through">
                              Rp {product.originalPrice.toLocaleString('id-ID')}
                            </p>
                          </div>
                        ) : (
                          <p className="font-semibold">
                            Rp {product.originalPrice.toLocaleString('id-ID')}
                          </p>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-1">
                          <span className="text-yellow-400">★</span>
                          <span>{avgRating}</span>
                          <span className="text-muted-foreground">({productRatings.length})</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col space-y-1">
                          {product.isBestseller && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                              Terlaris
                            </span>
                          )}
                          {product.isFlashSale && (
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">
                              Flash Sale
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditProduct(product)}
                            data-testid={`button-edit-product-${product.id}`}
                          >
                            <i className="fas fa-edit"></i>
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteProduct(product.id)}
                            data-testid={`button-delete-product-${product.id}`}
                          >
                            <i className="fas fa-trash"></i>
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );

  const renderRatings = () => (
    <div>
      <h1 className="text-3xl font-bold mb-6">Kelola Rating</h1>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Produk</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Rating</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Nama</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Pesan</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ratings.map(rating => {
                const product = products.find(p => p.id === rating.productId);
                return (
                  <tr key={rating.id} data-testid={`row-rating-${rating.id}`}>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium">
                          {product ? product.name : 'Produk Tidak Ditemukan'}
                        </p>
                        <p className="text-sm text-muted-foreground">ID: {rating.productId}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1">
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
                        <span className="ml-1">{rating.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium">{rating.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm max-w-xs truncate">{rating.message}</p>
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteRating(rating.id)}
                        data-testid={`button-delete-rating-${rating.id}`}
                      >
                        <i className="fas fa-trash"></i>
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderSettings = () => (
    <div>
      <h1 className="text-3xl font-bold mb-6">Pengaturan</h1>
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="whatsappNumber">Nomor WhatsApp</Label>
              <Input
                id="whatsappNumber"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="6283861518933"
                data-testid="input-whatsapp-number"
              />
              <p className="text-sm text-muted-foreground mt-1">
                Format: 6283861518933 (tanpa tanda +)
              </p>
            </div>
            <Button 
              onClick={handleSaveSettings} 
              disabled={updateSettingMutation.isPending}
              data-testid="button-save-settings"
            >
              {updateSettingMutation.isPending ? "Menyimpan..." : "Simpan Pengaturan"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'dashboard':
        return renderDashboard();
      case 'products':
        return renderProducts();
      case 'ratings':
        return renderRatings();
      case 'settings':
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  return (
    <>
      <AdminLayout
        currentSection={currentSection}
        onSectionChange={setCurrentSection}
        onLogout={onLogout}
        onBackup={handleBackup}
      >
        {renderCurrentSection()}
      </AdminLayout>

      <ProductFormModal
        product={selectedProduct}
        open={showProductModal}
        onClose={() => {
          setShowProductModal(false);
          setSelectedProduct(null);
        }}
      />
    </>
  );
}
