import { forwardRef } from "react";
import clsx from "clsx";
import "./Text.css";
import PropTypes from "prop-types";

/**
 * Text component - Body copy, descriptions, helper text, small labels
 *
 * @param {string} as - HTML tag: 'p'|'span'|'li'|'label'|'div' (default: 'p')
 * @param {string} size - 'xs'|'sm'|'md'|'lg' (default: 'md')
 * @param {string} variant - 'default'|'muted'|'accent'|'error'|'success' (default: 'default')
 * @param {boolean} bold
 * @param {string} className
 * @param {React.ReactNode} children
 */
const Text = forwardRef(function Text(
  {
    as: Tag = "p",
    size = "md",
    variant = "default",
    bold = false,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={clsx(
        "txt_base",
        `txt_${size}`,
        `txt_${variant}`,
        bold && "txt_bold",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
});

Text.propTypes = {
  as: PropTypes.oneOf(["p", "span", "li", "label", "div"]),
  size: PropTypes.oneOf(["xs", "sm", "md", "lg"]),
  variant: PropTypes.oneOf(["default", "muted", "accent", "error", "success"]),
  bold: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default Text;
