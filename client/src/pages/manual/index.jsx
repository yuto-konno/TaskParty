import { useState } from "react";
import { Header, Heading, Text, FilterPill } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import "./styles.css";
//component imports
import Role from "./_components/Role/Role";
import Level from "./_components/Level/Level";
import Guide from "./_components/Guide/Guide";

const NAV_ITEMS = [
  { label: "Party", to: "/party" },
  { label: "Archive", to: "/archive" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

// section tabs
const SECTIONS = [
  { id: "roles", label: "Roles & permissions" },
  { id: "levels", label: "Levels & XP" },
  { id: "rewards", label: "Choosing rewards" },
  { id: "ending", label: "When a party ends" },
];

// text contents
const Manual = () => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  usePageTitle("Manual");

  // click section pill -> jump to the section
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);

  const handleSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(`mn-section-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials={user?.displayName} />

      <main className="mn_container">
        {/* Page title */}
        <Heading as="h1" size="xl" className="mn_pageTitle">
          Manual
        </Heading>
        <Text variant="muted" className="mn_pageIntro">
          How roles, levels and rewards work.
        </Text>

        {/* Section pills */}
        <div className="mn_pills" role="tablist" aria-label="Manual sections">
          {SECTIONS.map((s) => (
            <FilterPill
              key={s.id}
              label={s.label}
              active={activeSection === s.id}
              onClick={() => handleSection(s.id)}
            />
          ))}
        </div>

        <div className="mn_columns">
          <Role />
          <Level />
          <Guide />
        </div>
      </main>
    </>
  );
};

export default Manual;
