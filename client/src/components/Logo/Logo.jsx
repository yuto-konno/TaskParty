import { forwardRef } from "react";
import clsx from "clsx";
import "./Logo.css";
import PropTypes from "prop-types";

/**
 * Logo component - "TaskParty" brand mark
 *
 * @param {string} size - 'sm' | 'md' | 'lg' (default: 'md')
 * @param {string} href - if provided, wraps in an anchor tag
 * @param {string} className
 */
const Logo = forwardRef(function Logo(
  { size = "md", href, className, ...props },
  ref,
) {
  const content = (
    <>
      <span className="logo_task">Task</span>
      <span className="logo_party">Party</span>
    </>
  );
  if (href) {
    return (
      <a
        ref={ref}
        className={clsx("logo_base", `logo_${size}`, className)}
        aria-label="TaskParty home"
        href={href}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <span
      ref={ref}
      className={clsx("logo_base", `logo_${size}`, className)}
      {...props}
    >
      {content}
    </span>
  );
});

Logo.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  href: PropTypes.string,
  className: PropTypes.string,
};
export default Logo;
