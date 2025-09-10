import { MainPage, ModalContainer } from 'components/layout';
import styles from './App.module.css';
import { Conversion, Converter, Header } from 'components/ui';
import { ModalProvider } from 'contexts';

function App() {
  return (
    <ModalProvider>
      <div className={styles.root}>
        <MainPage
          header={<Header />}
          leftSide={<Converter />}
          rightSide={<Conversion />}
        />
        <ModalContainer />
      </div>
    </ModalProvider>
  );
}

export default App;
