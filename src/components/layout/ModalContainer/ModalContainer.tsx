import styles from './ModalContainer.module.css';
import { useModal } from 'contexts';
import Portal from 'components/layout/Portal/Portal';

const ModalContainer = () => {
  const { currentModal } = useModal();

  return (
    <>
      {currentModal && (
        <Portal>
          (<div className={styles.root}>{currentModal.component}</div>) ,
        </Portal>
      )}
    </>
  );
};

export default ModalContainer;
