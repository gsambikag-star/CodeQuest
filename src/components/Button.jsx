
import { Link } from "react-router-dom";
import "./Button.css";

function Button({
  children,
  to,
  variant = "primary",
  onClick,
  type = "button"
}) {
  const buttonClass = `cq-button ${variant}`;

  if (to) {
    return (
      <Link to={to} className={buttonClass} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
