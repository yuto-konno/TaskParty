import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Header, Heading, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import ArchivedPartyCard from "./_components/ArchivedPartyCard/ArchivedPartyCard";
import mockData from "./mockData.json";
import "./styles.css";

const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Archive", to: "/archive" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const formatArchivedDate = (value) => {
  const date = new Date(value);
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    year: "2-digit",
    timeZone: "UTC",
  }).format(date);
};

// TODO: API
// GET /api/party/archive
const fetchArchivedParties = async () => {
  return mockData;
};

const Archive = () => {
  usePageTitle("Archive");

  const navigate = useNavigate();
  const [parties, setParties] = useState([]);

  useEffect(() => {
    fetchArchivedParties().then((data) => {
      const mapped = (data.data?.parties ?? []).map((party) => ({
        id: party._id,
        name: party.name,
        level: party.level,
        questCount: party.totalQuest,
        archivedAt: party.achivedDate,
        archivedLabel: formatArchivedDate(party.achivedDate),
        members: party.members.map((m) => ({
          id: m._id,
          initials: m.initials,
          displayName: m.initials,
        })),
      }));
      setParties(mapped);
    });
  }, []);

  return (
    <>
      <Header logoHref="/" navItems={NAV_ITEMS} userInitials="LT" />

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

        {parties.length > 0 ? (
          <section className="ar_grid" aria-label="Archived parties">
            {parties.map((party) => (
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
