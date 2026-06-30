import { MdChat, MdNotifications, MdMenu } from "react-icons/md";
import SearchBar from "./SearchBar";
import ProfileMenu from "./ProfileMenu";

/**
 * Navbar — sticky top navigation bar
 */
const Navbar = ({ onMenuToggle }) => {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-border px-4 sm:px-7 h-16 flex items-center gap-4">
      {/* Mobile hamburger */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-2 rounded-xl hover:bg-gray-100 text-textSecondary transition-colors"
      >
        <MdMenu size={22} />
      </button>

      {/* Search bar */}
      <SearchBar />

      {/* Right actions */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Messages icon */}
        <button className="relative w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-textSecondary hover:bg-lightBlue hover:text-primary transition-all duration-200">
          <MdChat size={18} />
          <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[9px] font-bold px-1 py-px rounded-full min-w-[16px] text-center leading-tight">
            5
          </span>
        </button>

        {/* Notifications icon */}
        <button className="relative w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-textSecondary hover:bg-lightBlue hover:text-primary transition-all duration-200">
          <MdNotifications size={18} />
          <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[9px] font-bold px-1 py-px rounded-full min-w-[16px] text-center leading-tight">
            3
          </span>
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-border" />

        {/* Profile */}
        <ProfileMenu />
      </div>
    </header>
  );
};

export default Navbar;
