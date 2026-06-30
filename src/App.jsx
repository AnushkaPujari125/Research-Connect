import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";

// Placeholder page for all other nav routes
const ComingSoon = ({ title }) => (
  <div className="flex-1 flex flex-col items-center justify-center text-center py-20">
    <div className="text-5xl mb-4">🚧</div>
    <h2 className="text-xl font-bold text-textPrimary mb-2">{title}</h2>
    <p className="text-textSecondary text-sm">This page is under construction.</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="discovery"      element={<ComingSoon title="Discovery Feed" />} />
          <Route path="profile"        element={<ComingSoon title="Profile" />} />
          <Route path="publications"   element={<ComingSoon title="Publications" />} />
          <Route path="projects"       element={<ComingSoon title="Projects" />} />
          <Route path="collaborations" element={<ComingSoon title="Collaborations" />} />
          <Route path="messages"       element={<ComingSoon title="Messages" />} />
          <Route path="notifications"  element={<ComingSoon title="Notifications" />} />
          <Route path="bookmarks"      element={<ComingSoon title="Bookmarks" />} />
          <Route path="following"      element={<ComingSoon title="Following" />} />
          <Route path="followers"      element={<ComingSoon title="Followers" />} />
          <Route path="settings"       element={<ComingSoon title="Settings" />} />
          <Route path="*"              element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
