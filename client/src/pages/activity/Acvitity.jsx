import { useOutletContext } from "react-router-dom";
import ActivitySidebar from "./_components/ActivitySidebar/ActivitySidebar.jsx";
import LeftNav from "./_components/LeftNav/LeftNav.jsx";
import Dashboard from "./_components/Dashboard/Dashboard.jsx";

const Activity = () => {
  const [partyData, setPartyData] = useOutletContext();
  const { party, userContribution, recentActivity } = partyData;
  return (
    <div className="activity_body">
      <LeftNav />
      <Dashboard partyData={partyData} setPartyData={setPartyData} />
      <ActivitySidebar
        levelInfo={party.levelInfo}
        userContribution={userContribution}
        recentActivity={recentActivity}
        memberCount={party.memberCount}
      />
    </div>
  );
};

export default Activity;
