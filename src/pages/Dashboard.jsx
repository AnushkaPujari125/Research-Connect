import DashboardContent from "../components/Dashboard/DashboardContent";
import QuickActions from "../components/Dashboard/QuickActions";

/**
 * Dashboard page — composes main content + right sidebar
 */
const Dashboard = () => {
  return (
    <>
      {/* Center content */}
      <DashboardContent />

      {/* Right sidebar — hidden on small screens */}
      <aside className="hidden xl:block w-72 flex-shrink-0">
        <QuickActions />
      </aside>
    </>
  );
};

export default Dashboard;
