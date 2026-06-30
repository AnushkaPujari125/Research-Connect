import { MdTrendingUp, MdOpenInNew } from "react-icons/md";

/**
 * TrendingCard — shows a single trending publication item
 */
const TrendingCard = ({ title, authors, citations, journal }) => {
  return (
    <div className="border border-border rounded-xl p-3 hover:bg-gray-50 transition-all duration-200 cursor-pointer group">
      <div className="flex justify-between items-start gap-2">
        <p className="text-sm font-semibold text-textPrimary leading-snug line-clamp-2 flex-1">
          {title}
        </p>
        <MdOpenInNew className="text-gray-400 group-hover:text-primary transition-colors mt-0.5 flex-shrink-0" size={14} />
      </div>
      <p className="text-xs text-textSecondary mt-1">{authors}</p>
      <div className="flex items-center gap-3 mt-2">
        <span className="text-xs text-textSecondary">{journal}</span>
        <span className="flex items-center gap-1 text-xs text-success font-medium">
          <MdTrendingUp size={12} /> {citations} citations
        </span>
      </div>
    </div>
  );
};

export default TrendingCard;
