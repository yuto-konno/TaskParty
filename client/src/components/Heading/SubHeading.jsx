import clsx from "clsx";
import "./SubHeading.css";
import PropTypes from "prop-types";

/**
 * Heading Sub - wrap part of heading text in yellow color
 *
 */
const SubHeading = ({ children, className, ...props }) => {
  return (
    <span className={clsx("hdg_accent", className)} {...props}>
      {children}
    </span>
  );
};

SubHeading.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
};

export default SubHeading;
