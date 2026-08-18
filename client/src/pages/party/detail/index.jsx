import { useParams } from "react-router-dom";
import { usePageTitle } from "../../../hooks/usePageTitle";

const PartyDetail = () => {
  // get partyId from url
  const { partyId } = useParams();
  // Set a dynamic title
  usePageTitle(`Party: ${partyId}`);

  return <>Parties details - {partyId}</>;
};

export default PartyDetail;
