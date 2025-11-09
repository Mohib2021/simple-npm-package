import React from "react";
import "../index.css";
function Button({
  children,
  style,
  onClick,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
}) {
  return (
    <button onClick={onClick} className="rc-btn" style={style}>
      {children}
    </button>
  );
}

export default Button;
