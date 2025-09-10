import styles from './MainPage.module.css';

interface MainPageProps {
  header?: React.ReactNode;
  leftSide?: React.ReactNode;
  rightSide?: React.ReactNode;
}

export default function MainPage({
  header,
  leftSide,
  rightSide,
}: MainPageProps) {
  return (
    <div className={styles.root}>
      <div className={styles.header}>{header}</div>
      <div className={styles.body}>
        <div className={styles.leftSide}>{leftSide}</div>
        <div className={styles.rightSide}>{rightSide}</div>
      </div>
    </div>
  );
}
