import { Button } from "../../../../../components";
import "./LeftNav.css";
import { useParams, useNavigate } from "react-router-dom";

const LeftNav = () => {
  const navigate = useNavigate();
  const { partyId } = useParams();

  return (
    <div className="lnv_wrapper">
      <Button className="lnv_btn lnv_btn_selected">
        <a href={`${partyId}`}>Quest</a>
      </Button>
      <Button className="lnv_btn" onClick={() => navigate(`member`)}>
        Member
      </Button>
      <Button className="lnv_btn" onClick={() => navigate(`setting`)}>
        Setting
      </Button>
    </div>
  );
};

export default LeftNav;
