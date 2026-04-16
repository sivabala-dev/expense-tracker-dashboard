import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

function Chart({ type }) {
  const data = [
    { name: "Income", value: 40000 },
    { name: "Expense", value: 15000 },
  ];

  const barData = [
    { name: "Jan", income: 3000, expense: 2000 },
    { name: "Feb", income: 4000, expense: 2500 },
    { name: "Mar", income: 5000, expense: 3000 },
  ];

  return (
    <div className="bg-white p-4 rounded-xl shadow">

      {type === "pie" && (
        <>
          <h2 className="mb-4 font-semibold">Income vs Expense</h2>
          <PieChart width={300} height={300}>
            <Pie data={data} dataKey="value">
              <Cell fill="green" />
              <Cell fill="red" />
            </Pie>
            <Tooltip />
          </PieChart>
        </>
      )}

      {type === "bar" && (
        <>
          <h2 className="mb-4 font-semibold">Monthly Report</h2>
          <BarChart width={400} height={300} data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="income" fill="green" />
            <Bar dataKey="expense" fill="red" />
          </BarChart>
        </>
      )}

    </div>
  );
}

export default Chart;