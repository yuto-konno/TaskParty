import { useEffect, useRef, useState } from "react";
import { IconButton, Icon } from "../../../../components";
import "./KebabMenu.css";

const KebabMenu = ({
  items = [],
  ariaLabel = "Options",
  className = "",
  onOpenChange,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    onOpenChange?.(menuOpen);
    if (!menuOpen) return;
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, onOpenChange]);

  return (
    <div
      className={className ? `kbb_menu ${className}` : "kbb_menu"}
      ref={menuRef}
    >
      <IconButton
        variant="outlined"
        shape="square"
        aria-label={ariaLabel}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <Icon name="dots" />
      </IconButton>
      {menuOpen && (
        <ul className="kbb_menu_list">
          {items.map((item, index) => (
            <li key={index}>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  item.onClick?.();
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default KebabMenu;
