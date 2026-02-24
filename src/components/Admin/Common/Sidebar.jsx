import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
//import { RiCoupon2Line } from "react-icons/ri";
import * as RIcons from "react-icons/ri";

/*import {
  LayoutDashboard,
  Users,
  BookOpen,
  FolderKanban,
  CreditCard,
  BarChart3,
  Settings,
  Menu,
  X,
} from "lucide-react";*/
import * as Icons from "lucide-react";
import API from "../../../api";

/*
const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "User Management", path: "/admin/users", icon: Users },
  { name: "Courses & Content", path: "/admin/courses", icon: BookOpen },
  { name: "Projects & Tasks", path: "/admin/projects", icon: FolderKanban },
  { name: "Payments & Finance", path: "/admin/payments", icon: CreditCard },
  { name: "Reports & Analytics", path: "/admin/reports", icon: BarChart3 },
];
*/
let sessData;
if(sessionStorage.length > 0) {
  sessData = JSON.parse(sessionStorage.userData);
}
//console.log('admin sidebar sessData',sessData.role_id);

function Sidebar({ mobileOpen, onClose }) {

  const [menuItems, setMenuItems] = useState([]);
  useEffect(() => {
      async function fetchRoleAccess() {
          const roleAccessData = await API.post("/auth/role-access", {role_id: sessData.role_id});
          const filteredRoles = roleAccessData.data.data.filter((r) => r.menus.status === 1)
          setMenuItems(filteredRoles);
      }
      fetchRoleAccess();
  }, []);

  const getIcon = (iconName) => {
    //console.log('iconName',iconName)
    let Icon = (iconName === 'RiCoupon2Line') ? RIcons[iconName] : Icons[iconName];
    return Icon ? Icon : Icons.HelpCircle; // fallback icon
  };

  const X = getIcon('X');
  const Settings = getIcon('Settings');

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 w-64 h-full bg-white border-r p-4 
          transform transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static
          flex flex-col
        `}
        role="navigation"
        aria-label="Admin sidebar"
      >
        {/* Mobile Close */}
        <div className="md:hidden flex justify-end mb-4">
          <button
            onClick={onClose}
            className="p-2 rounded hover:bg-gray-100"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* Logo */}
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="bg-orange-600 text-white w-10 h-10 flex items-center justify-center rounded-lg font-bold">
            B
          </div>
          <div>
            <h1 className="font-bold text-lg text-gray-800 leading-none">BuildUp</h1>
            <p className="text-xs text-gray-500 mt-0.5">Bootcamp Admin</p>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = getIcon(item.menus.icon);
            //console.log('Icon',Icon)
            return (
              <NavLink
                key={item.menus.id}
                to={item.menus.path}
                onClick={() => onClose()} 
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2 text-sm rounded-lg transition-colors ${
                    isActive
                      ? "bg-orange-50 text-orange-600 font-semibold"
                      : "text-gray-700 hover:bg-gray-50"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className="w-5 h-5 shrink-0" />
                    

                    <span className="truncate">{item.menus.name}</span>
                    {isActive && (
                      <span className="ml-auto w-2 h-2 bg-orange-500 rounded-full inline-block"></span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Admin Profile }
        <div className="mt-auto pt-4 border-t border-gray-100 px-2">
          <div className="flex items-center justify-between cursor-pointer py-2 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 min-w-[36px] rounded-full bg-gray-200 text-gray-700 flex items-center justify-center font-medium text-base">
                A
              </div>
              <div className="truncate">
                <p className="text-sm font-medium text-gray-800 leading-none">Admin</p>
                <p className="text-xs text-gray-500 mt-0.5 truncate">System Administrator</p>
              </div>
            </div>
            <Settings className="w-5 h-5 text-gray-500 hover:text-gray-700 transition-colors shrink-0" />
          </div>
        </div> */}
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={onClose}
        />
      )}
    </>
  );
}

export default Sidebar;
