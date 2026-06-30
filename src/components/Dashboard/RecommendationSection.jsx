import { MdAutoAwesome, MdPersonAdd } from "react-icons/md";
import { recommendedColleagues } from "../../data/dashboardData";

/**
 * RecommendationSection — shows recommended colleague cards
 */
const RecommendationSection = () => {
  return (
    <section className="mb-7">
      {/* Section header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-textPrimary">
          <MdAutoAwesome className="text-orange" size={20} />
          Recommended Colleagues
        </h2>
        <span className="text-xs text-gray-400">Based on shared research fields</span>
      </div>

      {/* Colleague cards — horizontal scroll on mobile */}
      {recommendedColleagues.length === 0 ? (
        <p className="text-sm text-textSecondary italic">No recommendations yet.</p>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {recommendedColleagues.map((person) => (
            <div
              key={person.id}
              className="bg-white border border-border rounded-2xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex-shrink-0 w-52"
            >
              {/* Avatar */}
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-3 ${person.color}`}>
                {person.initials}
              </div>
              <p className="text-sm font-semibold text-textPrimary leading-tight">{person.name}</p>
              <p className="text-xs text-textSecondary mt-0.5">{person.role}</p>
              <p className="text-xs text-gray-400 mt-0.5">{person.institution}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mt-2.5 mb-3">
                {person.fields.map((f) => (
                  <span key={f} className="text-[10px] bg-lightBlue text-primary font-medium px-2 py-0.5 rounded-full">
                    {f}
                  </span>
                ))}
              </div>

              {/* Connect button */}
              <button className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-primary border border-primary rounded-lg py-1.5 hover:bg-lightBlue transition-all duration-200">
                <MdPersonAdd size={13} />
                Connect
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default RecommendationSection;
