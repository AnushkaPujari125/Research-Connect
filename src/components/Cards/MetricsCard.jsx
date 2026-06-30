/**
 * MetricsCard — displays a single academic metric (publications, citations, etc.)
 */
const MetricsCard = ({ label, value, bgClass, labelClass, valueClass }) => {
  return (
    <div className={`${bgClass} rounded-xl p-4`}>
      <p className={`text-[10px] font-bold tracking-widest mb-2 ${labelClass}`}>
        {label}
      </p>
      <p className={`text-3xl font-bold leading-none ${valueClass}`}>{value}</p>
    </div>
  );
};

export default MetricsCard;
