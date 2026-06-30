import { MdChevronRight, MdTrendingUp, MdEmojiObjects } from "react-icons/md";
import MetricsCard from "../Cards/MetricsCard";
import TrendingCard from "../Cards/TrendingCard";
import { academicMetrics, trendingPublications, quickActions } from "../../data/dashboardData";

/**
 * QuickActions — right sidebar with metrics, trending, and quick action buttons
 */
const QuickActions = () => {
  const metrics = [
    {
      label: "PUBLICATIONS",
      value: academicMetrics.publications,
      bgClass: "bg-lightBlue",
      labelClass: "text-primary",
      valueClass: "text-textPrimary",
    },
    {
      label: "CITATIONS",
      value: academicMetrics.citations,
      bgClass: "bg-lightGreen",
      labelClass: "text-green-600",
      valueClass: "text-textPrimary",
    },
    {
      label: "H-INDEX",
      value: academicMetrics.hIndex,
      bgClass: "bg-lightPurple",
      labelClass: "text-purple-700",
      valueClass: "text-textPrimary",
    },
    {
      label: "I10-INDEX",
      value: academicMetrics.i10Index,
      bgClass: "bg-lightOrange",
      labelClass: "text-amber-600",
      valueClass: "text-textPrimary",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Academic Metrics */}
      <div className="bg-white border border-border rounded-2xl shadow-sm p-5">
        <h3 className="flex items-center gap-2 text-[11px] font-bold tracking-widest text-textPrimary uppercase mb-4">
          <MdEmojiObjects size={16} className="text-primary" />
          Academic Metrics
        </h3>
        <div className="grid grid-cols-2 gap-2.5">
          {metrics.map((m) => (
            <MetricsCard key={m.label} {...m} />
          ))}
        </div>
      </div>

      {/* Trending Publications */}
      <div className="bg-white border border-border rounded-2xl shadow-sm p-5">
        <h3 className="flex items-center gap-2 text-[11px] font-bold tracking-widest text-textPrimary uppercase mb-4">
          <MdTrendingUp size={16} className="text-primary" />
          Trending Publications
        </h3>
        {trendingPublications.length === 0 ? (
          <p className="text-sm text-gray-400 italic">No trending papers indexed.</p>
        ) : (
          <div className="space-y-3">
            {trendingPublications.map((pub) => (
              <TrendingCard key={pub.id} {...pub} />
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white border border-border rounded-2xl shadow-sm p-5">
        <h3 className="text-[11px] font-bold tracking-widest text-textPrimary uppercase mb-4">
          Quick Actions
        </h3>
        <div className="space-y-2">
          {quickActions.map((action) => (
            <button
              key={action.id}
              className="w-full flex items-center justify-between px-4 py-3 bg-white border border-border rounded-xl text-sm font-semibold text-textPrimary hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 group"
            >
              {action.label}
              <MdChevronRight
                size={18}
                className="text-gray-400 group-hover:text-primary transition-colors"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
