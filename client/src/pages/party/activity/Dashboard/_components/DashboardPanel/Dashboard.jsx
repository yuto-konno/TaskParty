import "./Dashboard.css";
import { Text, Button } from "../../../../../../components";
import { useState } from "react";
import QuestCard from "../QuestCard/QuestCard";

const Dashboard = ({ partyData, setPartyData }) => {
  const { party, quests, userData } = partyData;
  const [selectedType, setSelectedType] = useState("all");

  function filterQuests(questType) {
    if (questType == "done") {
      return quests.filter((quest) => quest.status == "completed");
    } else if (questType === "mine") {
      return quests.filter((quest) => quest.assignedTo == userData.id);
    } else if (questType == "unclaimed") {
      return quests.filter((quest) => quest.assignedTo == null);
    }
    return quests;
  }

  const questsSummary = {
    all: quests.length,
    mine: filterQuests("mine").length,
    unclaimed: filterQuests("unclaimed").length,
    done: filterQuests("done").length,
  };
  const visibleQuests = filterQuests(selectedType);

  function handleClick(questType) {
    setSelectedType(questType);
  }
  function handleEditQuest(quest) {
    // TODO: open the quest edit flow
    console.log("edit quest", quest._id);
  }
  function handleDeleteQuest(quest) {
    // call DELETE api/parties/task/{taskId}
    setPartyData((prev) => {
      const newQuests = prev.quests.filter((q) => q._id !== quest._id);
      return {
        ...prev,
        quests: newQuests,
      };
    });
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
                variant={selectedType == questType ? "primary" : "secondary"}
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
        {visibleQuests.map((quest) => (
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
