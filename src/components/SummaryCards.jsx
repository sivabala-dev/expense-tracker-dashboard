function SummaryCards() {
  return (
    <div className="grid grid-cols-3 gap-6 mt-6">

      {/* Balance */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h3 className="text-gray-500 text-lg">Total Balance</h3>
        <p className="text-2xl font-bold mt-2">₹25,000</p>
      </div>

      {/* Income */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h3 className="text-gray-500 text-lg">Income</h3>
        <p className="text-2xl font-bold text-green-600 mt-2">₹40,000</p>
      </div>

      {/* Expense */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h3 className="text-gray-500 text-lg">Expense</h3>
        <p className="text-2xl font-bold text-red-600 mt-2">₹15,000</p>
      </div>

    </div>
  );
}

export default SummaryCards;