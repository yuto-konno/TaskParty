import { Button } from "../../../../../../components";
import { useNavigate } from "react-router-dom";
import "./ButtonContainer.css";

const ButtonContainer = () => {
  const navigate = useNavigate();

  return (
    <div className="mbr_btn_container">
      <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
        Back
      </Button>
      <Button type="submit">Save changes</Button>
    </div>
  );
};

export default ButtonContainer;
