import Sidebar from './Sidebar';
import Charts from './Charts';
import { useState } from 'react';

const Dashboard = () => {
  const [chartKey, setChartKey] = useState(0);

  const handleRefresh = () => {
    // Simply update the key to force Charts re-render (mock refresh)
    setChartKey(prev => prev + 1);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-4 sm:p-6 space-y-6">
        <h2 className="text-2xl font-semibold text-gray-800">📊 Dashboard Overview</h2>
          <button
            onClick={handleRefresh}
            className="bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700 transition"
          >
            🔄 Refresh
          </button>
        </div>

        {/* 📊 Charts (force rerender using key) */}
        <Charts key={chartKey} />
      </div>
    
  );
};

export default Dashboard;
