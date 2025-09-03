import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface RatingModalProps {
  productId: string | null;
  open: boolean;
  onClose: () => void;
}

export function RatingModal({ productId, open, onClose }: RatingModalProps) {
  const [rating, setRating] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const ratingMutation = useMutation({
    mutationFn: async (data: { productId: string; rating: number; name: string; message: string }) => {
      return apiRequest("POST", "/api/ratings", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ratings"] });
      toast({
        title: "Rating berhasil ditambahkan!",
        description: "Terima kasih atas ulasan Anda.",
      });
      handleClose();
    },
    onError: () => {
      toast({
        title: "Gagal menambahkan rating",
        description: "Silakan coba lagi.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productId || rating === 0) return;
    
    ratingMutation.mutate({
      productId,
      rating,
      name,
      message
    });
  };

  const handleClose = () => {
    setRating(0);
    setName("");
    setMessage("");
    onClose();
  };

  const setStarRating = (value: number) => {
    setRating(value);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md" data-testid="rating-modal">
        <DialogHeader>
          <DialogTitle>Berikan Rating</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label className="text-sm font-medium mb-2">Rating</Label>
            <div className="flex space-x-1" data-testid="star-rating">
              {Array.from({ length: 5 }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`text-2xl transition-colors ${
                    i < rating ? "text-yellow-400" : "text-gray-300"
                  } hover:text-yellow-400`}
                  onClick={() => setStarRating(i + 1)}
                  data-testid={`star-${i + 1}`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <Label htmlFor="ratingName">Nama</Label>
            <Input
              id="ratingName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              data-testid="input-rating-name"
            />
          </div>
          
          <div>
            <Label htmlFor="ratingMessage">Pesan</Label>
            <Textarea
              id="ratingMessage"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              required
              data-testid="textarea-rating-message"
            />
          </div>
          
          <div className="flex space-x-4 pt-4">
            <Button 
              type="submit" 
              className="flex-1" 
              disabled={rating === 0 || !name || !message || ratingMutation.isPending}
              data-testid="button-submit-rating"
            >
              {ratingMutation.isPending ? "Mengirim..." : "Kirim Rating"}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleClose}
              data-testid="button-cancel-rating"
            >
              Batal
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
