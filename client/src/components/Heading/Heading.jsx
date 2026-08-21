import { forwardRef } from "react";
import clsx from "clsx";
import "./Heading.css";
import PropTypes from "prop-types";

/**
 * Heading component - Page and section titles
 *
 * @param {string} as - HTML tag to render: 'h1'|'h2'|'h3'|'h4'|'h5'|'h6' (default: 'h1')
 * @param {string} size - 'xl'|'lg'|'md'|'sm' (default: matches tag)
 * @param {string} variant - 'default' | 'highlight' (yellow accent on part of text)
 * @param {string} className
 * @param {React.ReactNode} children
 */
const Heading = forwardRef(function Heading(
  { as: Tag = "h1", size, variant = "default", className, children, ...props },
  ref,
) {
  const sizeMap = {
    h1: "xl",
    h2: "lg",
    h3: "md",
    h4: "sm",
    h5: "sm",
    h6: "sm",
  };
  const resolvedSize = size || sizeMap[Tag] || "md";

  return (
    <Tag
      ref={ref}
      className={clsx(
        "hdg_base",
        `hdg_${resolvedSize}`,
        variant === "highlight" && "hdg_highlight",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
});

Heading.propTypes = {
  as: PropTypes.oneOf(["h1", "h2", "h3", "h4", "h5", "h6"]),
  size: PropTypes.oneOf(["xl", "lg", "md", "sm"]),
  variant: PropTypes.oneOf(["default", "highlight"]),
  className: PropTypes.string,
  children: PropTypes.node,
};

export default Heading;
