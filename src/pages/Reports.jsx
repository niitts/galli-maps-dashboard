import { FileText, Download, Calendar, TrendingUp, Users, MapPin, Building2 } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const monthlyData = [
  { month: "Jan", users: 850, places: 120, businesses: 85 },
  { month: "Feb", users: 920, places: 145, businesses: 102 },
  { month: "Mar", users: 1100, places: 180, businesses: 125 },
  { month: "Apr", users: 1050, places: 165, businesses: 118 },
  { month: "May", users: 1250, places: 210, businesses: 145 },
  { month: "Jun", users: 1350, places: 235, businesses: 168 },
];

const reportCards = [
  {
    title: "Total Reports Generated",
    value: "1,247",
    icon: FileText,
    color: "bg-[#E37547]",
    change: "+12%",
  },
  {
    title: "This Month",
    value: "156",
    icon: Calendar,
    color: "bg-purple-500",
    change: "+8%",
  },
  {
    title: "Growth Rate",
    value: "23.5%",
    icon: TrendingUp,
    color: "bg-green-500",
    change: "+5.2%",
  },
];

const reportTypes = [
  {
    name: "User Activity Report",
    description: "Detailed analysis of user engagement and activity patterns",
    icon: Users,
    color: "text-[#E37547]",
    bgColor: "bg-orange-50",
  },
  {
    name: "Contribution Report",
    description: "Summary of all places and businesses added by users",
    icon: MapPin,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    name: "Business Insights",
    description: "Analytics and trends for business listings",
    icon: Building2,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    name: "Monthly Overview",
    description: "Comprehensive monthly performance summary",
    icon: Calendar,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

export default function Reports() {

  const handleDownloadReport = (reportName) => {
    console.log(`Downloading ${reportName}`);
    // Download logic would go here
  };

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900">Reports</h2>
        <p className="text-gray-600">Generate and download detailed analytics reports</p>
      </div>

      {/* Report Stats */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {reportCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="rounded-lg bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{card.title}</p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">
                    {card.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-green-600">
                    {card.change}
                  </p>
                </div>
                <div className={`rounded-full p-3 ${card.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Types */}
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-xl font-bold text-gray-900">Available Reports</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {reportTypes.map((report, index) => {
            const Icon = report.icon;
            return (
              <div
                key={index}
                className={`rounded-lg ${report.bgColor} p-4 transition-all hover:shadow-md`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <Icon className={`h-6 w-6 ${report.color}`} />
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {report.name}
                      </h4>
                      <p className="mt-1 text-sm text-gray-600">
                        {report.description}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownloadReport(report.name)}
                    className="rounded-lg bg-white p-2 shadow-sm transition-colors hover:bg-gray-50"
                    title="Download Report"
                  >
                    <Download className="h-5 w-5 text-gray-700" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Monthly Growth Chart */}
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-gray-900">
            Monthly User Growth
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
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
                dataKey="users"
                stroke="#E37547"
                strokeWidth={2}
                name="Users"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Contributions Chart */}
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-gray-900">
            Monthly Contributions
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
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
              <Bar dataKey="places" fill="#10b981" name="Places" />
              <Bar dataKey="businesses" fill="#8b5cf6" name="Businesses" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Export Options */}
      <div className="rounded-lg bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-xl font-bold text-gray-900">Export Data</h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleDownloadReport("Complete Report - PDF")}
            className="rounded-lg bg-[#E37547] px-6 py-3 font-medium text-white transition-colors hover:bg-[#d16539]"
          >
            <Download className="mr-2 inline-block h-4 w-4" />
            Download PDF
          </button>
          <button
            onClick={() => handleDownloadReport("Complete Report - Excel")}
            className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white transition-colors hover:bg-green-700"
          >
            <Download className="mr-2 inline-block h-4 w-4" />
            Download Excel
          </button>
          <button
            onClick={() => handleDownloadReport("Complete Report - CSV")}
            className="rounded-lg bg-purple-600 px-6 py-3 font-medium text-white transition-colors hover:bg-purple-700"
          >
            <Download className="mr-2 inline-block h-4 w-4" />
            Download CSV
          </button>
        </div>
      </div>
    </div>
  );
}