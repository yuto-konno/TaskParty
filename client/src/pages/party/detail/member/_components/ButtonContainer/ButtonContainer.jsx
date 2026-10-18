import { useFormContext } from "react-hook-form";
import { Button } from "../../../../../../components";
import { useNavigate } from "react-router-dom";
import "./ButtonContainer.css";
import PropTypes from "prop-types";

const ButtonContainer = ({ isLeader }) => {
  const navigate = useNavigate();

  return (
    <div className="mbr_btn_container">
      <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
        Back
      </Button>
    </div>
  );
};

export default ButtonContainer;

ButtonContainer.propTypes = {
  isLeader: PropTypes.bool,
};
