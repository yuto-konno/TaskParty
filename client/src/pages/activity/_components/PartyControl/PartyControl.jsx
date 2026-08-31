import { Text, Button } from "../../../../components";
import "./PartyControl.css";
const PartyControl = ({ header, subText, btnText, theme = "normal" }) => {
  return (
    <div className={`pctl_wrapper ${theme == "red" ? "pctl_red_wrapper" : ""}`}>
      <Text
        variant={theme == "red" ? "danger" : "secondary"}
        size="lg"
        bold={true}
      >
        {header.toUpperCase()}
      </Text>
      <Text variant="muted">{subText}</Text>
      <Button type="submit" variant={theme == "red" ? "danger" : "secondary"}>
        {btnText}
      </Button>
    </div>
  );
};

export default PartyControl;
