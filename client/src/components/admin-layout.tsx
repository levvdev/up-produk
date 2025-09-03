import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState } from "react";

interface AdminLayoutProps {
  currentSection: string;
  onSectionChange: (section: string) => void;
  onLogout: () => void;
  onBackup: () => void;
  children: React.ReactNode;
}

export function AdminLayout({ 
  currentSection, 
  onSectionChange, 
  onLogout, 
  onBackup, 
  children 
}: AdminLayoutProps) {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const menuItems = [
    { id: 'dashboard', icon: 'fas fa-tachometer-alt', label: 'Dashboard' },
    { id: 'products', icon: 'fas fa-box', label: 'Kelola Produk' },
    { id: 'ratings', icon: 'fas fa-star', label: 'Kelola Rating' },
    { id: 'settings', icon: 'fas fa-cog', label: 'Pengaturan' }
  ];

  const handleSectionChange = (section: string) => {
    onSectionChange(section);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted">
      {/* Admin Header */}
      <header className="bg-white shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              {isMobile && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="mr-2 p-2"
                  data-testid="button-mobile-menu"
                >
                  <i className={`fas ${sidebarOpen ? 'fa-times' : 'fa-bars'} text-lg`}></i>
                </Button>
              )}
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <i className="fas fa-shopping-cart text-primary-foreground text-xl"></i>
              </div>
              <span className={`${isMobile ? 'text-lg' : 'text-2xl'} font-bold text-primary`}>
                {isMobile ? 'Admin' : 'MannShop Admin'}
              </span>
            </div>
            <Button 
              onClick={onLogout} 
              variant="destructive"
              size={isMobile ? "sm" : "default"}
              data-testid="button-logout"
            >
              <i className="fas fa-sign-out-alt mr-2"></i>
              {isMobile ? 'Keluar' : 'Logout'}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex relative">
        {/* Mobile Overlay */}
        {isMobile && sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        {/* Sidebar */}
        <nav className={`${
          isMobile 
            ? `fixed left-0 top-16 z-50 transform transition-transform duration-300 ease-in-out ${
                sidebarOpen ? 'translate-x-0' : '-translate-x-full'
              } w-64 h-screen bg-white shadow-lg`
            : 'w-64 bg-white shadow-sm h-screen sticky top-16'
        }`}>
          <div className="p-4">
            <ul className="space-y-2">
              {menuItems.map(item => (
                <li key={item.id}>
                  <Button
                    variant={currentSection === item.id ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => handleSectionChange(item.id)}
                    data-testid={`nav-${item.id}`}
                  >
                    <i className={`${item.icon} mr-3`}></i>
                    {item.label}
                  </Button>
                </li>
              ))}
              <li>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-accent-foreground"
                  onClick={onBackup}
                  data-testid="button-backup"
                >
                  <i className="fas fa-download mr-3"></i>
                  Backup Data
                </Button>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className={`flex-1 p-3 sm:p-6 ${isMobile ? 'w-full' : ''}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
