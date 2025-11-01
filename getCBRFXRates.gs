
/**
 * Получает курс одной валюты к другой на заданную дату
 * @param {string} fromCurrency - код валюты, например "USD"
 * @param {string} toCurrency - код валюты, например "RUB"
 * @param {string} date - дата в формате "DD/MM/YYYY", например "01/11/2025"
 * @return {number} курс fromCurrency к toCurrency
 */
function getCBRFXRates(fromCurrency, toCurrency, date) {
  var cache = CacheService.getScriptCache();
  var cacheKey = fromCurrency + "_" + toCurrency + "_" + date;
  var cachedValue = cache.get(cacheKey);
  
  if (cachedValue) {
    return parseFloat(cachedValue);
  }

  var url = "https://www.cbr.ru/scripts/XML_daily.asp?date_req=" + date;
  var response = UrlFetchApp.fetch(url);
  var xml = response.getContentText();
  var document = XmlService.parse(xml);
  var root = document.getRootElement();
  var valutes = root.getChildren("Valute");

  var rates = {};
  valutes.forEach(function(valute) {
    var charCode = valute.getChild("CharCode").getText();
    var nominal = parseFloat(valute.getChild("Nominal").getText());
    var value = parseFloat(valute.getChild("Value").getText().replace(",", "."));
    rates[charCode] = value / nominal;
  });

  rates["RUB"] = 1;

  if (!rates[fromCurrency] || !rates[toCurrency]) {
    throw new Error("Одна из валют не найдена");
  }

  var rate = rates[toCurrency] / rates[fromCurrency];
  cache.put(cacheKey, rate.toString(), 86400);

  return rate;
}

function testGetRate() {
  var rate = getCBRFXRates("USD", "EUR", "01/11/2025");
  Logger.log("Курс USD → EUR на 01/11/2025: " + rate);
}
