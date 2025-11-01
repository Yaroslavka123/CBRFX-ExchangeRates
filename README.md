
# CBRFX Exchange Rates

This Google Sheets project fetches currency exchange rates from the Central Bank of Russia (CBR) and calculates the rate from one currency to another for a specific date.

It also caches the results for 24 hours to reduce repeated calls.

## Features
- Fetches daily exchange rates from CBR (XML)
- Calculates conversion rate between any two currencies
- Caching for 24 hours to minimize requests
- Supports historical dates

## Usage
1. Open Google Sheets
2. Go to Extensions → Apps Script
3. Copy-paste `getCBRFXRates.gs`
4. Run `testGetRate` or call `getCBRFXRates(fromCurrency, toCurrency, date)` from your scripts

### Example
```javascript
var rate = getCBRFXRates("USD", "EUR", "01/11/2025");
Logger.log(rate);
```

## Example Output
| From | To  | Date       | Rate   |
|------|-----|------------|--------|
| USD  | EUR | 01/11/2025 | 0.93   |
| EUR  | RUB | 01/11/2025 | 100.25 |
