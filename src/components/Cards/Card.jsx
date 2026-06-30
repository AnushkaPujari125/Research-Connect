/**
 * Card — white rounded card with soft shadow and border
 */
const Card = ({ children, className = "", hover = false, padding = "p-5" }) => {
  return (
    <div
      className={`
        bg-white border border-border rounded-2xl shadow-sm
        ${padding}
        ${hover ? "transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 cursor-pointer" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;
