import { MainPage, ModalContainer, Error } from 'components/layout';
import styles from './App.module.css';
import { Conversion, Converter, Header } from 'components/ui';
import { useCurrencyConverter } from 'hooks';

function App() {
  const {
    amount,
    setAmount,
    fromCurrency,
    toCurrency,
    swapCurrencies,
    conversionResult,
  } = useCurrencyConverter();
  return (
    <div className={styles.root}>
      <MainPage
        header={<Header />}
        leftSide={
          fromCurrency &&
          toCurrency && (
            <Converter
              amount={amount}
              setAmount={setAmount}
              fromCurrency={fromCurrency}
              toCurrency={toCurrency}
              swapCurrencies={swapCurrencies}
            />
          )
        }
        rightSide={
          fromCurrency &&
          toCurrency && (
            <Conversion
              amount={amount}
              fromCurrency={fromCurrency}
              toCurrency={toCurrency}
              conversionResult={conversionResult}
            />
          )
        }
      />
      <ModalContainer />
      <Error />
    </div>
  );
}

export default App;
