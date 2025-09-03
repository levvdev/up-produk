import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAdmin } from "@/hooks/use-admin";
import { PinModal } from "@/components/pin-modal";
import { Router, Route, Switch } from "wouter";
import Home from "@/pages/home";
import Products from "@/pages/products";
import WhatsAppBots from "@/pages/whatsapp-bots";
import TelegramBots from "@/pages/telegram-bots";
import PremiumApks from "@/pages/premium-apks";
import Admin from "@/pages/admin";

function App() {
  const { isAdminMode, showPinModal, loginAdmin, logoutAdmin, closePinModal, openPinModal } = useAdmin();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        
        {isAdminMode ? (
          <Admin onLogout={logoutAdmin} />
        ) : (
          <Router>
            <Switch>
              <Route path="/" component={() => <Home isAdminMode={isAdminMode} onAdminLogin={openPinModal} />} />
              <Route path="/products" component={() => <Products isAdminMode={isAdminMode} />} />
              <Route path="/whatsapp-bots" component={() => <WhatsAppBots isAdminMode={isAdminMode} />} />
              <Route path="/telegram-bots" component={() => <TelegramBots isAdminMode={isAdminMode} />} />
              <Route path="/premium-apks" component={() => <PremiumApks isAdminMode={isAdminMode} />} />
              <Route component={() => <Home isAdminMode={isAdminMode} />} />
            </Switch>
          </Router>
        )}

        <PinModal
          open={showPinModal}
          onClose={closePinModal}
          onSuccess={loginAdmin}
        />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
