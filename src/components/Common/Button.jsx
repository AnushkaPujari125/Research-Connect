/**
 * Button — reusable button component
 * variants: primary | secondary | ghost | danger
 */
const Button = ({
  children,
  variant = "secondary",
  className = "",
  onClick,
  icon,
  fullWidth = false,
  size = "md",
  ...rest
}) => {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none";

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-5 py-3 text-base",
  };

  const variants = {
    primary:
      "bg-gradient-to-r from-primary to-indigo text-white hover:opacity-90 hover:-translate-y-px shadow-sm",
    secondary:
      "bg-white border border-border text-textPrimary hover:bg-gray-50 hover:border-gray-300",
    ghost:
      "bg-transparent text-textSecondary hover:bg-gray-100 hover:text-textPrimary",
    danger:
      "bg-danger text-white hover:bg-red-600",
  };

  return (
    <button
      onClick={onClick}
      className={`${base} ${sizes[size]} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {icon && <span className="text-base">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
