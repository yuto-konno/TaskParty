import { forwardRef } from "react";
import clsx from "clsx";
import "./Icon.css";
import PropTypes from "prop-types";

/**
 * Icon component - Inline SVG icon wrapper
 *
 * Ships with a set of built-in icons used across the app.
 * You can also pass children to render a custom SVG.
 *
 * Built-in icon names:
 *   'plus' | 'minus' | 'close' | 'check' | 'chevron-down' | 'chevron-right' |
 *   'dots' | 'eye' | 'eye-off' | 'calendar' | 'copy' | 'refresh' | 'arrow-right' |
 *   'warning' | 'info'
 *
 * @param {string} name - built-in icon name
 * @param {string} size - 'xs'|'sm'|'md'|'lg' (default: 'md')
 * @param {string} color - CSS color value; overrides variant
 * @param {string} className
 * @param {string} aria-label - set when icon is meaningful (not decorative)
 * @param {React.ReactNode} children - custom SVG path/content (when name not used)
 */

const ICONS = {
  plus: (
    <path
      d='M12 5v14M5 12h14'
      stroke='currentColor'
      strokeWidth='2.5'
      strokeLinecap='round'
    />
  ),
  minus: (
    <path
      d='M5 12h14'
      stroke='currentColor'
      strokeWidth='2.5'
      strokeLinecap='round'
    />
  ),
  close: (
    <path
      d='M6 6l12 12M18 6L6 18'
      stroke='currentColor'
      strokeWidth='2.5'
      strokeLinecap='round'
    />
  ),
  check: (
    <path
      d='M5 13l4 4L19 7'
      stroke='currentColor'
      strokeWidth='2.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  ),
  "chevron-down": (
    <path
      d='M6 9l6 6 6-6'
      stroke='currentColor'
      strokeWidth='2.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  ),
  "chevron-right": (
    <path
      d='M9 6l6 6-6 6'
      stroke='currentColor'
      strokeWidth='2.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  ),
  dots: (
    <>
      <circle cx='5' cy='12' r='1.5' fill='currentColor' />
      <circle cx='12' cy='12' r='1.5' fill='currentColor' />
      <circle cx='19' cy='12' r='1.5' fill='currentColor' />
    </>
  ),
  eye: (
    <>
      <path
        d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <circle cx='12' cy='12' r='3' stroke='currentColor' strokeWidth='2' />
    </>
  ),
  "eye-off": (
    <>
      <path
        d='M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <line
        x1='1'
        y1='1'
        x2='23'
        y2='23'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
    </>
  ),
  calendar: (
    <>
      <rect
        x='3'
        y='4'
        width='18'
        height='18'
        rx='2'
        ry='2'
        stroke='currentColor'
        strokeWidth='2'
        fill='none'
      />
      <line
        x1='16'
        y1='2'
        x2='16'
        y2='6'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
      <line
        x1='8'
        y1='2'
        x2='8'
        y2='6'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
      <line
        x1='3'
        y1='10'
        x2='21'
        y2='10'
        stroke='currentColor'
        strokeWidth='2'
      />
    </>
  ),
  copy: (
    <>
      <rect
        x='9'
        y='9'
        width='13'
        height='13'
        rx='2'
        ry='2'
        stroke='currentColor'
        strokeWidth='2'
        fill='none'
      />
      <path
        d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1'
        stroke='currentColor'
        strokeWidth='2'
        fill='none'
      />
    </>
  ),
  refresh: (
    <path
      d='M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  ),
  "arrow-right": (
    <path
      d='M5 12h14M12 5l7 7-7 7'
      stroke='currentColor'
      strokeWidth='2.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  ),
  warning: (
    <>
      <path
        d='M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z'
        stroke='currentColor'
        strokeWidth='2'
        fill='none'
      />
      <line
        x1='12'
        y1='9'
        x2='12'
        y2='13'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
      <line
        x1='12'
        y1='17'
        x2='12.01'
        y2='17'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
    </>
  ),
  info: (
    <>
      <circle
        cx='12'
        cy='12'
        r='10'
        stroke='currentColor'
        strokeWidth='2'
        fill='none'
      />
      <line
        x1='12'
        y1='8'
        x2='12'
        y2='12'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
      <line
        x1='12'
        y1='16'
        x2='12.01'
        y2='16'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
      />
    </>
  ),
};

const Icon = forwardRef(function Icon(
  {
    name,
    size = "md",
    color,
    className,
    "aria-label": ariaLabel,
    children,
    style,
    ...props
  },
  ref,
) {
  const isDecorative = !ariaLabel;

  return (
    <svg
      ref={ref}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      aria-label={ariaLabel}
      aria-hidden={isDecorative ? "true" : undefined}
      role={isDecorative ? undefined : "img"}
      className={clsx("icon_base", `icon_${size}`, className)}
      {...props}
    >
      {name && ICONS[name] ? ICONS[name] : children}
    </svg>
  );
});

Icon.propTypes = {
  name: PropTypes.oneOf(Object.keys(ICONS)),
  size: PropTypes.oneOf(["xs", "sm", "md", "lg"]),
  color: PropTypes.string,
  className: PropTypes.string,
  "aria-label": PropTypes.string,
  children: PropTypes.node,
};
export default Icon;
