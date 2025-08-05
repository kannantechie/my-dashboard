import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

// ✅ Static JSON data
const barChartDataJSON = {
  labels: ["January", "February", "March", "April", "May", "June"],
  data: [12, 19, 3, 5, 2, 3],
};

const lineChartDataJSON = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  data: [10, 22, 15, 30, 25, 42, 35],
};

// ✅ Convert to Recharts format
const barData = barChartDataJSON.labels.map((label, i) => ({
  month: label,
  sales: barChartDataJSON.data[i],
}));

const lineData = lineChartDataJSON.labels.map((label, i) => ({
  day: label,
  signups: lineChartDataJSON.data[i],
}));

function Charts() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* 📊 Bar Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-blue-700">📊 Sales (Last 6 Months)</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#3b82f6" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 📈 Line Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-green-700">📈 User Signups (Last 7 Days)</h2>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="signups" stroke="#10b981" strokeWidth={3} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Charts;
