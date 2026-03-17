import { UserPlus, Eye, TrendingUp } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const widgetData = [
  {
    title: "New Users",
    value: "2,847",
    change: "+18.2%",
    icon: UserPlus,
    color: "bg-[#E37547]",
  },
  {
    title: "Visitors",
    value: "18,562",
    change: "+24.5%",
    icon: Eye,
    color: "bg-purple-500",
  },
  {
    title: "Engagement Ratio",
    value: "68.4%",
    change: "+7.3%",
    icon: TrendingUp,
    color: "bg-green-500",
  },
];

const chartData = [
  { month: "Jan", growth: 4000, revenue: 2400 },
  { month: "Feb", growth: 3000, revenue: 1398 },
  { month: "Mar", growth: 2000, revenue: 9800 },
  { month: "Apr", growth: 2780, revenue: 3908 },
  { month: "May", growth: 1890, revenue: 4800 },
  { month: "Jun", growth: 2390, revenue: 3800 },
  { month: "Jul", growth: 3490, revenue: 4300 },
  { month: "Aug", growth: 4200, revenue: 5100 },
  { month: "Sep", growth: 4800, revenue: 6200 },
  { month: "Oct", growth: 5200, revenue: 7100 },
  { month: "Nov", growth: 5800, revenue: 8000 },
  { month: "Dec", growth: 6500, revenue: 9200 },
];

const districtData = [
  { district: "Kathmandu", users: 4500 },
  { district: "Lalitpur", users: 3200 },
  { district: "Bhaktapur", users: 2100 },
  { district: "Pokhara", users: 1800 },
  { district: "Chitwan", users: 1500 },
  { district: "Biratnagar", users: 1200 },
];

const userStatusData = [
  { name: "Active Users", value: 8942, color: "#E37547" },
  { name: "Inactive Users", value: 3541, color: "#94a3b8" },
];

export default function UserAnalytics() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900">User Analytics</h2>
        <p className="text-gray-600">Detailed user insights and metrics</p>
      </div>

      {/* Widgets */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {widgetData.map((widget, index) => {
          const Icon = widget.icon;
          return (
            <div
              key={index}
              className="rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{widget.title}</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">
                    {widget.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-green-600">
                    {widget.change}
                  </p>
                </div>
                <div className={`rounded-full p-3 ${widget.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Top Districts Bar Chart */}
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-gray-900">
            Top Districts by Users
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={districtData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="district" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="users" fill="#E37547" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Active vs Inactive Users Pie Chart */}
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-gray-900">
            User Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={userStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {userStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 flex justify-center gap-6">
            {userStatusData.map((entry, index) => (
              <div key={index} className="flex items-center gap-2">
                <div
                  className="h-4 w-4 rounded"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm text-gray-600">
                  {entry.name}: {entry.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Growth Chart */}
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-xl font-bold text-gray-900">
          User Growth Analytics
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="growth"
              stroke="#E37547"
              strokeWidth={3}
              dot={{ fill: "#E37547", r: 4 }}
              activeDot={{ r: 6 }}
              name="User Growth"
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ fill: "#10b981", r: 4 }}
              activeDot={{ r: 6 }}
              name="Active Users"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}