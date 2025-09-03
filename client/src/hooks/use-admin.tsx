import { useState, useEffect } from "react";

export function useAdmin() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.altKey && !isAdminMode) {
        e.preventDefault();
        setShowPinModal(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isAdminMode]);

  const loginAdmin = () => {
    setIsAdminMode(true);
    setShowPinModal(false);
  };

  const logoutAdmin = () => {
    setIsAdminMode(false);
  };

  const closePinModal = () => {
    setShowPinModal(false);
  };

  const openPinModal = () => {
    setShowPinModal(true);
  };

  return {
    isAdminMode,
    showPinModal,
    loginAdmin,
    logoutAdmin,
    closePinModal,
    openPinModal
  };
}
