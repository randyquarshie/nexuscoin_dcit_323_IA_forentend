const cryptos = [
  { name: "Bitcoin", symbol: "BTC", price: "$63,000", change: "+2.4%" },
  { name: "Ethereum", symbol: "ETH", price: "$3,400", change: "+1.2%" },
  { name: "Solana", symbol: "SOL", price: "$120", change: "-0.8%" }
];

const CryptoTable = () => {
  return (
    <div className="max-w-6xl mx-auto mt-16">
      <h2 className="text-3xl font-bold mb-6">Top Cryptocurrencies</h2>

      <table className="w-full bg-white shadow rounded-xl">
        <thead>
          <tr className="text-left border-b">
            <th className="p-4">Name</th>
            <th>Price</th>
            <th>24h Change</th>
          </tr>
        </thead>

        <tbody>
          {cryptos.map((coin, index) => (
            <tr key={index} className="border-b hover:bg-gray-50">
              <td className="p-4">{coin.name} ({coin.symbol})</td>
              <td>{coin.price}</td>
              <td className={coin.change.includes("+") ? "text-green-500" : "text-red-500"}>
                {coin.change}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CryptoTable;