import PropTypes from "prop-types";
import { Input, Text } from "../../../../../components";
import "./styles.css";

const RewardField = ({ level, xpRequired, value, placeholder, onChange }) => {
  const inputId = `party-setting-reward-${level}`;
  const hasReward = value.trim().length > 0;

  return (
    <div className="ps_rewardRow">
      <div className="ps_rewardMeta">
        <label htmlFor={inputId} className="ps_rewardLevel">
          Level {level}
        </label>

        <Text as="span" size="sm" className="ps_rewardXp">
          {xpRequired} XP
        </Text>
      </div>

      <Input
        id={inputId}
        type="text"
        value={value}
        maxLength={80}
        placeholder={placeholder}
        className={`ps_rewardInput${hasReward ? "" : " ps_rewardInputEmpty"}`}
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
