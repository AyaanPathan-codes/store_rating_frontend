import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// one-time success message passed through navigate("/x", { state: { flash: "Saved" } })
export default function useFlash() {
  const location = useLocation();
  const navigate = useNavigate();
  const [flash] = useState(location.state?.flash || "");

  useEffect(() => {
    if (location.state?.flash) navigate(location.pathname, { replace: true, state: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return flash;
}