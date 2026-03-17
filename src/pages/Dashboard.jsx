import {
  Users,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Award,
  UserCheck,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const widgetData = [
  {
    title: "Total Users",
    value: "12,483",
    change: "+12.5%",
    icon: Users,
    color: "bg-[#E37547]",
  },
  {
    title: "Active Users",
    value: "8,942",
    change: "+15.8%",
    icon: UserCheck,
    color: "bg-green-500",
  },
  {
    title: "Engagement Rate",
    value: "42.3%",
    change: "+5.2%",
    icon: TrendingUp,
    color: "bg-orange-500",
  },
];

const topContributors = [
  { name: "Rajesh Sharma", contributions: 12 },
  { name: "Sita Thapa", contributions: 9 },
  { name: "Mohan Adhikari", contributions: 8 },
  { name: "Anita Gurung", contributions: 7 },
  { name: "Krishna Basnet", contributions: 6 },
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

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900">
          Dashboard
        </h2>
        <p className="text-gray-600">Welcome back, Admin</p>
      </div>

      {/* Widgets */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {widgetData.map((widget, index) => {
          const Icon = widget.icon;
          return (
            <div
              key={index}
              className="rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">
                    {widget.title}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">
                    {widget.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-green-600">
                    {widget.change}
                  </p>
                </div>
                <div
                  className={`rounded-full p-3 ${widget.color}`}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Top Contributions Widget */}
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Award className="h-6 w-6 text-[#E37547]" />
          <h3 className="text-xl font-bold text-gray-900">
            Top Contributions This Week
          </h3>
        </div>
        <div className="space-y-3">
          {topContributors.map((contributor, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg bg-orange-50 p-3 transition-colors hover:bg-orange-100"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E37547] text-sm font-bold text-white">
                  {index + 1}
                </div>
                <span className="font-medium text-gray-900">
                  {contributor.name}
                </span>
              </div>
              <div className="rounded-full bg-orange-200 px-3 py-1 text-sm font-semibold text-orange-700">
                {contributor.contributions} contributions
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Display */}
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-xl font-bold text-gray-900">
          Location Overview
        </h3>
        <div className="flex h-[500px] items-center justify-center rounded-lg bg-gray-100">
          <div className="text-center">
            <div className="mb-4 text-6xl">🗺️</div>
            <p className="text-xl font-medium text-gray-600">Interactive Map</p>
            <p className="mt-2 text-gray-500">
              Map visualization will be displayed here
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}