import { createContext, useContext, ReactNode } from 'react';

export interface Modal {
  id: string;
  component: ReactNode;
}

interface ModalContextType {
  currentModal: Modal | null;
  openModal: (id: string, component: ReactNode) => void;
  closeModal: () => void;
  isModalOpen: (id: string) => boolean;
}

export const ModalContext = createContext<ModalContextType | undefined>(
  undefined
);

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};
