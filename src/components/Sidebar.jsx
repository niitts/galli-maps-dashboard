import { LayoutDashboard, MapPin, Users, ListChecks, FileText } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Map", path: "/map", icon: MapPin },
    { name: "User Analytics", path: "/user-analytics", icon: Users },
    { name: "Contributions", path: "/contributions", icon: ListChecks },
  
    { name: "Reports", path: "/reports", icon: FileText },
    
  ];

  return (
    <aside className="flex w-64 flex-col bg-gray-800 text-white">
      <div className="flex items-center gap-3 p-6">

  <img
    src={logo}
    alt="Logo"
    className="h-12 w-12 object-contain"
  />

  <h1 className="text-xl font-bold">
    Galli Maps
  </h1>

</div>
      <nav className="flex-1 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.path);

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`mb-1 flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
                isActive
                  ? "bg-[#E37547] text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}