import { MdAdd, MdLogout } from "react-icons/md";
import SidebarItem from "./SidebarItem";
import Button from "../Common/Button";
import { navItems } from "../../data/dashboardData";

/**
 * Sidebar — fixed left navigation panel
 */
const Sidebar = ({ mobileOpen, onCloseMobile }) => {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full w-60 bg-white border-r border-border
          flex flex-col z-50 transition-transform duration-300
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="px-5 py-5 border-b border-border flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-indigo flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              R
            </div>
            <div className="leading-none">
              <p className="text-sm font-bold text-textPrimary">ResearchConnect</p>
              <p className="text-[9px] text-gray-400 tracking-[1.5px] font-medium mt-1">
                CONNECT • COLLABORATE
              </p>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-3 space-y-0.5">
          {navItems.map((item) => (
            <SidebarItem key={item.id} item={item} />
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="px-4 py-4 border-t border-border flex-shrink-0 space-y-2">
          <Button
            variant="primary"
            fullWidth
            icon={<MdAdd size={16} />}
            className="rounded-xl text-sm"
          >
            Upload Publication
          </Button>
          <button className="flex items-center gap-2 text-gray-400 hover:text-danger transition-colors duration-200 text-sm font-medium px-1 py-1">
            <MdLogout size={16} />
            Logout Session
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
