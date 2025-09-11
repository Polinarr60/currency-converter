import { createPortal } from 'react-dom';
import { ReactNode } from 'react';

interface PortalProps {
  children: ReactNode;
  container?: Element | null;
}

export default function Portal({ children, container }: PortalProps) {
  const targetContainer = container || document.body;

  return createPortal(children, targetContainer);
}
