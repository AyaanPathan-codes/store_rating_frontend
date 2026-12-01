import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { homeFor } from "./utils/roles";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Spinner from "./components/Spinner";
import AddStore from "./pages/AddStore";
import AddUser from "./pages/AddUser";
import AdminDashboard from "./pages/AdminDashboard";
import AdminStores from "./pages/AdminStores";
import AdminUsers from "./pages/AdminUsers";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Signup from "./pages/Signup";
import OwnerDashboard from "./pages/OwnerDashboard";
import UserStores from "./pages/UserStores";

// "/" sends you to your own home (or to login)
function RootRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  return <Navigate to={user ? homeFor(user.role) : "/login"} replace />;
}

// login/signup are pointless when already logged in
function PublicOnly({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  return user ? <Navigate to={homeFor(user.role)} replace /> : children;
}

// one wrapper per role: auth check + navbar
const area = (roles) => (
  <ProtectedRoute roles={roles}>
    <Layout />
  </ProtectedRoute>
);

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
      <Route path="/signup" element={<PublicOnly><Signup /></PublicOnly>} />

      <Route element={area(["ADMIN"])}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/users/new" element={<AddUser />} />
        <Route path="/admin/stores" element={<AdminStores />} />
        <Route path="/admin/stores/new" element={<AddStore />} />
      </Route>
      <Route element={area(["USER"])}>
<Route path="/stores" element={<UserStores />} />
      
      </Route>
      <Route element={area(["OWNER"])}>
    
<Route path="/owner" element={<OwnerDashboard />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}