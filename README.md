# Currency Converter

### Vercel:

## Requirements for Running

### Prerequisites

- **Node.js** version 16 or higher
- **npm**

### Installation

1. Download the repository
2. Open the project folder in terminal
3. Install dependencies:

```bash
npm install
```

## How to Run

### Regular Launch

```bash
npm start
```

The application will open in the browser at `http://localhost:3000`

### Launch with Environment Variables

1. Create a `.env` file in the project root
2. Add the following content:

```
REACT_APP_BASE_URL=https://api.vatcomply.com
```

3. Run the application:

```bash
npm start
```

### Production Build

```bash
npm run build
```

## How It Works

### Key Points

#### 1. **API Choice**

Uses VATCompl-API because it's simple and easy to use.

#### 2. **Caching Strategy**

All data is saved in localStorage. When currencies or input values change, data is automatically saved. Data updates every 5 minutes when internet is available. If there's no internet, saved localStorage data is used.

#### 3. **Data Formatting**

Input supports entering numbers with both comma and period. Input results update 250ms after stopping typing. Input validates the correctness of entered numbers and doesn't allow extra characters.

### Architecture

#### Project Structure

```
src/
├── components/     # UI Components
├── contexts/       # Contexts
├── providers/      # Context Providers
├── hooks/          # Reusable Logic
├── services/       # External API Work
├── types/          # TypeScript Data Types
└── utils/          # Helper Functions
```

#### Main Components

1. **CurrencyContext** - central storage for currency rates
2. **useCurrencyConverter** - conversion logic
3. **useCache** - local storage management
4. **useNetworkStatus** - internet connection tracking

### How Conversion Works

1. User enters an amount
2. Selects "from" and "to" currencies
3. Application calculates exchange rate between currencies
4. Shows conversion result
5. All data is saved for next use

### Features

- **Works offline** - uses saved exchange rates
- **Auto-update** - rates update automatically
- **Fast input** - results appear immediately while typing
- **Convenient interface** - currencies can be swapped with one button
