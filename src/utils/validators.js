// Same rules as the backend (zod). The server still re-checks everything -
// these exist so the user gets instant feedback without a round trip.
export const rules = {
  name: (v) => {
    const n = v.trim().length;
    if (n < 20) return "Name must be at least 20 characters";
    if (n > 60) return "Name must be at most 60 characters";
    return "";
  },
    // stores: any name up to 100 characters (the 20-60 rule is for people's names)
  storeName: (v) => {
    const n = v.trim().length;
    if (n < 1) return "Store name is required";
    if (n > 100) return "Store name must be at most 100 characters";
    return "";
  },
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Enter a valid email address"),
  address: (v) => {
    if (!v.trim()) return "Address is required";
    if (v.trim().length > 400) return "Address must be at most 400 characters";
    return "";
  },
  password: (v) => {
    if (v.length < 8 || v.length > 16) return "Password must be 8-16 characters";
    if (!/[A-Z]/.test(v)) return "Password needs at least one uppercase letter";
    if (!/[^A-Za-z0-9]/.test(v)) return "Password needs at least one special character";
    return "";
  },
};

// validate(values, ["name", "email"]) -> { name: "...", email: "..." } (empty object = all good)
export function validate(values, fields) {
  const errors = {};
  for (const f of fields) {
    const msg = rules[f](values[f] ?? "");
    if (msg) errors[f] = msg;
  }
  return errors;
}