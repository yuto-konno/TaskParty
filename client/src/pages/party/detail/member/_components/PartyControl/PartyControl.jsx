import PropTypes from "prop-types";
import { Text, Button } from "../../../../../../components";
import "./PartyControl.css";

const PartyControl = ({
  header,
  subText,
  btnText,
  theme = "normal",
  onClick,
  errors,
}) => {
  return (
    <div
      className={`pctl_wrapper ${theme === "red" ? "pctl_red_wrapper" : ""}`}
    >
      <Text variant={theme === "red" ? "error" : "muted"} size="lg" bold>
        {header.toUpperCase()}
      </Text>
      <Text variant="muted">{subText}</Text>
      <Button
        type="button"
        variant={theme === "red" ? "danger" : "secondary"}
        onClick={onClick}
      >
        {btnText}
      </Button>
      {errors && (
        <Text variant="error" bold>
          {errors}
        </Text>
      )}
    </div>
  );
};

PartyControl.propTypes = {
  header: PropTypes.string.isRequired,
  subText: PropTypes.string.isRequired,
  btnText: PropTypes.string.isRequired,
  theme: PropTypes.oneOf(["normal", "red"]),
  onClick: PropTypes.func,
  errors: PropTypes.string,
};

export default PartyControl;
