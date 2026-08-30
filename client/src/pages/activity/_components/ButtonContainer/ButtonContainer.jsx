import { Button } from "../../../../components";
import "./ButtonContainer.css";
const ButtonContainer = () => {
  return (
    <div className="mbr_btn_container">
      <Button type="button" variant="secondary">
        Back
      </Button>
      <Button type="submit">Save changes</Button>
    </div>
  );
};

export default ButtonContainer;
