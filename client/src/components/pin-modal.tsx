import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface PinModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function PinModal({ open, onClose, onSuccess }: PinModalProps) {
  const [pin, setPin] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const addPin = (digit: string) => {
    if (pin.length < 6) {
      setPin(prev => prev + digit);
    }
  };

  const clearPin = () => {
    if (pin.length > 0) {
      setPin(prev => prev.slice(0, -1));
    }
  };

  const submitPin = async () => {
    if (pin === "210381") {
      setIsLoading(true);
      setTimeout(() => {
        onSuccess();
        setPin("");
        setIsLoading(false);
      }, 500);
    } else {
      alert("PIN salah!");
      setPin("");
    }
  };

  const handleClose = () => {
    setPin("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-sm mx-4" data-testid="pin-modal">
        <DialogHeader>
          <DialogTitle className="text-center">Admin Login</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* PIN Display */}
          <div className="flex justify-center">
            <div className="flex space-x-2" data-testid="pin-display">
              {Array.from({ length: 6 }, (_, i) => (
                <div
                  key={i}
                  className={`w-4 h-4 rounded-full border-2 ${
                    i < pin.length 
                      ? "bg-primary border-primary" 
                      : "border-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Keypad */}
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <Button
                key={num}
                variant="outline"
                className="pin-key h-12 text-lg font-medium"
                onClick={() => addPin(num.toString())}
                data-testid={`pin-key-${num}`}
              >
                {num}
              </Button>
            ))}
            
            <Button
              variant="outline"
              className="pin-key h-12"
              onClick={clearPin}
              data-testid="pin-key-backspace"
            >
              <i className="fas fa-backspace"></i>
            </Button>
            
            <Button
              variant="outline"
              className="pin-key h-12 text-lg font-medium"
              onClick={() => addPin("0")}
              data-testid="pin-key-0"
            >
              0
            </Button>
            
            <Button
              className="pin-key h-12 bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={submitPin}
              disabled={pin.length !== 6 || isLoading}
              data-testid="pin-submit"
            >
              <i className="fas fa-check"></i>
            </Button>
          </div>

          <Button 
            variant="ghost" 
            className="w-full" 
            onClick={handleClose}
            data-testid="pin-cancel"
          >
            Batal
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
