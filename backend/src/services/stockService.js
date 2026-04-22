const MOCK_STOCKS = [
  {
    symbol: "AAPL",
    company: "Apple Inc.",
    sector: "Technology",
    trend: 78,
    volume: 72,
    risk: 30
  },
  {
    symbol: "MSFT",
    company: "Microsoft Corp.",
    sector: "Technology",
    trend: 81,
    volume: 68,
    risk: 26
  },
  {
    symbol: "TSLA",
    company: "Tesla Inc.",
    sector: "Automotive",
    trend: 74,
    volume: 85,
    risk: 48
  },
  {
    symbol: "JNJ",
    company: "Johnson & Johnson",
    sector: "Healthcare",
    trend: 60,
    volume: 58,
    risk: 18
  }
];

export async function listStocks() {
  return MOCK_STOCKS;
}

export async function getStockBySymbol(symbol) {
  return MOCK_STOCKS.find(
    (stock) => stock.symbol.toLowerCase() === String(symbol).toLowerCase()
  );
}
