import { MainPage, ModalContainer, Error } from 'components/layout';
import styles from './App.module.css';
import { useCurrencyConverter } from 'hooks';
import { Header } from 'components/ui/currencyInfo';
import { Converter } from 'components/ui/currencyConverter';
import { Conversion } from 'components/ui/currencyConversion';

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
