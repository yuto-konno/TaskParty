import PropTypes from "prop-types";

import { Heading, Icon, IconButton, Text } from "../../../../components";

import "./AuthSection.css";

const AuthSection = ({
  step,
  title,
  description,
  isOpen = false,
  onToggle,
  children,
}) => {
  return (
    <section
      className={`auth_section ${isOpen ? "auth_section_open" : ""}`}
      aria-labelledby={`auth-section-${step}`}
    >
      <div className="auth_section_header">
        <div className="auth_step" aria-hidden="true">
          {step}
        </div>

        <div className="auth_section_intro">
          <Heading
            as="h2"
            size="md"
            id={`auth-section-${step}`}
            className="auth_section_title"
          >
            {title}
          </Heading>

          <Text size="sm" variant="muted">
            {description}
          </Text>
        </div>

        <IconButton
          variant="outlined"
          size="lg"
          aria-label={isOpen ? `Collapse ${title}` : `Expand ${title}`}
          aria-expanded={isOpen}
          onClick={onToggle}
        >
          <Icon name={isOpen ? "minus" : "plus"} size="lg" />
        </IconButton>
      </div>

      {isOpen && children && (
        <div className="auth_section_body">{children}</div>
      )}
    </section>
  );
};

AuthSection.propTypes = {
  step: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  isOpen: PropTypes.bool,
  onToggle: PropTypes.func,
  children: PropTypes.node,
};

export default AuthSection;
