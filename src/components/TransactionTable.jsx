function TransactionTable() {
  const transactions = [
    { id: 1, title: "Salary", amount: 5000, type: "income", date: "2026-04-10" },
    { id: 2, title: "Food", amount: 200, type: "expense", date: "2026-04-11" },
    { id: 3, title: "Shopping", amount: 800, type: "expense", date: "2026-04-12" },
    { id: 4, title: "Freelance", amount: 1500, type: "income", date: "2026-04-13" },
    { id: 5, title: "Rent", amount: 1200, type: "expense", date: "2026-04-14" },
  ];

  return (
    <div className="bg-white p-6 mt-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Transactions</h2>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b text-gray-500">
            <th className="pb-2">Title</th>
            <th className="pb-2">Amount</th>
            <th className="pb-2">Type</th>
            <th className="pb-2">Date</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id} className="border-b hover:bg-gray-50">
              <td className="py-3">{tx.title}</td>

              <td
                className={`py-3 font-medium ${
                  tx.type === "income" ? "text-green-600" : "text-red-600"
                }`}
              >
                {tx.type === "income" ? "+" : "-"}₹{tx.amount}
              </td>

              <td className="py-3 capitalize">{tx.type}</td>

              <td className="py-3 text-gray-500">{tx.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;