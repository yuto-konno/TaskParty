import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Header, Heading, Link, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";

import DueTaskCard from "./_components/DueTaskCard/DueTaskCard";
import PartyActionCard from "./_components/PartyActionCard/PartyActionCard";
import PartyCard from "./_components/PartyCard/PartyCard";
import JoinPartyModal from "./_components/JoinPartyModal/JoinPartyModal";

import mockData from "./mockData.json";
import "./styles.css";

const CURRENT_USER_ID = "u3";
// Static reference date used by the Assessment 2.1 mock dataset.
const MOCK_TODAY = "2026-08-17";

const pluralise = (count, singular, plural = `${singular}s`) =>
  `${count} ${count === 1 ? singular : plural}`;

const getInitials = (displayName) =>
  displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const getLevelInfo = (party) => {
  const sortedLevels = [...party.levels].sort(
    (firstLevel, secondLevel) => firstLevel.level - secondLevel.level,
  );

  let currentLevel = 1;

  sortedLevels.forEach((level) => {
    if (party.xpTotal >= level.xpRequired) {
      currentLevel = level.level;
    }
  });

  const nextLevel =
    sortedLevels.find((level) => level.level === currentLevel + 1) ?? null;

  return {
    currentLevel,
    nextLevel,
  };
};

const getNextDueLabel = (tasks) => {
  const tasksWithDueDate = tasks
    .filter((task) => task.dueDate)
    .sort(
      (firstTask, secondTask) =>
        new Date(firstTask.dueDate) - new Date(secondTask.dueDate),
    );

  if (tasksWithDueDate.length === 0) {
    return "None";
  }

  const nextDueDate = tasksWithDueDate[0].dueDate;
  const nextDueKey = getDateKey(nextDueDate);

  if (nextDueKey === MOCK_TODAY) {
    return "Today";
  }

  const millisecondsPerDay = 24 * 60 * 60 * 1000;

  const differenceInDays = Math.round(
    (Date.parse(`${nextDueKey}T00:00:00Z`) -
      Date.parse(`${MOCK_TODAY}T00:00:00Z`)) /
      millisecondsPerDay,
  );

  if (differenceInDays > 0 && differenceInDays <= 6) {
    return new Intl.DateTimeFormat("en-AU", {
      weekday: "short",
      timeZone: "UTC",
    }).format(new Date(nextDueDate));
  }

  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(nextDueDate));
};

const getDateKey = (dateString) => {
  if (!dateString) {
    return null;
  }

  return new Date(dateString).toISOString().slice(0, 10);
};

const playCompletionCue = (volume = 70) => {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    return;
  }

  const audioContext = new AudioContextClass();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  const now = audioContext.currentTime;
  const normalisedVolume = Math.max(0, Math.min(100, volume)) / 100;

  oscillator.type = "sine";

  oscillator.frequency.setValueAtTime(660, now);
  oscillator.frequency.exponentialRampToValueAtTime(880, now + 0.2);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(
    Math.max(0.01, normalisedVolume * 0.15),
    now + 0.02,
  );
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start(now);
  oscillator.stop(now + 0.25);

  oscillator.addEventListener("ended", () => {
    audioContext.close();
  });
};

const YourParties = () => {
  usePageTitle("Your parties");

  const navigate = useNavigate();

  const [parties, setParties] = useState(mockData.parties);
  const [tasks, setTasks] = useState(mockData.tasks);
  const [completionMessage, setCompletionMessage] = useState("");
  const [joinMessage, setJoinMessage] = useState("");
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  const currentUser = mockData.users.find(
    (user) => user._id === CURRENT_USER_ID,
  );

  const activeParties = parties.filter(
    (party) =>
      !party.isArchived &&
      party.members.some((member) => member.userId === CURRENT_USER_ID),
  );

  const activePartyIds = new Set(activeParties.map((party) => party._id));

  const dueTodayTasks = tasks
    .filter(
      (task) =>
        activePartyIds.has(task.partyId) &&
        task.claimedBy === CURRENT_USER_ID &&
        getDateKey(task.dueDate) === MOCK_TODAY,
    )
    .map((task) => {
      const party = activeParties.find(
        (candidate) => candidate._id === task.partyId,
      );

      return {
        id: task._id,
        partyId: task.partyId,
        title: task.title,
        partyName: party?.name ?? "Unknown party",
        points: task.points,
        isCompleted: task.status === "completed",
      };
    });

  const defaultActivityPartyId = activeParties[0]?._id;

  const navItems = [
    {
      label: "Party",
      to: "/party",
      end: true,
    },
    {
      label: "Activity",
      to: defaultActivityPartyId
        ? `/party/detail/${defaultActivityPartyId}`
        : "/party",
    },
    {
      label: "Manual",
      to: "/manual",
    },
    {
      label: "Setting",
      to: "/accessibility",
    },
  ];

  const partyCards = activeParties.map((party) => {
    const partyTasks = tasks.filter((task) => task.partyId === party._id);

    const activeTasks = partyTasks.filter(
      (task) => task.status !== "completed",
    );

    const yourTasks = activeTasks.filter(
      (task) => task.claimedBy === CURRENT_USER_ID,
    );

    const memberProfiles = party.members
      .map((member) => {
        const user = mockData.users.find(
          (candidate) => candidate._id === member.userId,
        );

        if (!user) {
          return null;
        }

        return {
          id: user._id,
          displayName: user.displayName,
          initials: getInitials(user.displayName),
        };
      })
      .filter(Boolean);

    const { currentLevel, nextLevel } = getLevelInfo(party);

    return {
      id: party._id,
      name: party.name,
      currentLevel,
      xpTotal: party.xpTotal,
      openQuestCount: activeTasks.length,
      yourQuestCount: yourTasks.length,
      nextDueLabel: getNextDueLabel(activeTasks),
      nextLevel,
      members: memberProfiles,
    };
  });

  const totalWaitingOnYou = partyCards.reduce(
    (total, party) => total + party.yourQuestCount,
    0,
  );

  const handleJoinParty = (partyId) => {
    const partyToJoin = parties.find((party) => party._id === partyId);

    if (!partyToJoin) {
      return;
    }

    const alreadyMember = partyToJoin.members.some(
      (member) => member.userId === CURRENT_USER_ID,
    );

    if (alreadyMember) {
      return;
    }

    const joinedAt = new Date().toISOString();

    setParties((currentParties) =>
      currentParties.map((party) =>
        party._id === partyId
          ? {
              ...party,
              members: [
                ...party.members,
                {
                  userId: CURRENT_USER_ID,
                  role: "member",
                  joinedAt,
                  xpContributed: 0,
                },
              ],
              updatedAt: joinedAt,
            }
          : party,
      ),
    );

    setJoinMessage(`You joined ${partyToJoin.name}.`);

    setIsJoinModalOpen(false);
  };

  const handleCompleteTask = (taskId) => {
    const taskToComplete = tasks.find((task) => task._id === taskId);

    if (
      !taskToComplete ||
      taskToComplete.status === "completed" ||
      taskToComplete.claimedBy !== CURRENT_USER_ID
    ) {
      return;
    }

    const completedAt = new Date().toISOString();

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task._id === taskId
          ? {
              ...task,
              status: "completed",
              completedAt,
              updatedAt: completedAt,
            }
          : task,
      ),
    );

    setParties((currentParties) =>
      currentParties.map((party) => {
        if (party._id !== taskToComplete.partyId) {
          return party;
        }

        return {
          ...party,
          xpTotal: party.xpTotal + taskToComplete.points,
          updatedAt: completedAt,

          members: party.members.map((member) =>
            member.userId === CURRENT_USER_ID
              ? {
                  ...member,
                  xpContributed: member.xpContributed + taskToComplete.points,
                }
              : member,
          ),
        };
      }),
    );

    const completedParty = parties.find(
      (party) => party._id === taskToComplete.partyId,
    );

    setCompletionMessage(
      `${taskToComplete.title} completed. ${
        completedParty?.name ?? "Party"
      } gained ${taskToComplete.points} XP.`,
    );

    const soundPreferences = currentUser?.accessibilityPreferences?.sound;

    if (soundPreferences?.enabled && soundPreferences?.questCompleted) {
      playCompletionCue(soundPreferences.volume);
    }
  };

  return (
    <>
      <Header
        logoHref="/party"
        navItems={navItems}
        userInitials={currentUser ? getInitials(currentUser.displayName) : "?"}
      />

      <main className="yp_page">
        <section className="yp_content" aria-labelledby="your-parties-title">
          <div className="yp_intro">
            <Heading as="h1" size="xl" id="your-parties-title">
              Your parties
            </Heading>

            <Text variant="muted">
              {pluralise(partyCards.length, "party", "parties")} ·{" "}
              {pluralise(totalWaitingOnYou, "quest")} waiting on you
            </Text>
          </div>

          <div className="yp_party_toolbar">
            <Link href="/archive" showArrow>
              Archived
            </Link>
          </div>

          <div className="yp_party_grid">
            {partyCards.map((party) => (
              <PartyCard
                key={party.id}
                name={party.name}
                currentLevel={party.currentLevel}
                xpTotal={party.xpTotal}
                openQuestCount={party.openQuestCount}
                yourQuestCount={party.yourQuestCount}
                nextDueLabel={party.nextDueLabel}
                nextLevel={party.nextLevel}
                members={party.members}
              />
            ))}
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
              onClick={() => {
                setJoinMessage("");
                setIsJoinModalOpen(true);
              }}
            />
          </div>

          <JoinPartyModal
            isOpen={isJoinModalOpen}
            onClose={() => setIsJoinModalOpen(false)}
            onJoin={handleJoinParty}
            parties={parties}
            tasks={tasks}
            currentUserId={CURRENT_USER_ID}
          />

          {joinMessage && (
            <Text
              className="yp_join_message"
              variant="success"
              role="status"
              aria-live="polite"
            >
              {joinMessage}
            </Text>
          )}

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
                    key={task.id}
                    title={task.title}
                    partyName={task.partyName}
                    points={task.points}
                    isCompleted={task.isCompleted}
                    onComplete={() => handleCompleteTask(task.id)}
                  />
                ))
              ) : (
                <Text variant="muted">No quests are due today.</Text>
              )}
            </div>
            {completionMessage && (
              <Text
                className="yp_completion_message"
                variant="success"
                role="status"
                aria-live="polite"
              >
                {completionMessage}
              </Text>
            )}
          </section>
        </section>
      </main>
    </>
  );
};

export default YourParties;
