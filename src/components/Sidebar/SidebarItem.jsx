import { NavLink } from "react-router-dom";
import {
  MdDashboard, MdExplore, MdPerson, MdMenuBook, MdAssignment,
  MdGroups, MdChat, MdNotifications, MdBookmark, MdPersonAdd,
  MdPeople, MdSettings,
} from "react-icons/md";

// Icon map
const ICON_MAP = {
  MdDashboard, MdExplore, MdPerson, MdMenuBook, MdAssignment,
  MdGroups, MdChat, MdNotifications, MdBookmark, MdPersonAdd,
  MdPeople, MdSettings,
};

/**
 * SidebarItem — individual nav link in the sidebar
 */
const SidebarItem = ({ item, collapsed = false }) => {
  const Icon = ICON_MAP[item.icon] || MdDashboard;

  return (
    <NavLink
      to={item.path}
      end={item.path === "/"}
      className={({ isActive }) =>
        `flex items-center justify-between px-5 py-2.5 mx-2 rounded-xl transition-all duration-200 group
         ${isActive
           ? "bg-lightBlue text-primary font-semibold"
           : "text-textSecondary hover:bg-gray-100 hover:text-primary font-medium"
         }`
      }
    >
      <div className="flex items-center gap-3">
        <Icon size={18} className="flex-shrink-0" />
        {!collapsed && (
          <span className="text-[13.5px] whitespace-nowrap">{item.label}</span>
        )}
      </div>
      {!collapsed && item.badge && (
        <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center leading-tight">
          {item.badge}
        </span>
      )}
    </NavLink>
  );
};

export default SidebarItem;
