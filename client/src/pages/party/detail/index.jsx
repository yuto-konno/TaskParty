import { useOutletContext } from "react-router-dom";
import ActivitySidebar from "./_components/ActivitySidebar/ActivitySidebar";
import LeftNav from "./_components/LeftNav/LeftNav";
import DashboardPanel from "./_components/DashboardPanel/DashboardPanel";

const Dashboard = () => {
  const [partyData, setPartyData] = useOutletContext();
  const { party, userContribution, recentActivity } = partyData;

  return (
    <div className="activity_body">
      <LeftNav />
      <DashboardPanel partyData={partyData} setPartyData={setPartyData} />
      <ActivitySidebar
        levelInfo={party.levelInfo}
        userContribution={userContribution}
        recentActivity={recentActivity}
        memberCount={party.memberCount}
      />
    </div>
  );
};

export default Dashboard;
