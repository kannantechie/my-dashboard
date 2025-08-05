import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Charts from './components/Charts';

const App = () => {
  const [chartKey, setChartKey] = useState(0);
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const handleRefresh = () => {
    setChartKey(prev => prev + 1);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">📊 Dashboard Overview</h2>

        {/* Date Picker & Refresh Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <label className="text-gray-700">From:</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="border border-gray-300 rounded px-2 py-1"
            />

            <label className="text-gray-700 ml-4">To:</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="border border-gray-300 rounded px-2 py-1"
            />
          </div>

          <button
            onClick={handleRefresh}
            className="bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700 transition"
          >
            🔄 Refresh
          </button>
        </div>

        {/* Charts */}
        <Charts key={chartKey} />
      </div>
    </div>
  );
};

export default App;
