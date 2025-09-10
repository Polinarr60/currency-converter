import { createPortal } from 'react-dom';
import styles from './ModalContainer.module.css';
import { useModal } from 'contexts';

const ModalContainer = () => {
  const { currentModal } = useModal();

  if (!currentModal) return null;

  return createPortal(
    <div className={styles.root}>{currentModal.component}</div>,
    document.body
  );
};

export default ModalContainer;
