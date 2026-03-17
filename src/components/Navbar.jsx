import { LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate =useNavigate();
  
  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-end gap-4 bg-[#E37547] px-6 py-4 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2">
          <User className="h-5 w-5 text-gray-700" />
          <span className="font-medium text-gray-700">Admin</span>
        </div>
        
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-red-600 transition-colors hover:bg-red-100"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      
      </div>
    </nav>
  );
}
