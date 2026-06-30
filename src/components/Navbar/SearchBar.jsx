import { MdSearch } from "react-icons/md";

/**
 * SearchBar — navbar search input
 */
const SearchBar = () => {
  return (
    <div className="relative flex-1 max-w-md">
      <MdSearch
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
      />
      <input
        type="text"
        placeholder="Search researchers, publications, keywords..."
        className="
          w-full pl-10 pr-4 py-2.5 text-sm text-textSecondary
          bg-pageBg border border-border rounded-xl
          outline-none focus:border-primary focus:bg-white
          transition-all duration-200 placeholder:text-gray-400
        "
      />
    </div>
  );
};

export default SearchBar;
