import "./Dashboard.css";
import { Text, Button } from "../../../../components";
import { useState } from "react";
import QuestCard from "../QuestCard/QuestCard";

const Dashboard = ({ partyData }) => {
  const { party, questsSummary, quests, userData } = partyData;
  const [selectedQuests, useSelectedQuests] = useState({
    content: quests,
    type: "all",
  });
  const date = new Date(party.createdAt);
  const formattedDate = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
  const myQuests = quests.filter((quest) => quest.assignedTo == userData.id);
  const unclaimed = quests.filter((quest) => quest.assignedTo == null);
  const doneQuests = quests.filter((quest) => quest.status == "completed");
  return (
    <div className="dsb_wrapper">
      <Text as="div" bold={true} className="dsb_header">
        {party.name}
      </Text>
      <Text className="dsb_secondary_text">
        {party.memberCount} members · created {formattedDate}
      </Text>
      <div className="quest_summary_wrapper">
        <section>
          {Object.entries(questsSummary).map(([questType, count], index) => {
            return (
              <Button
                variant={
                  selectedQuests.type == questType ? "primary" : "secondary"
                }
                key={index}
              >
                {questType} · {count}
              </Button>
            );
          })}
        </section>
        <Button>+ New Quest</Button>
      </div>
      <ul className="dsb_ul">
        {selectedQuests.content.map((quest, userData) => (
          <QuestCard key={quest._id} quest={quest} userData={userData} />
        ))}
      </ul>
    </div>
  );
};
export default Dashboard;
