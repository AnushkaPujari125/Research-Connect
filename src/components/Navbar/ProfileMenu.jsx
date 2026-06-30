import { useState } from "react";
import { MdKeyboardArrowDown, MdPerson, MdSettings, MdLogout } from "react-icons/md";
import { userProfile } from "../../data/dashboardData";

/**
 * ProfileMenu — navbar profile avatar with dropdown
 */
const ProfileMenu = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-gray-100 transition-all duration-200"
      >
        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-indigo flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
          {userProfile.initials}
        </div>
        <div className="text-left hidden sm:block">
          <p className="text-sm font-semibold text-textPrimary leading-tight">
            {userProfile.name}
          </p>
          <p className="text-xs text-gray-400">{userProfile.role}</p>
        </div>
        <MdKeyboardArrowDown
          size={16}
          className={`text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-border rounded-2xl shadow-lg z-20 overflow-hidden">
            <div className="px-4 py-3 border-b border-border">
              <p className="text-sm font-semibold text-textPrimary">{userProfile.name}</p>
              <p className="text-xs text-textSecondary truncate">{userProfile.email}</p>
            </div>
            <div className="py-1">
              {[
                { icon: MdPerson,   label: "View Profile" },
                { icon: MdSettings, label: "Settings" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-textSecondary hover:bg-gray-50 hover:text-textPrimary transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <Icon size={15} />
                  {label}
                </button>
              ))}
              <div className="border-t border-border my-1" />
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-danger hover:bg-red-50 transition-colors">
                <MdLogout size={15} />
                Logout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProfileMenu;
