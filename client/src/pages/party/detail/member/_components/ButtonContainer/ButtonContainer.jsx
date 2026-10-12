import { useFormContext } from "react-hook-form";
import { Button } from "../../../../../../components";
import { useNavigate } from "react-router-dom";
import "./ButtonContainer.css";

const ButtonContainer = () => {
  const navigate = useNavigate();
  const {
    formState: { isSubmitting },
  } = useFormContext();

  return (
    <div className="mbr_btn_container">
      <Button
        type="button"
        variant="secondary"
        disabled={isSubmitting}
        onClick={() => navigate(-1)}
      >
        Back
      </Button>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving…" : "Save changes"}
      </Button>
    </div>
  );
};

export default ButtonContainer;
