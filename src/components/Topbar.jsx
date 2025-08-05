const Topbar = () => {
  const currentDate = new Date();
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const currentMonth = monthNames[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();

  return (
    <div className="w-full bg-white shadow px-6 py-4 flex justify-between items-center">
      <h2 className="text-2xl font-semibold text-gray-800">Welcome to my sample project 👋</h2>
      <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full shadow-sm text-sm md:text-base">
        {currentMonth} {currentYear}
      </div>
    </div>
  );
};

export default Topbar;
