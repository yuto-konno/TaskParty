import { useState } from "react";
import { Header, Heading, Text, FilterPill } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import "./styles.css";
//component imports
import RewardTips from "./_components/RewardTips/RewardTips";
import Level from "./_components/Level/Level";

const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Activity", to: "/" },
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
const PERMISSIONS = [
  { action: "Create a quest", member: true, leader: true },
  { action: "Claim and complete any quest", member: true, leader: true },
  { action: "Edit someone else's quest", member: false, leader: true },
  { action: "Delete a quest", member: false, leader: true },
  { action: "Invite or remove members", member: false, leader: true },
  { action: "Rename or archive the party", member: false, leader: true },
  { action: "Change a level reward", member: false, leader: true },
  { action: "Show contribution to everyone", member: false, leader: true },
];

const Manual = () => {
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
      <Header navItems={NAV_ITEMS} userInitials='LT' />

      <main className='mn_container'>
        {/* Page title */}
        <Heading as='h1' size='xl' className='mn_pageTitle'>
          Manual
        </Heading>
        <Text variant='muted' className='mn_pageIntro'>
          How roles, levels and rewards work.
        </Text>

        {/* Section pills */}
        <div className='mn_pills' role='tablist' aria-label='Manual sections'>
          {SECTIONS.map((s) => (
            <FilterPill
              key={s.id}
              label={s.label}
              active={activeSection === s.id}
              onClick={() => handleSection(s.id)}
            />
          ))}
        </div>

        <div className='mn_columns'>
          {/* 1. Roles & permissions*/}
          <section id='mn-section-roles' className='mn_block'>
            <Heading as='h2' size='md' className='mn_blockTitle'>
              Roles &amp; permissions
            </Heading>
            <Text variant='muted' className='mn_blockIntro'>
              What members and party leaders are each allowed to do.
            </Text>

            <table className='mn_table'>
              <thead>
                <tr>
                  <th scope='col'>Action</th>
                  <th scope='col'>Member</th>
                  <th scope='col'>Party leader</th>
                </tr>
              </thead>
              <tbody>
                {PERMISSIONS.map((row) => (
                  <tr key={row.action}>
                    <td>{row.action}</td>
                    <td className={row.member ? "mn_yes" : "mn_no"}>
                      {row.member ? "Yes" : "No"}
                    </td>
                    <td className={row.leader ? "mn_yes" : "mn_no"}>
                      {row.leader ? "Yes" : "No"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/*2. Levels & XP*/}
          <Level />

          {/*3. Choosing rewards*/}
          <RewardTips />
        </div>
      </main>
    </>
  );
};

export default Manual;