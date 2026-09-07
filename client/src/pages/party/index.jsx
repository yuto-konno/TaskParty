import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { Header, Heading, Link, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import { getLevelInfo } from "./detail/constants";

import mockData from "../../data/mockData.json";
import mockDueTasks from "./mockdataDueTask.json";
import accessibilityMockData from "../accessibility/mockData.json";
import "./styles.css";
import PartyCard from "./_components/PartyCard/PartyCard";
import DueTaskCard from "./_components/DueTaskCard/DueTaskCard";
import PartyActionCard from "./_components/PartyActionCard/PartyActionCard";
import JoinPartyModal from "./_components/JoinPartyModal/JoinPartyModal";

// TODO: API
// GET /api/party
const fetchParties = async () => {
  return mockData;
};

// TODO: API
// GET /api/party/tasks
const fetchDueTasks = async () => {
  return mockDueTasks;
};

// TODO: API
// PUT /api/party/tasks/:taskId
const completeTask = async (taskId) => {
  return { taskId, isCompleted: true };
};

const YourParties = () => {
  usePageTitle("Your parties");

  const navigate = useNavigate();

  const [parties, setParties] = useState([]);
  const [dueTodayTasks, setDueTodayTasks] = useState([]);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  useEffect(() => {
    fetchParties().then((data) => {
      setParties(data.data?.parties ?? []);
    });
  }, []);

  useEffect(() => {
    fetchDueTasks().then((data) => {
      setDueTodayTasks(data.data?.tasksDueToday ?? []);
    });
  }, []);

  const { summary, user } = mockData.data;

  const navItems = [
    { label: "Party", to: "/party", end: true },
    { label: "Archive", to: "/archive" },
    { label: "Manual", to: "/manual" },
    { label: "Accessibility", to: "/accessibility" },
  ];

  const playCue = (file, volume) => {
    const audio = new Audio(`/music/${file}`);
    audio.volume = volume / 100;
    audio.play();
  };

  const handleCompleteTask = async (taskId) => {
    const task = dueTodayTasks.find((t) => t._id === taskId);
    if (!task || task.isCompleted) return;

    await completeTask(taskId);

    setDueTodayTasks((prev) =>
      prev.map((t) => (t._id === taskId ? { ...t, isCompleted: true } : t)),
    );

    // TODO need check with accessibility
    playCue("quest-completed.wav", 70);
  };

  return (
    <>
      <Header logoHref="/" navItems={navItems} userInitials={user.initials} />

      <main className="yp_page">
        <section className="yp_content" aria-labelledby="your-parties-title">
          <div className="yp_intro">
            <Heading as="h1" size="xl" id="your-parties-title">
              Your parties
            </Heading>
            <Text variant="muted">
              {summary.totalParties} party(s) · {summary.totalQuestsWaiting}{" "}
              quest(s) waiting on you
            </Text>
          </div>

          <div className="yp_party_toolbar">
            <Link href="/archive" showArrow>
              Archived
            </Link>
          </div>

          {/* Party cards — data from GET /api/party */}
          <div className="yp_party_grid">
            {parties.map((party) => {
              const levelInfo = getLevelInfo(party.currentXp);
              return (
              <PartyCard
                key={party._id}
                name={party.name}
                currentLevel={levelInfo.currentLevel}
                xpTotal={levelInfo.currentXP}
                openQuestCount={party.quests.totalOpenQuest}
                yourQuestCount={party.quests.totalMyQuest}
                nextDueLabel={party.quests.nextDue}
                nextLevel={
                  party.reward && !levelInfo.isMaxLevel
                    ? {
                        level: levelInfo.currentLevel + 1,
                        xpRequired: levelInfo.nextLevelXP,
                        reward: party.reward.description,
                      }
                    : null
                }
                members={party.members.map((m) => ({
                  id: m._id,
                  initials: m.initials,
                  displayName: m.initials,
                }))}
                onClick={() => navigate(`/party/detail/${party._id}`)}
              />
              );
            })}
          </div>

          <div className="yp_action_grid">
            <PartyActionCard
              title="Create a party"
              description="You'll be the party leader"
              iconName="plus"
              onClick={() => navigate("/party/create")}
            />
            <PartyActionCard
              title="Join with a code"
              description="Nine characters from a friend"
              onClick={() => setIsJoinModalOpen(true)}
            />
          </div>

          <JoinPartyModal
            isOpen={isJoinModalOpen}
            onClose={() => setIsJoinModalOpen(false)}
          />

          {/* Due today — data from GET /api/party/tasks */}
          <section className="yp_due_section" aria-labelledby="due-today-title">
            <Heading
              as="h2"
              size="md"
              id="due-today-title"
              className="yp_due_heading"
            >
              DUE TODAY, ACROSS EVERY PARTY
            </Heading>

            <div className="yp_due_list">
              {dueTodayTasks.length > 0 ? (
                dueTodayTasks.map((task) => (
                  <DueTaskCard
                    key={task._id}
                    title={task.title}
                    partyName={task.partyName}
                    points={task.xp}
                    isCompleted={task.isCompleted}
                    onComplete={() => handleCompleteTask(task._id)}
                  />
                ))
              ) : (
                <Text variant="muted">No quests are due today.</Text>
              )}
            </div>
          </section>
        </section>
      </main>
    </>
  );
};

export default YourParties;
