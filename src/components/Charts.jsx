import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const CATEGORY_COLORS = {
  food: "#C1654A",       // terracotta
  shopping: "#E8956D",   // peach
  travel: "#6B3F2A",     // deep brown
  health: "#A8C5A0",     // sage green
  entertainment: "#D4A373", // warm tan
  education: "#8B5E52",  // dusty rose brown
  bills: "#BFA094",      // muted blush
  other: "#7C9E87",      // muted green
  income: "#6A994E",     // fresh green
};
function Charts({ transactions }) {
  // only look at expenses, not income
  const expenses = transactions.filter((t) => t.type === "expense");

  // group expenses by category and add up amounts
  const categoryTotals = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});

  // recharts needs data as an array of { name, value } objects
  const chartData = Object.entries(categoryTotals).map(([category, amount]) => ({
    name: category,
    value: amount,
  }));

  if (chartData.length === 0) {
    return <p className="empty">Add some expenses to see your chart! 🍩</p>;
  }

  return (
    <div className="chart-container">
      <h3>Spending by Category</h3>
      <PieChart width={350} height={300}>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={70}   // this makes it a donut instead of a pie
          outerRadius={110}
          paddingAngle={3}
          dataKey="value"
        >
          {chartData.map((entry) => (
            <Cell
              key={entry.name}
              fill={CATEGORY_COLORS[entry.name] || "#DEB887"}
            />
          ))}
        </Pie>
        <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
        <Legend />
      </PieChart>
    </div>
  );
}

export default Charts;