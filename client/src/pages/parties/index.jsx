import { Header, Heading, Link, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";

import PartyCard from "./_components/PartyCard";
import mockData from "../home/mockData.json";
import "./styles.css";

const CURRENT_USER_ID = "u3";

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

const YourParties = () => {
  usePageTitle("Your parties");

  const activeParties = mockData.parties.filter(
    (party) =>
      !party.isArchived &&
      party.members.some((member) => member.userId === CURRENT_USER_ID),
  );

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
        rightSlot={<Link href="/accessibility">Accessibility options</Link>}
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
        </section>
      </main>
    </>
  );
};

export default YourParties;
