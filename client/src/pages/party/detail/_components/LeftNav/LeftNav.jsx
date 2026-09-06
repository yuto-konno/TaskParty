import clsx from "clsx";
import { Button, Link } from "../../../../../components";
import "./LeftNav.css";
import { useParams, useNavigate } from "react-router-dom";

const LeftNav = () => {
  const navigate = useNavigate();
  const { partyId } = useParams();

  return (
    <div className="lnv_wrapper">
      <Link href={`${partyId}`} className={clsx("lnv_btn", "lnv_btn_selected")}>
        Quest
      </Link>
      <Link href={`${partyId}/member`} className="lnv_btn">
        Member
      </Link>
      <Link href={`${partyId}/setting`} className="lnv_btn">
        Setting
      </Link>
    </div>
  );
};

export default LeftNav;
