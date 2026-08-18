import { forwardRef } from "react";
import clsx from "clsx";
import "./Heading.css";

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
  // Default size maps to tag if not explicitly provided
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

/**
 * Heading.Accent - wrap part of heading text in yellow color
 * Usage: <Heading>Everything is better with a <Heading.Accent>party</Heading.Accent>.</Heading>
 */
Heading.Accent = function HeadingAccent({ children, className, ...props }) {
  return (
    <span className={clsx("hdg_accent", className)} {...props}>
      {children}
    </span>
  );
};

export default Heading;
