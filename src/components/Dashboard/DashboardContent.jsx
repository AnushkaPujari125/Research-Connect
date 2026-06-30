import RecommendationSection from "./RecommendationSection";
import ResearchFeed from "./ResearchFeed";

/**
 * DashboardContent — main center column of the dashboard
 */
const DashboardContent = () => {
  return (
    <main className="flex-1 min-w-0">
      <RecommendationSection />
      <ResearchFeed />
    </main>
  );
};

export default DashboardContent;
