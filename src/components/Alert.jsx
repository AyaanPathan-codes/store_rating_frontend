export default function Alert({ type = "error", children }) {
  if (!children) return null;
  const style =
    type === "error"
      ? "border-red-200 bg-red-50 text-red-800"
      : "border-lime-300 bg-lime-100 text-lime-950";
  return (
    <div role={type === "error" ? "alert" : "status"} className={`rounded-[10px] border px-3 py-2 text-sm ${style}`}>
      {children}
    </div>
  );
}