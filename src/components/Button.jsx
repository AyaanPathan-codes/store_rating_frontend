const styles = {
  primary: "bg-lime-950 text-white hover:bg-lime-900",
  lime: "bg-lime-300 text-lime-950 hover:bg-lime-400",
  soft: "bg-lime-100 text-lime-950 hover:bg-lime-200",
  ghost: "border border-edge bg-white text-lime-950 hover:bg-lime-50",
  danger: "bg-red-700 text-white hover:bg-red-800",
};

const sizes = {
  md: "h-10 px-4 text-sm",
  sm: "h-8 px-3.5 text-[13px]",
};

// shared by <Button> and <ButtonLink> so links can look like buttons
export const buttonClasses = (variant = "primary", extra = "", size = "md") =>
  `inline-flex items-center justify-center whitespace-nowrap rounded-[10px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${sizes[size]} ${styles[variant]} ${extra}`;

export default function Button({ variant = "primary", size = "md", loading = false, className = "", children, ...props }) {
  return (
    <button {...props} disabled={loading || props.disabled} className={buttonClasses(variant, className, size)}>
      {loading ? "Please wait..." : children}
    </button>
  );
}