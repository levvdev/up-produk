import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ImageUpload } from "@/components/image-upload";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Product } from "@shared/schema";

interface ProductFormModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}

export function ProductFormModal({ product, open, onClose }: ProductFormModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    originalPrice: "",
    discountPrice: "",
    image: "",
    isBestseller: false,
    isFlashSale: false,
    whatsappMessage: "Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya."
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description || "",
        originalPrice: product.originalPrice.toString(),
        discountPrice: product.discountPrice?.toString() || "",
        image: product.image || "",
        isBestseller: product.isBestseller || false,
        isFlashSale: product.isFlashSale || false,
        whatsappMessage: product.whatsappMessage || "Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya."
      });
    } else {
      setFormData({
        name: "",
        description: "",
        originalPrice: "",
        discountPrice: "",
        image: "",
        isBestseller: false,
        isFlashSale: false,
        whatsappMessage: "Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya."
      });
    }
  }, [product]);

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest("POST", "/api/products", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Produk berhasil ditambahkan!",
        description: "Produk baru telah disimpan ke database.",
      });
      handleClose();
    },
    onError: () => {
      toast({
        title: "Gagal menambahkan produk",
        description: "Silakan coba lagi.",
        variant: "destructive",
      });
    }
  });

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest("PATCH", `/api/products/${product?.id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Produk berhasil diperbarui!",
        description: "Perubahan telah disimpan.",
      });
      handleClose();
    },
    onError: () => {
      toast({
        title: "Gagal memperbarui produk",
        description: "Silakan coba lagi.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = {
      name: formData.name,
      description: formData.description,
      originalPrice: parseInt(formData.originalPrice),
      discountPrice: formData.discountPrice ? parseInt(formData.discountPrice) : null,
      image: formData.image,
      isBestseller: formData.isBestseller,
      isFlashSale: formData.isFlashSale,
      whatsappMessage: formData.whatsappMessage
    };

    if (product) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const handleClose = () => {
    setFormData({
      name: "",
      description: "",
      originalPrice: "",
      discountPrice: "",
      image: "",
      isBestseller: false,
      isFlashSale: false,
      whatsappMessage: "Halo kak.\nsaya tertarik dengan produk nomor {productId} dan berniat untuk membelinya."
    });
    onClose();
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-screen overflow-y-auto" data-testid="product-form-modal">
        <DialogHeader>
          <DialogTitle>
            {product ? "Edit Produk" : "Tambah Produk"}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="productName">Nama Produk</Label>
            <Input
              id="productName"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              required
              data-testid="input-product-name"
            />
          </div>
          
          <div>
            <Label htmlFor="productDescription">Deskripsi</Label>
            <Textarea
              id="productDescription"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              data-testid="textarea-product-description"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="originalPrice">Harga Asli (IDR)</Label>
              <Input
                id="originalPrice"
                type="number"
                value={formData.originalPrice}
                onChange={(e) => setFormData(prev => ({ ...prev, originalPrice: e.target.value }))}
                required
                data-testid="input-original-price"
              />
            </div>
            <div>
              <Label htmlFor="discountPrice">Harga Diskon (IDR)</Label>
              <Input
                id="discountPrice"
                type="number"
                value={formData.discountPrice}
                onChange={(e) => setFormData(prev => ({ ...prev, discountPrice: e.target.value }))}
                data-testid="input-discount-price"
              />
            </div>
          </div>
          
          <div>
            <Label>Gambar Produk</Label>
            <ImageUpload
              value={formData.image}
              onChange={(url) => setFormData(prev => ({ ...prev, image: url }))}
              disabled={isLoading}
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isBestseller"
                checked={formData.isBestseller}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isBestseller: !!checked }))}
                data-testid="checkbox-bestseller"
              />
              <Label htmlFor="isBestseller">Produk Terlaris</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isFlashSale"
                checked={formData.isFlashSale}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isFlashSale: !!checked }))}
                data-testid="checkbox-flash-sale"
              />
              <Label htmlFor="isFlashSale">Flash Sale</Label>
            </div>
          </div>
          
          <div>
            <Label htmlFor="whatsappMessage">Pesan WhatsApp Template</Label>
            <Textarea
              id="whatsappMessage"
              value={formData.whatsappMessage}
              onChange={(e) => setFormData(prev => ({ ...prev, whatsappMessage: e.target.value }))}
              rows={4}
              placeholder="Halo kak.&#10;saya tertarik dengan produk nomor {productId} dan berniat untuk membelinya."
              data-testid="textarea-whatsapp-message"
            />
          </div>
          
          <div className="flex space-x-4 pt-4">
            <Button 
              type="submit" 
              className="flex-1" 
              disabled={isLoading}
              data-testid="button-save-product"
            >
              <i className="fas fa-save mr-2"></i>
              {isLoading ? "Menyimpan..." : "Simpan Produk"}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleClose}
              data-testid="button-cancel-product"
            >
              Batal
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
