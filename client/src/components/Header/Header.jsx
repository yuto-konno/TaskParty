import { forwardRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import clsx from "clsx";
import Logo from "../Logo/Logo";
import Avatar from "../Avatar/Avatar";
import Button from "../Button/Button";
import { signOut } from "../../utils/auth";
import "./Header.css";
import PropTypes from "prop-types";
import { useContrast } from "../../hooks/useContrast";
import { useLargerText } from "../../hooks/useLargerText";

/**
 * Header component — top navigation bar used across all screens.
 *
 * Props:
 * @param {Array<{label: string, to: string}>} navItems  - navigation links
 * @param {string}  userInitials  - shown in the avatar circle (e.g. "LT")
 * @param {string}  logoHref      - href for the logo (default "/")
 * @param {string}  className     - extra class on the <header>
 * @param {React.ReactNode} rightSlot - replaces the avatar area (e.g. "Accessibility options" link)
 */
const Header = forwardRef(function Header(
  {
    navItems = [],
    userInitials,
    logoHref = "/party",
    className,
    rightSlot,
    ...props
  },
  ref,
) {
  const navigate = useNavigate();
  const { applyContrast } = useContrast();
  const { applyLargerText } = useLargerText();

  const handleSignOut = () => {
    signOut({ applyContrast, applyLargerText });
    navigate("/");
  };

  const logoUrl = logoHref ?? (userInitials ? "/party" : "/");
  return (
    <header ref={ref} className={clsx("header_root", className)} {...props}>
      <div className="header_inner">
        <Logo href={logoUrl} size="md" className="header_logo" />

        {navItems.length > 0 && (
          <nav className="header_nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  clsx("header_navlink", isActive && "header_navlink_active")
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="header_right">
          {rightSlot ?? (
            <>
              {userInitials && (
                <>
                  <Avatar
                    initials={userInitials}
                    size="md"
                    className="header_avatar"
                    aria-label={`User ${userInitials}`}
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="header_signout"
                    onClick={handleSignOut}
                  >
                    Sign out
                  </Button>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
});

Header.propTypes = {
  navItems: PropTypes.array,
  userInitials: PropTypes.string,
  logoHref: PropTypes.string,
  className: PropTypes.string,
  rightSlot: PropTypes.node,
};

export default Header;
