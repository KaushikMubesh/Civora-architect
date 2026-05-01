const variants = {
  primary:
    "bg-gradient-to-r from-gold via-yellow-300 to-gold text-slate-950 shadow-glow hover:scale-[1.02]",
  secondary:
    "border border-white/15 bg-white/5 text-white backdrop-blur hover:border-azure/50 hover:bg-white/10",
};

const Button = ({
  as = "a",
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const Component = as;
  const linkProps = Component === "a" && href ? { href } : {};

  return (
    <Component
      className={`inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold transition duration-300 ${variants[variant]} ${className}`}
      {...linkProps}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;
