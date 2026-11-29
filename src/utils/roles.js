export const homeFor = (role) =>
  ({ ADMIN: "/admin", USER: "/stores", OWNER: "/owner" })[role] || "/login";

export const roleLabel = (role) =>
  ({ ADMIN: "Admin", USER: "User", OWNER: "Store owner" })[role] || role;