import { forwardRef } from "react";
import clsx from "clsx";
import "./Badge.css";
import PropTypes from "prop-types";

/**
 * Badge component - Highlighted label (LV, XP, Member, Invited, Party leader)
 *
 * @param {string} variant - 'level' | 'xp' | 'member' | 'invited' | 'leader' | 'outline' (default: 'level')
 * @param {string} size - 'sm' | 'md' (default: 'md')
 * @param {string} className
 * @param {React.ReactNode} children
 */
const Badge = forwardRef(function Badge(
  { variant = "level", size = "md", className, children, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={clsx(
        "badge_base",
        `badge_${variant}`,
        `badge_${size}`,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
});

Badge.propTypes = {
  variant: PropTypes.oneOf([
    "level",
    "xp",
    "member",
    "invited",
    "leader",
    "outline",
  ]),
  size: PropTypes.oneOf(["sm", "md"]),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default Badge;
