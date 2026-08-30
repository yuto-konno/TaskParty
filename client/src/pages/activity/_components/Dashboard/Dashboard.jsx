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
  function handleClick(questType) {
    if (questType == "done") {
      useSelectedQuests({
        content: quests.filter((quest) => quest.status == "completed"),
        type: "done",
      });
    } else if (questType === "mine") {
      useSelectedQuests({
        content: quests.filter((quest) => quest.assignedTo == userData.id),
        type: "mine",
      });
    } else if (questType == "unclaimed") {
      useSelectedQuests({
        content: quests.filter((quest) => quest.assignedTo == null),
        type: "unclaimed",
      });
    } else {
      useSelectedQuests({
        content: quests,
        type: "all",
      });
    }
  }
  function handleEditQuest(quest) {
    // TODO: open the quest edit flow
    console.log("edit quest", quest._id);
  }
  function handleDeleteQuest(quest) {
    // TODO: call the delete-quest API and refresh the list
    console.log("delete quest", quest._id);
  }
  const date = new Date(party.createdAt);
  const formattedDate = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
  return (
    <div className="dsb_wrapper">
      <Text as="div" bold={true} className="dsb_header">
        {party.name}
      </Text>
      <Text className="dsb_secondary_text">
        {party.memberCount} members · created {formattedDate}
      </Text>
      <nav className="dsb_quest_nav">
        <div className="dsb_quest_left">
          {Object.entries(questsSummary).map(([questType, count], index) => {
            return (
              <Button
                variant={
                  selectedQuests.type == questType ? "primary" : "secondary"
                }
                key={index}
                onClick={() => handleClick(questType)}
              >
                {questType} · {count}
              </Button>
            );
          })}
        </div>
        <Button className="dsb_new_quest">+ New Quest</Button>
      </nav>
      <ul className="dsb_ul">
        {selectedQuests.content.map((quest) => (
          <QuestCard
            key={quest._id}
            quest={quest}
            userData={userData}
            onEdit={handleEditQuest}
            onDelete={handleDeleteQuest}
          />
        ))}
      </ul>
    </div>
  );
};
export default Dashboard;
