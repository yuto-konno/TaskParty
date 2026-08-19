import { forwardRef } from "react";
import clsx from "clsx";
import "./Avatar.css";

/**
 * Avatar component - Avatar showing initials or overflow count (+2, +3)
 *
 * @param {string} initials   - 1-2 character initials (e.g. "LT", "PR")
 * @param {number} overflow   - show "+N" instead of initials (e.g. 2 → "+2")
 * @param {string} size       - 'sm' | 'md' | 'lg' (default: 'md')
 * @param {number} colorIndex - 0-4, picks from the preset palette
 * @param {string} aria-label
 * @param {string} className
 */
const PALETTE = [
  "#7b5ea7", // purple
  "#3d9e8c", // teal
  "#5b7be8", // blue
  "#e07b39", // orange
  "#8c5bbd", // violet
];

const Avatar = forwardRef(function Avatar(
  {
    initials,
    overflow,
    size = "md",
    colorIndex,
    className,
    "aria-label": ariaLabel,
    style,
    ...props
  },
  ref,
) {
  const isOverflow = overflow != null && overflow > 0;

  const paletteIdx =
    colorIndex != null
      ? Number(colorIndex) % PALETTE.length
      : initials
        ? initials.charCodeAt(0) % PALETTE.length
        : 0;

  const bgColor = isOverflow ? undefined : PALETTE[paletteIdx];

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
      style={bgColor ? { backgroundColor: bgColor, ...style } : style}
      {...props}
    >
      {isOverflow ? `+${overflow}` : initials}
    </span>
  );
});

export default Avatar;
