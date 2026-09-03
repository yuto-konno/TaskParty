import { useNavigate } from "react-router-dom";
import { Button, Header, Heading, Text } from "../../components";
import mockData from "../../api/mockData.json";
import { usePageTitle } from "../../hooks/usePageTitle";
import ArchivedPartyCard from "./_components/ArchivedPartyCard/ArchivedPartyCard";
import "./styles.css";

const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Activity", to: "/" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const getInitials = (displayName) => {
  if (!displayName?.trim()) return "??";

  const nameParts = displayName.trim().split(/\s+/);

  if (nameParts.length === 1) {
    return nameParts[0].slice(0, 2).toUpperCase();
  }

  return `${nameParts[0][0]}${nameParts.at(-1)[0]}`.toUpperCase();
};

const calculateLevel = (party) =>
  party.levels.reduce(
    (currentLevel, level) =>
      party.xpTotal >= level.xpRequired
        ? Math.max(currentLevel, level.level)
        : currentLevel,
    1,
  );

const formatArchivedDate = (value) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    year: "2-digit",
    timeZone: "UTC",
  }).format(date);
};

const usersById = new Map(mockData.users.map((user) => [user._id, user]));

const questCountsByParty = mockData.tasks.reduce((counts, task) => {
  counts.set(task.partyId, (counts.get(task.partyId) ?? 0) + 1);
  return counts;
}, new Map());

const archivedParties = mockData.parties
  .filter((party) => party.isArchived)
  .sort(
    (firstParty, secondParty) =>
      new Date(secondParty.archivedAt) - new Date(firstParty.archivedAt),
  )
  .map((party) => ({
    id: party._id,
    name: party.name,
    level: calculateLevel(party),
    questCount: questCountsByParty.get(party._id) ?? 0,
    archivedAt: party.archivedAt,
    archivedLabel: formatArchivedDate(party.archivedAt),
    members: party.members.map((member) => {
      const user = usersById.get(member.userId);
      const displayName = user?.displayName ?? "Unknown member";

      return {
        id: member.userId,
        displayName,
        initials: getInitials(displayName),
      };
    }),
  }));

const currentUserInitials =
  mockData.partyDummyData?.party?.member?.find((member) => member.isCurrentUser)
    ?.initials ?? "LT";

const Archive = () => {
  usePageTitle("Archive");

  const navigate = useNavigate();

  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials={currentUserInitials} />

      <main className="ar_main" aria-labelledby="archive-title">
        <Heading as="h1" size="xl" id="archive-title">
          Archive
        </Heading>

        <Button
          type="button"
          variant="secondary"
          size="lg"
          className="ar_backButton"
          onClick={() => navigate("/party")}
        >
          Back
        </Button>

        {archivedParties.length > 0 ? (
          <section className="ar_grid" aria-label="Archived parties">
            {archivedParties.map((party) => (
              <ArchivedPartyCard key={party.id} party={party} />
            ))}
          </section>
        ) : (
          <Text variant="muted" className="ar_emptyState">
            No archived parties yet.
          </Text>
        )}
      </main>
    </>
  );
};

export default Archive;
