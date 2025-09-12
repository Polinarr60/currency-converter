import { MainPage, ModalContainer, Error } from 'components/layout';
import styles from './App.module.css';
import { useCurrencyConverter } from 'hooks';
import { Conversion } from 'components/ui/currency-conversion';
import { Header } from 'components/ui/currency-info';
import { Converter } from 'components/ui/currency-converter';

function App() {
  const {
    amount,
    setAmount,
    chosenCurrencies,
    setChosenCurrencies,
    swapCurrencies,
    conversionResult,
  } = useCurrencyConverter();
  return (
    <div className={styles.root}>
      <MainPage
        header={<Header />}
        leftSide={
          <Converter
            amount={amount}
            setAmount={setAmount}
            chosenCurrencies={chosenCurrencies}
            setChosenCurrencies={setChosenCurrencies}
            swapCurrencies={swapCurrencies}
          />
        }
        rightSide={
          <Conversion
            amount={amount}
            chosenCurrencies={chosenCurrencies}
            conversionResult={conversionResult}
          />
        }
      />
      <ModalContainer />
      <Error />
    </div>
  );
}

export default App;
