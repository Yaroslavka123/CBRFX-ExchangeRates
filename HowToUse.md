
# How to Use CBRFX Exchange Rates

1. Open a Google Sheet
2. Go to **Extensions → Apps Script**
3. Paste the contents of `getCBRFXRates.gs`
4. Save and run `testGetRate` to check
5. Optionally, create a custom menu or button to call the function from your sheet
6. The function signature:
   ```
   getCBRFXRates(fromCurrency, toCurrency, date)
   ```
   - `fromCurrency` - code like "USD"
   - `toCurrency` - code like "EUR"
   - `date` - string in format "DD/MM/YYYY"
7. Cached results are stored for 24 hours to reduce API calls
