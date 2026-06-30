import { MdMenuBook } from "react-icons/md";

/**
 * ResearchFeed — personalized research paper feed with empty state
 */
const ResearchFeed = () => {
  // Future: replace with actual feed items
  const feedItems = [];

  return (
    <section>
      {/* Section header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
          <MdMenuBook className="text-primary" size={20} />
          Personalized Research Feed
        </h2>
      </div>

      {feedItems.length === 0 ? (
        /* Empty state card */
        <div className="bg-white border border-border rounded-2xl shadow-sm flex flex-col items-center justify-center py-16 px-6 text-center min-h-[240px]">
          {/* Open book SVG illustration */}
          <svg
            width="60"
            height="52"
            viewBox="0 0 60 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mb-5"
          >
            <path
              d="M30 10 C20 6, 6 8, 4 10 L4 44 C6 42, 20 40, 30 44 C40 40, 54 42, 56 44 L56 10 C54 8, 40 6, 30 10Z"
              stroke="#CBD5E1"
              strokeWidth="2.5"
              fill="none"
              strokeLinejoin="round"
            />
            <line x1="30" y1="10" x2="30" y2="44" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="10" y1="16" x2="26" y2="14" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="10" y1="22" x2="26" y2="20" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="10" y1="28" x2="26" y2="26" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="34" y1="14" x2="50" y2="16" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="34" y1="20" x2="50" y2="22" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="34" y1="26" x2="50" y2="28" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>

          <h3 className="text-[15px] font-semibold text-textSecondary mb-2">
            No suggestions yet
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
            Try adding keywords or connecting your Google Scholar ID to get personalized paper updates.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {feedItems.map((item) => (
            <div key={item.id} className="bg-white border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300">
              <p className="font-semibold text-textPrimary">{item.title}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ResearchFeed;
