import { NavLink } from "react-router-dom";
import logo from "../../assets/companylogo.png";

import {
  LayoutDashboard,
  Users,
  CalendarDays,
  FileText,
  BriefcaseBusiness,
  Settings,
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* LOGO */}
      <div className="sidebar-logo">
        <img
          src={logo}
          alt="Company Logo"
        />
      </div>

      {/* MENU */}
      <nav className="sidebar-menu">

        {/* DASHBOARD */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive
              ? "sidebar-item active"
              : "sidebar-item"
          }
        >
          <LayoutDashboard size={22} />
          <span>Dashboard</span>
        </NavLink>

        {/* EMPLOYEES */}
        <NavLink
          to="/employees"
          className={({ isActive }) =>
            isActive
              ? "sidebar-item active"
              : "sidebar-item"
          }
        >
          <Users size={22} />
          <span>Employees</span>
        </NavLink>

        {/* LEAVE MANAGEMENT */}
        <NavLink
          to="/leave-management"
          className={({ isActive }) =>
            isActive
              ? "sidebar-item active"
              : "sidebar-item"
          }
        >
          <FileText size={22} />
          <span>Leave Management</span>
        </NavLink>

        {/* PROJECTS */}
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive
              ? "sidebar-item active"
              : "sidebar-item"
          }
        >
          <BriefcaseBusiness size={22} />
          <span>Projects</span>
        </NavLink>

        {/* SETTINGS */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive
              ? "sidebar-item active"
              : "sidebar-item"
          }
        >
          <Settings size={22} />
          <span>Settings</span>
        </NavLink>

      </nav>

    </aside>
  );
}

export default Sidebar;