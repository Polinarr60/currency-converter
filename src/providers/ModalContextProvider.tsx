import { Modal, ModalContext } from 'contexts';
import { useState, ReactNode, useEffect } from 'react';

interface ModalProviderProps {
  children: ReactNode;
}

export const ModalProvider = ({ children }: ModalProviderProps) => {
  const [currentModal, setCurrentModal] = useState<Modal | null>(null);

  const openModal = (id: string, component: ReactNode) =>
    setCurrentModal({ id, component });

  const closeModal = () => setCurrentModal(null);

  const isModalOpen = (id: string) => currentModal?.id === id;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && currentModal) {
        closeModal();
      }
    };

    if (currentModal) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [currentModal]);

  return (
    <ModalContext.Provider
      value={{
        currentModal,
        openModal,
        closeModal,
        isModalOpen,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};
