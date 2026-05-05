// Mock cryptocurrency data for the Explore page
export const cryptoAssets = [
  {
    id: 1, name: 'Bitcoin', symbol: 'BTC', icon: '₿', iconColor: '#F7931A',
    price: 96734.88, change: 7.56, marketCap: '1.92T', volume: '45.64B',
    sparkline: [60,55,50,45,50,55,60,65,70,68,72,75,80,78,82,85],
  },
  {
    id: 2, name: 'Ethereum', symbol: 'ETH', icon: 'Ξ', iconColor: '#627EEA',
    price: 2521.29, change: 5.47, marketCap: '304.29B', volume: '24.09B',
    sparkline: [40,42,38,45,50,48,52,55,58,60,55,58,62,65,68,70],
  },
  {
    id: 3, name: 'Tether', symbol: 'USDT', icon: '₮', iconColor: '#26A17B',
    price: 1.00, change: -0.01, marketCap: '152.89B', volume: '89.17B',
    sparkline: [50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50],
  },
  {
    id: 4, name: 'XRP', symbol: 'XRP', icon: '✕', iconColor: '#23292F',
    price: 2.43, change: 7.22, marketCap: '140.32B', volume: '10.48B',
    sparkline: [30,35,32,38,42,40,45,48,50,52,55,58,60,62,58,65],
  },
  {
    id: 5, name: 'Solana', symbol: 'SOL', icon: '◎', iconColor: '#9945FF',
    price: 194.24, change: -0.97, marketCap: '100.48B', volume: '6.55B',
    sparkline: [70,68,65,62,60,58,55,58,60,55,52,50,48,50,52,48],
  },
  {
    id: 6, name: 'USDC', symbol: 'USDC', icon: '$', iconColor: '#2775CA',
    price: 1.00, change: 0.00, marketCap: '60.23B', volume: '12.22B',
    sparkline: [50,50,50,50,50,50,50,50,50,50,50,50,50,50,50,50],
  },
  {
    id: 7, name: 'Dogecoin', symbol: 'DOGE', icon: 'Ð', iconColor: '#C2A633',
    price: 0.2481, change: 7.94, marketCap: '36.95B', volume: '4.35B',
    sparkline: [25,30,28,35,40,38,42,48,50,55,52,58,60,62,65,68],
  },
  {
    id: 8, name: 'Cardano', symbol: 'ADA', icon: 'A', iconColor: '#0033AD',
    price: 0.8727, change: -5.04, marketCap: '31.08B', volume: '1.63B',
    sparkline: [70,65,68,62,58,55,60,55,50,48,45,42,40,38,35,40],
  },
  {
    id: 9, name: 'TRON', symbol: 'TRX', icon: 'T', iconColor: '#FF0013',
    price: 0.2341, change: 1.43, marketCap: '22.17B', volume: '0.89B',
    sparkline: [45,48,46,50,52,50,55,53,56,58,55,58,60,58,62,60],
  },
  {
    id: 10, name: 'Chainlink', symbol: 'LINK', icon: '⬡', iconColor: '#2A5ADA',
    price: 18.42, change: 5.11, marketCap: '11.82B', volume: '0.98B',
    sparkline: [35,38,40,42,45,48,46,50,52,55,58,56,60,62,58,65],
  },
];

export const topMovers = [
  { name: 'Dogecoin', symbol: 'DOGE', icon: 'Ð', iconColor: '#C2A633', change: 7.94 },
  { name: 'XRP', symbol: 'XRP', icon: '✕', iconColor: '#23292F', change: 7.22 },
  { name: 'Bitcoin', symbol: 'BTC', icon: '₿', iconColor: '#F7931A', change: 7.56 },
];

export const newOnCoinbase = [ // UI label replaced elsewhere to NexusCoin
  { name: 'SuperRare', symbol: 'RARE', icon: 'S', iconColor: '#000' },
  { name: 'Jupiter', symbol: 'JUP', icon: 'J', iconColor: '#6BBF6B' },
  { name: 'Aptos', symbol: 'APT', icon: 'A', iconColor: '#00D4AA' },
  { name: 'Aave', symbol: 'AAVE', icon: 'A', iconColor: '#B6509E' },
];

export const marketStats = {
  totalMarketCap: { value: '$3.07T', change: 6.05, direction: 'up' },
  btcDominance: { value: '61.21%', change: 0.27, direction: 'up' },
  tradingVolume: { value: '$195.4B', change: 15.87, direction: 'up' },
  btcPrice: { value: '$96,734', change: 7.56, direction: 'up' },
};
