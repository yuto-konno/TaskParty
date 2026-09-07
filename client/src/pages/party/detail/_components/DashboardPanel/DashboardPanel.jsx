import { useState } from "react";
import { useParams } from "react-router-dom";
import { Text, Button } from "../../../../../components";
import { getLevelInfo } from "../../constants";
import QuestCard from "../QuestCard/QuestCard";
import NewQuestModal from "../NewQuestModal/NewQuestModal";

import "./DashboardPanel.css";

// TODO: API
// PUT /api/party/:partyId/task
const completeTask = async () => {
  return { isCompleted: true };
};

// TODO: API
// DELETE /api/party/:partyId/task
const deleteTask = async () => {
  return { success: true };
};

const playCue = (file, volume) => {
  const audio = new Audio(`/music/${file}`);
  audio.volume = Math.max(0, Math.min(1, volume / 100));
  audio.play();
};

const DashboardPanel = ({ partyData, setPartyData }) => {
  const { partyId } = useParams();
  const { party, quests, userData } = partyData;
  const [selectedType, setSelectedType] = useState("all");
  const [isNewQuestOpen, setIsNewQuestOpen] = useState(false);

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

  const handleCompleteQuest = async (quest) => {
    await completeTask();
    const oldLevel = getLevelInfo(party.totalXP ?? 0).currentLevel;
    const newLevel = getLevelInfo((party.totalXP ?? 0) + quest.xp).currentLevel;
    if (newLevel > oldLevel) {
      setTimeout(() => playCue("party-level-up.wav", 70), 1000);
    }

    // TODO call fetchActivityData in layout again, simulate calculating at backend,useContext insted
    setPartyData((prev) => {
      const newTotalXP = (prev.party.totalXP ?? 0) + quest.xp;
      const newLevelInfo = getLevelInfo(newTotalXP);

      const isMyQuest =
        quest.assignedTo === prev.userData.id || quest.assignedTo === null;
      const newMyRawXP =
        (prev.userContribution.myRawXP ?? 0) + (isMyQuest ? quest.xp : 0);
      const newMyXpPct =
        newTotalXP > 0 ? Math.round((newMyRawXP / newTotalXP) * 100) : 0;
      const newAvgXpPct =
        newTotalXP > 0
          ? Math.round((newTotalXP / prev.party.memberCount / newTotalXP) * 100)
          : 0;

      return {
        ...prev,
        quests: prev.quests.map((q) =>
          q._id === quest._id
            ? {
                ...q,
                status: "completed",
                assignedTo:
                  q.assignedTo === null ? prev.userData.id : q.assignedTo,
                assignedToName:
                  q.assignedTo === null ? "You" : q.assignedToName,
              }
            : q,
        ),
        party: {
          ...prev.party,
          totalXP: newTotalXP,
          levelInfo: {
            currentLevel: newLevelInfo.currentLevel,
            currentXP: newLevelInfo.currentXP,
            nextLevelXP: newLevelInfo.nextLevelXP ?? 0,
            rewardAtNextLevel: prev.party.levelInfo.rewardAtNextLevel,
            isMaxLevel: newLevelInfo.isMaxLevel,
          },
        },
        userContribution: {
          ...prev.userContribution,
          myRawXP: newMyRawXP,
          myXp: newMyXpPct,
          avgXp: newAvgXpPct,
        },
      };
    });
  };

  const handleDeleteQuest = async (quest) => {
    await deleteTask(partyId, quest._id);

    // TODO link with accessibility

    playCue("quest-deleted.wav", 70);

    // TODO call fetchActivityData in layout again, simulate calculating at backend, useContext insted
    setPartyData((prev) => ({
      ...prev,
      quests: prev.quests.filter((q) => q._id !== quest._id),
    }));
  };

  const handleQuestCreated = (data) => {
    // TODO call fetchActivityData in layout again, simulate calculating at backend, useContext insted and call /api/party/{partyId}/task/create later
    const newQuest = {
      _id: `tmp_${Date.now()}`,
      title: data.title,
      status: "uncompleted",
      assignedTo: data.assignTo || null,
      assignedToName: data.assignTo ? "You" : null,
      dueDate: data.dueDate,
      xp: data.xp,
    };
    setPartyData((prev) => ({
      ...prev,
      quests: [newQuest, ...prev.quests],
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

      <Text as="div" variant="muted" className="dsb_secondary_text">
        !!! Completing a quest is forever - like sending a text to your ex.
        Think before you tick.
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
        <Button
          className="dsb_new_quest"
          onClick={() => setIsNewQuestOpen(true)}
        >
          + New Quest
        </Button>
      </nav>

      <ul className="dsb_ul">
        {visibleQuests.map((quest) => (
          <QuestCard
            key={quest._id}
            quest={quest}
            userData={userData}
            onComplete={handleCompleteQuest}
            onDelete={handleDeleteQuest}
          />
        ))}
      </ul>

      <NewQuestModal
        isOpen={isNewQuestOpen}
        onClose={() => setIsNewQuestOpen(false)}
        onCreate={handleQuestCreated}
      />
    </div>
  );
};

export default DashboardPanel;
