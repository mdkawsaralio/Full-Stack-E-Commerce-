import React from "react";
import { FiCalendar, FiChevronDown } from "react-icons/fi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { label: "Jan", TotalUsers: 400, Totalsales: 240 },
  { label: "Feb", TotalUsers: 400, Totalsales: 240 },
  { label: "Mar", TotalUsers: 400, Totalsales: 240 },
  { label: "Apr", TotalUsers: 400, Totalsales: 240 },
  { label: "May", TotalUsers: 400, Totalsales: 240 },
  { label: "Jun", TotalUsers: 400, Totalsales: 240 },
  { label: "Jul", TotalUsers: 400, Totalsales: 240 },
  { label: "Aug", TotalUsers: 400, Totalsales: 240 },
  { label: "Sep", TotalUsers: 400, Totalsales: 240 },
  { label: "Oct", TotalUsers: 400, Totalsales: 240 },
  { label: "Nov", TotalUsers: 400, Totalsales: 240 },
  { label: "Dec", TotalUsers: 400, Totalsales: 240 },
];

function Chart() {
  const [year, setYear] = React.useState("2024");
  return (
    <div className="w-full mt-8">
      <div className="flex items-center justify-between flex-wrap gap-4 pb-4">
        {/* Left Section */}
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Total User & Total Sales
          </h2>

          <div className="flex items-center gap-6 mt-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#21b49a]"></span>
              <span className="text-gray-500 text-base">Total Users</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#1685d8]"></span>
              <span className="text-gray-500 text-base">Total Sales</span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 text-gray-500">
          <FiCalendar size={23} />

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="bg-transparent outline-none text-base cursor-pointer"
          >
            <option value="2024">2024</option>
            <option value="2025">2025</option>
            <option value="2026">2026</option>
          </select>
        </div>
      </div>
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 20,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip />
            <Legend />

            <Line
              type="monotone"
              dataKey="TotalUsers"
              stroke="#07943d"
              strokeWidth={2}
            />

            <Line
              type="monotone"
              dataKey="Totalsales"
              stroke="#3874cb"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Chart;
