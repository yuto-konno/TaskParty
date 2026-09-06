import { forwardRef } from "react";
import clsx from "clsx";
import "./Avatar.css";
import PropTypes from "prop-types";

/**
 * Avatar component - Avatar showing initials or overflow count (+2, +3)
 *
 * @param {string} initials   - 1-2 character initials (e.g. "LT", "PR")
 * @param {number} overflow   - show "+N" instead of initials (e.g. 2 → "+2")
 * @param {string} size       - 'sm' | 'md' | 'lg' (default: 'md')
 * @param {string} aria-label
 * @param {string} className
 */


const Avatar = forwardRef(function Avatar(
  {
    initials,
    overflow,
    size = "md",
    className,
    "aria-label": ariaLabel,
    style,
    ...props
  },
  ref,
) {
  const isOverflow = overflow != null && overflow > 0;


  return (
    <span
      ref={ref}
      role='img'
      aria-label={ariaLabel || (isOverflow ? `+${overflow} more` : initials)}
      className={clsx(
        "avatar_base",
        `avatar_${size}`,
        isOverflow && "avatar_overflow",
        className,
      )}
      
      {...props}
    >
      {isOverflow ? `+${overflow}` : initials}
    </span>
  );
});

Avatar.propTypes = {
  initials: PropTypes.string,
  overflow: PropTypes.number,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
  "aria-label": PropTypes.string,
  props: PropTypes.object,
};

export default Avatar;
