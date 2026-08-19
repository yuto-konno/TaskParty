import { forwardRef } from "react";
import clsx from "clsx";
import "./Link.css";

/**
 * Link component - Navigation link with yellow style, underline / icon
 *
 * @param {string} href - URL (renders <a>); if omitted renders <button>
 * @param {boolean} external - add target="_blank" + rel attrs
 * @param {boolean} showArrow - append → arrow icon (default: false)
 * @param {string} variant - 'default' | 'subtle' (default: 'default')
 * @param {string} className
 * @param {React.ReactNode} children
 */
const Link = forwardRef(function Link(
  {
    href,
    external = false,
    showArrow = false,
    variant = "default",
    className,
    children,
    onClick,
    ...props
  },
  ref,
) {
  const extraProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  const inner = (
    <>
      {children}
      {showArrow && (
        <span className='link_arrow' aria-hidden='true'>
          {" "}
          →
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        onClick={onClick}
        className={clsx("link_base", `link_${variant}`, className)}
        {...extraProps}
        {...props}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type='button'
      onClick={onClick}
      className={clsx("link_base", `link_${variant}`, "link_btn", className)}
      {...props}
    >
      {inner}
    </button>
  );
});

export default Link;
