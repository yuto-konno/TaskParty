import PropTypes from "prop-types";

import { Icon, Text } from "../../../../components";

import "./PartyActionCard.css";

const PartyActionCard = ({ title, description, iconName, onClick }) => {
  return (
    <button type="button" className="yp_action_card" onClick={onClick}>
      <span className="yp_action_title">
        {iconName && <Icon name={iconName} size="md" />}

        <Text as="span" size="lg" bold>
          {title}
        </Text>
      </span>

      <Text as="span" size="sm" variant="muted">
        {description}
      </Text>
    </button>
  );
};

PartyActionCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  iconName: PropTypes.string,
  onClick: PropTypes.func,
};

export default PartyActionCard;
