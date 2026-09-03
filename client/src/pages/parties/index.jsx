import { useNavigate } from "react-router-dom";

import { Header, Heading, Link, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";

import DueTaskCard from "./_components/DueTaskCard";
import PartyActionCard from "./_components/PartyActionCard";
import PartyCard from "./_components/PartyCard";
import mockData from "../home/mockData.json";
import "./styles.css";

const CURRENT_USER_ID = "u3";
// Static reference date used by the Assessment 2.1 mock dataset.
const MOCK_TODAY = "2026-08-17";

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

  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
  }).format(new Date(tasksWithDueDate[0].dueDate));
};

const getDateKey = (dateString) => {
  if (!dateString) {
    return null;
  }

  return new Date(dateString).toISOString().slice(0, 10);
};

const YourParties = () => {
  usePageTitle("Your parties");

  const navigate = useNavigate();

  const currentUser = mockData.users.find(
    (user) => user._id === CURRENT_USER_ID,
  );

  const activeParties = mockData.parties.filter(
    (party) =>
      !party.isArchived &&
      party.members.some((member) => member.userId === CURRENT_USER_ID),
  );

  const activePartyIds = new Set(activeParties.map((party) => party._id));

  const dueTodayTasks = mockData.tasks
    .filter(
      (task) =>
        activePartyIds.has(task.partyId) &&
        task.status !== "completed" &&
        task.claimedBy === CURRENT_USER_ID &&
        getDateKey(task.dueDate) === MOCK_TODAY,
    )
    .map((task) => {
      const party = activeParties.find(
        (candidate) => candidate._id === task.partyId,
      );

      return {
        id: task._id,
        title: task.title,
        partyName: party?.name ?? "Unknown party",
        points: task.points,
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
        ? `/activity/${defaultActivityPartyId}`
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
    const partyTasks = mockData.tasks.filter(
      (task) => task.partyId === party._id,
    );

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
              {partyCards.length} parties · {totalWaitingOnYou} quests waiting
              on you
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
            />
          </div>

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
