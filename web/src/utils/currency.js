// Currency utilities
export const CURRENCIES = {
  UZS: { symbol: 'so\'m', code: 'UZS', name: 'Uzbek Som' },
  USD: { symbol: '$', code: 'USD', name: 'US Dollar' },
  EUR: { symbol: '€', code: 'EUR', name: 'Euro' },
  RUB: { symbol: '₽', code: 'RUB', name: 'Russian Ruble' }
};

export const getCurrencySettings = () => {
  try {
    const savedSettings = localStorage.getItem('appSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      return CURRENCIES[settings.currency] || CURRENCIES.UZS;
    }
  } catch (error) {
    console.error('Error loading currency settings:', error);
  }
  return CURRENCIES.UZS; // Default to UZS
};

export const formatCurrency = (amount, showSymbol = true) => {
  const currency = getCurrencySettings();
  const formattedAmount = new Intl.NumberFormat('uz-UZ').format(Math.abs(amount));

  if (showSymbol) {
    return `${formattedAmount} ${currency.symbol}`;
  }
  return formattedAmount;
};

export const getCurrencySymbol = () => {
  const currency = getCurrencySettings();
  return currency.symbol;
};