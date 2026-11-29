import { useAuth } from "../context/AuthContext";

// temporary page for the user and owner screens we build in the next steps
export default function ComingSoon({ title }) {
  const { user } = useAuth();
  return (
    <>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-muted">Signed in as {user.name}. This screen is built in the next step.</p>
    </>
  );
}