import { useEffect } from 'react';
import styles from './Error.module.css';
import clsx from 'clsx';
import { Portal } from 'components/layout';
import { useError } from 'contexts';

export default function Error() {
  const { error, hideError } = useError();
  const duration = 2500;
  useEffect(() => {
    if (!!error && duration > 0) {
      const timer = setTimeout(() => {
        hideError();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <>
      {!!error && (
        <Portal>
          <div className={styles.root}>
            <div className={clsx('h4', styles.toast)}>{error}</div>
          </div>
        </Portal>
      )}
    </>
  );
}
