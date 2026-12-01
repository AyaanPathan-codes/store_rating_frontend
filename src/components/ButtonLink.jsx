import { Link } from "react-router-dom";
import { buttonClasses } from "./Button";

export default function ButtonLink({ variant = "primary", size = "md", className = "", ...props }) {
  return <Link {...props} className={buttonClasses(variant, className, size)} />;
}