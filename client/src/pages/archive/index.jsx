import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Header, Heading, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import ArchivedPartyCard from "./_components/ArchivedPartyCard/ArchivedPartyCard";
import "./styles.css";
import { API_BASE_URL } from "../../utils/constants";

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

// GET /api/party/archive
const fetchArchivedParties = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE_URL}/api/party/archive`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(data.error || "Failed to load archived parties.");
  }

  return await response.json();
};

const Archive = () => {
  usePageTitle("Archive");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const navigate = useNavigate();
  const location = useLocation();
  const archivedName = location.state?.archivedName;
  const [parties, setParties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;

    const loadArchivedParties = async () => {
      setLoading(true);
      setLoadError("");

      try {
        const data = await fetchArchivedParties();

        if (!active) return;

        const mapped = (data.data?.parties ?? []).map((party) => ({
          id: party._id,
          name: party.name,
          level: party.level,
          questCount: party.totalQuest,
          archivedAt: party.achivedDate,
          archivedLabel: formatArchivedDate(party.achivedDate),
          members: (party.members ?? []).map((member) => ({
            id: member._id,
            initials: member.initials,
            displayName: member.initials,
          })),
        }));

        setParties(mapped);
      } catch (error) {
        if (active) {
          console.error(error);
          setLoadError(error.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadArchivedParties();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials={user?.displayName} />

      <main className="ar_main" aria-labelledby="archive-title">
        <Heading as="h1" size="xl" id="archive-title">
          Archive (Can't be undone)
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

        {archivedName && (
          <Text role="status" aria-live="polite" className="ar_confirmBanner">
            &ldquo;{archivedName}&rdquo; has been archived.
          </Text>
        )}

        {loading ? (
          <Text role="status" variant="muted" className="ar_emptyState">
            Loading archived parties...
          </Text>
        ) : loadError ? (
          <Text role="alert" className="ar_emptyState">
            {loadError}
          </Text>
        ) : parties.length > 0 ? (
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
