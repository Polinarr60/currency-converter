import { createContext, useContext, useState, ReactNode } from 'react';

interface Modal {
  id: string;
  component: ReactNode;
}

interface ModalContextType {
  currentModal: Modal | null;
  openModal: (id: string, component: ReactNode) => void;
  closeModal: () => void;
  isModalOpen: (id: string) => boolean;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

interface ModalProviderProps {
  children: ReactNode;
}

export const ModalProvider = ({ children }: ModalProviderProps) => {
  const [currentModal, setCurrentModal] = useState<Modal | null>(null);

  const openModal = (id: string, component: ReactNode) =>
    setCurrentModal({ id, component });

  const closeModal = () => setCurrentModal(null);

  const isModalOpen = (id: string) => currentModal?.id === id;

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
