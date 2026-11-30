const styles = {
  primary: "bg-lime-950 text-white hover:bg-lime-900",
  lime: "bg-lime-300 text-lime-950 hover:bg-lime-400",
  ghost: "border border-edge bg-white text-lime-950 hover:bg-lime-50",
  danger: "bg-red-700 text-white hover:bg-red-800",
};

// shared by <Button> and <ButtonLink> so links can look like buttons
export const buttonClasses = (variant = "primary", extra = "") =>
  `inline-flex h-10 items-center justify-center rounded-[10px] px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${extra}`;

export default function Button({ variant = "primary", loading = false, className = "", children, ...props }) {
  return (
    <button {...props} disabled={loading || props.disabled} className={buttonClasses(variant, className)}>
      {loading ? "Please wait..." : children}
    </button>
  );
}