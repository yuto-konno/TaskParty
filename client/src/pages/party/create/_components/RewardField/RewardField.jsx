import PropTypes from "prop-types";
import { Input, Text } from "../../../../../components";
import "./styles.css";

const RewardField = ({ level, xpRequired, value, placeholder, onChange }) => {
  const inputId = `create-party-reward-${level}`;
  const hasReward = value.trim().length > 0;

  return (
    <div className="cp_rewardRow">
      <div className="cp_rewardMeta">
        <label htmlFor={inputId} className="cp_rewardLevel">
          Level {level}
        </label>

        <Text as="span" size="sm" className="cp_rewardXp">
          {xpRequired} XP
        </Text>
      </div>

      <Input
        id={inputId}
        type="text"
        value={value}
        maxLength={80}
        placeholder={placeholder}
        className={`cp_rewardInput${hasReward ? "" : " cp_rewardInputEmpty"}`}
        onChange={(event) => onChange(level, event.target.value)}
      />
    </div>
  );
};

RewardField.propTypes = {
  level: PropTypes.number.isRequired,
  xpRequired: PropTypes.number.isRequired,
  value: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default RewardField;
