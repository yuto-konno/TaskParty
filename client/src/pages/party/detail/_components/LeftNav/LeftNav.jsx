import clsx from "clsx";
import { Button, Link } from "../../../../../components";
import "./LeftNav.css";
import { useOutletContext, useParams } from "react-router-dom";

const LeftNav = () => {
  const { partyId } = useParams();
  const [partyData] = useOutletContext();
  return (
    <div className="lnv_wrapper">
      <Link href={`${partyId}`} className={clsx("lnv_btn", "lnv_btn_selected")}>
        Quest
      </Link>
      <Link href={`${partyId}/member`} className="lnv_btn">
        Member
      </Link>
      {partyData.party.isLeader && (
        <Link href={`${partyId}/setting`} className="lnv_btn">
          Setting
        </Link>
      )}
      <Link href="/party" className="lnv_btn">
        ← Back to Parties
      </Link>
    </div>
  );
};

export default LeftNav;
