import { useState } from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";
import { Outlet } from "react-router-dom";

/**
 * DashboardLayout — wraps the whole app shell:
 *   fixed sidebar + sticky navbar + scrollable main + outlet
 */
const DashboardLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-pageBg">
      {/* Fixed sidebar */}
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      {/* Main area shifted right on lg+ */}
      <div className="flex-1 flex flex-col lg:ml-60 min-w-0">
        <Navbar onMenuToggle={() => setMobileOpen((p) => !p)} />

        {/* Page content */}
        <div className="flex flex-1 gap-6 p-5 sm:p-7 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
