import { forwardRef } from "react";
import { NavLink } from "react-router-dom";
import clsx from "clsx";
import Logo from "../Logo/Logo";
import Avatar from "../Avatar/Avatar";
import "./Header.css";
import PropTypes from "prop-types";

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
    logoHref = "/",
    className,
    rightSlot,
    ...props
  },
  ref,
) {
  return (
    <header ref={ref} className={clsx("header_root", className)} {...props}>
      <div className='header_inner'>
        {/* Left — logo */}
        <Logo href={logoHref} size='md' className='header_logo' />

        {/* Centre — nav links */}
        {navItems.length > 0 && (
          <nav className='header_nav' aria-label='Main navigation'>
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

        {/* Right — avatar */}
        <div className='header_right'>
          {rightSlot ??
            (userInitials && (
              <Avatar
                initials={userInitials}
                size='md'
                className='header_avatar'
                aria-label={`User ${userInitials}`}
              />
            ))}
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
