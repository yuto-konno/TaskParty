import { useState } from "react";
import { useParams } from "react-router-dom";
import { Text, Button } from "../../../../../components";
import QuestCard from "../QuestCard/QuestCard";
import "./DashboardPanel.css";

// TODO: DELETE api
const deleteTask = async (partyId, taskId) => {
  return { success: true };
};

const DashboardPanel = ({ partyData, setPartyData }) => {
  const { partyId } = useParams();
  const { party, quests, userData } = partyData;
  const [selectedType, setSelectedType] = useState("all");

  function filterQuests(questType) {
    if (questType === "done")
      return quests.filter((q) => q.status === "completed");
    if (questType === "mine")
      return quests.filter((q) => q.assignedTo === userData.id);
    if (questType === "unclaimed")
      return quests.filter((q) => q.assignedTo === null);
    return quests;
  }

  const questsSummary = {
    all: quests.length,
    mine: filterQuests("mine").length,
    unclaimed: filterQuests("unclaimed").length,
    done: filterQuests("done").length,
  };

  const visibleQuests = filterQuests(selectedType);

  const handleDeleteQuest = async (quest) => {
    await deleteTask(partyId, quest._id);
    setPartyData((prev) => ({
      ...prev,
      quests: prev.quests.filter((q) => q._id !== quest._id),
    }));
  };

  const formattedDate = new Date(party.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

  return (
    <div className="dsb_wrapper">
      <Text as="div" bold className="dsb_header">
        {party.name}
      </Text>
      <Text className="dsb_secondary_text">
        {party.memberCount} members · created {formattedDate}
      </Text>

      <nav className="dsb_quest_nav">
        <div className="dsb_quest_left">
          {Object.entries(questsSummary).map(([questType, count]) => (
            <Button
              key={questType}
              variant={selectedType === questType ? "primary" : "secondary"}
              onClick={() => setSelectedType(questType)}
            >
              {questType} · {count}
            </Button>
          ))}
        </div>
        <Button className="dsb_new_quest">+ New Quest</Button>
      </nav>

      <ul className="dsb_ul">
        {visibleQuests.map((quest) => (
          <QuestCard
            key={quest._id}
            quest={quest}
            userData={userData}
            onDelete={handleDeleteQuest}
          />
        ))}
      </ul>
    </div>
  );
};

export default DashboardPanel;
