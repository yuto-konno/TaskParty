import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { Text, Button } from "../../../../../components";
import { getLevelInfo } from "../../constants";
import QuestCard from "../QuestCard/QuestCard";
import NewQuestModal from "../NewQuestModal/NewQuestModal";
import { useOutletContext } from "react-router-dom";
import "./DashboardPanel.css";
import { API_BASE_URL } from "../../../../../utils/constants";
import { PARTY_TYPE_OPTIONS } from "../../../constants";

// PUT /api/party/detail/:partyId
const completeTask = async (partyId, taskId, newStatus) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE_URL}/api/party/detail/${partyId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ taskId, status: newStatus }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to update task");
  }
  return res.json();
};

// DELETE /api/party/detail/:partyId
const deleteTask = async (partyId, taskId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE_URL}/api/party/detail/${partyId}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ taskId }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to delete task");
  }
  return res.json();
};
const playCue = (file, volume) => {
  const audio = new Audio(`/music/${file}`);
  audio.volume = Math.max(0, Math.min(1, volume / 100));
  audio.play();
};

const announce = (text) => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.lang = "en-AU";
  window.speechSynthesis.speak(utterance);
};

const DashboardPanel = () => {
  const { partyId } = useParams();
  const [partyData, setPartyData, reloadData] = useOutletContext();
  const { party, quests, userData } = partyData;
  const [selectedType, setSelectedType] = useState("all");
  const [isNewQuestOpen, setIsNewQuestOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const prevLevelRef = useRef(partyData?.party?.levelInfo?.currentLevel ?? 1);
  function filterQuests(questType) {
    if (questType === "done")
      return quests.filter((q) => q.status === "completed");
    if (questType === "mine")
      return quests.filter((q) => q.assignedTo === userData._id);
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

  const handleCompleteQuest = async (quest, newStatus) => {
    const resolvedStatus = newStatus ?? "completed";

    setPartyData((prev) => ({
      ...prev,
      quests: prev.quests.map((q) =>
        q._id === quest._id
          ? {
              ...q,
              status:
                resolvedStatus === "completed" ? "completed" : "uncompleted",
            }
          : q,
      ),
    }));

    try {
      await completeTask(partyId, quest._id, resolvedStatus);
      await reloadData(); // Re-fetch everything from backend

      // Clear any previous error for this quest on success
      setErrors((prev) => {
        if (!prev[quest._id]) return prev;
        const next = { ...prev };
        delete next[quest._id];
        return next;
      });

      // Sound
      const soundPrefs = JSON.parse(localStorage.getItem("soundPrefs") || "{}");
      const volume = (soundPrefs.volume ?? 70) / 100;
      const enabled = soundPrefs.enabled ?? true;

      if (resolvedStatus === "completed") {
        if (enabled && (soundPrefs.questCompleted ?? true)) {
          const audio = new Audio("/music/quest-completed.wav");
          audio.volume = Math.max(0, Math.min(1, volume));
          audio.play().catch(() => {});
        }
      }

      // Screen reader: announcementDetail
      const srPrefs = JSON.parse(
        localStorage.getItem("screenReaderPrefs") || "{}",
      );
      if (
        resolvedStatus === "completed" &&
        (srPrefs.announcementDetail ?? false)
      ) {
        setTimeout(() => announce(`You earned ${quest.xp} X P`), 200);
      }
    } catch (err) {
      console.error("handleCompleteQuest error:", err);
      setErrors((prev) => ({ ...prev, [quest._id]: err.message }));
      // Rollback on error
      setPartyData((prev) => ({
        ...prev,
        quests: prev.quests.map((q) =>
          q._id === quest._id ? { ...q, status: quest.status } : q,
        ),
      }));
    }
  };

  const handleDeleteQuest = async (quest) => {
    // hide task immediately
    setPartyData((prev) => ({
      ...prev,
      quests: prev.quests.filter((q) => q._id !== quest._id),
    }));

    try {
      await deleteTask(partyId, quest._id);
      await reloadData();

      // Clear any previous error for this quest on success
      setErrors((prev) => {
        if (!prev[quest._id]) return prev;
        const next = { ...prev };
        delete next[quest._id];
        return next;
      });

      // Sound
      const soundPrefs = JSON.parse(localStorage.getItem("soundPrefs") || "{}");
      const volume = (soundPrefs.volume ?? 70) / 100;
      if ((soundPrefs.enabled ?? true) && (soundPrefs.questDeleted ?? true)) {
        const audio = new Audio("/music/quest-deleted.wav");
        audio.volume = Math.max(0, Math.min(1, volume));
        audio.play().catch(() => {});
      }
    } catch (err) {
      console.error("handleDeleteQuest error:", err);
      setErrors((prev) => ({ ...prev, [quest._id]: err.message }));
      // Rollback: add task back
      setPartyData((prev) => ({
        ...prev,
        quests: [...prev.quests, quest],
      }));
    }
  };

  const handleQuestCreated = async (data) => {
    await reloadData();
  };
  useEffect(() => {
    const currentLevel = partyData?.party?.levelInfo?.currentLevel ?? 1;
    const prevLevel = prevLevelRef.current;

    if (currentLevel > prevLevel) {
      const soundPrefs = JSON.parse(localStorage.getItem("soundPrefs") || "{}");
      const volume = (soundPrefs.volume ?? 70) / 100;
      const enabled = soundPrefs.enabled ?? true;

      if (enabled && (soundPrefs.partyLevelUp ?? true)) {
        setTimeout(() => {
          const a = new Audio("/music/party-level-up.wav");
          a.volume = Math.max(0, Math.min(1, volume));
          a.play().catch(() => {});
        }, 600);
      }

      // Screen reader: "Party reached level XX"
      const srPrefs = JSON.parse(
        localStorage.getItem("screenReaderPrefs") || "{}",
      );
      if (srPrefs.announcementDetail ?? false) {
        setTimeout(() => announce(`Party reached level ${currentLevel}`), 1800);
      }
    }

    prevLevelRef.current = currentLevel;
  }, [partyData?.party?.levelInfo?.currentLevel]);
  const formattedDate = new Date(party.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
  const partyTypeLabel =
    PARTY_TYPE_OPTIONS.find((o) => o.value === party.partyType)?.label ??
    party.partyType;

  return (
    <div className="dsb_wrapper">
      <Text as="div" bold className="dsb_header">
        {party.name}
      </Text>
      <Text className="dsb_secondary_text">
        {partyTypeLabel} · {party.memberCount} members · created {formattedDate}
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
        {party.isLeader && (
          <Button
            className="dsb_new_quest"
            onClick={() => setIsNewQuestOpen(true)}
          >
            + New Quest
          </Button>
        )}
      </nav>

      <ul className="dsb_ul">
        {visibleQuests.length === 0 && (
          <Text variant="muted" size="sm">
            {selectedType === "all" &&
              (party.isLeader
                ? "No quests yet. Click + New Quest to create one"
                : "No quests yet. Your party leader hasn't added any")}
            {selectedType === "mine" && "No quests assigned to you yet"}
            {selectedType === "unclaimed" && "No unclaimed quests right now"}
            {selectedType === "done" && "No completed quests yet"}
          </Text>
        )}
        {visibleQuests.map((quest) => (
          <QuestCard
            key={quest._id}
            quest={quest}
            userData={userData}
            isLeader={party.isLeader}
            onComplete={handleCompleteQuest}
            onDelete={handleDeleteQuest}
            partyData={party}
            error={errors[quest._id]}
          />
        ))}
      </ul>

      <NewQuestModal
        isOpen={isNewQuestOpen}
        onClose={() => setIsNewQuestOpen(false)}
        onCreate={handleQuestCreated}
        partyId={partyId}
      />
    </div>
  );
};

export default DashboardPanel;
