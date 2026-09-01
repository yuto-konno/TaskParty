import { useState } from "react";
import { Header, Heading, Text, FilterPill } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import "./styles.css";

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

const LEVELS = [
  { level: 2, step: 20, total: 20 },
  { level: 3, step: 40, total: 60 },
  { level: 4, step: 60, total: 120 },
  { level: 5, step: 80, total: 200 },
  { level: 6, step: 100, total: 300 },
  { level: 7, step: 120, total: 420 },
  { level: 8, step: 140, total: 560 },
  { level: 9, step: 160, total: 720 },
  { level: 10, step: 180, total: 900 },
];

const REWARD_TIPS = [
  {
    title: "Pick something you all actually want.",
    body: "A reward nobody cares about is worse than no reward.",
  },
  {
    title: "Keep the early ones small and soon.",
    body: "Level 2 costs 20 XP, which is a few quests. Coffee, not a holiday.",
  },
  {
    title: "Make them things you do together.",
    body: "The reward should be the group in a room, not a prize an individual takes home.",
  },
  {
    title: "Don't make them cost money someone can't spend.",
    body: "A reward that quietly excludes a member is a punishment for that member.",
  },
  {
    title: "Leave levels blank if you want.",
    body: "Not every step needs a prize. An unset level still passes.",
  },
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
          <section id='mn-section-levels' className='mn_block'>
            <Heading as='h2' size='md' className='mn_blockTitle'>
              Levels &amp; XP
            </Heading>
            <Text variant='muted' className='mn_blockIntro'>
              Ten levels. Each step costs 20 XP more than the last.
            </Text>

            <table className='mn_table'>
              <thead>
                <tr>
                  <th scope='col'>Level</th>
                  <th scope='col'>XP for this level</th>
                  <th scope='col'>Total XP</th>
                </tr>
              </thead>
              <tbody>
                {LEVELS.map((row) => (
                  <tr key={row.level}>
                    <td>Level {row.level}</td>
                    <td className='mn_num'>{row.step}</td>
                    <td className='mn_num'>{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <Text variant='muted' size='sm' className='mn_note'>
              Quests are worth 5, 10, 20 or 40 XP. Reaching level 10 takes
              roughly 60 quests, about a semester for a study group.
            </Text>

            {/*party ends frame */}
            <div id='mn-section-ending' className='mn_callout' role='note'>
              <Heading as='h3' size='sm' className='mn_calloutTitle'>
                When a party ends
              </Heading>
              <Text size='sm' className='mn_calloutBody'>
                A party archives itself at level 10, or one year after it was
                created, whichever comes first, because no party lasts forever.
                Archived parties are read-only: the quests, the XP and the
                activity history stay, and no new quests can be added. Start a
                fresh party to keep going.
              </Text>
            </div>
          </section>

          {/*3. Choosing rewards*/}
          <section id='mn-section-rewards' className='mn_block'>
            <Heading as='h2' size='md' className='mn_blockTitle'>
              How to choose good rewards
            </Heading>

            <ol className='mn_tips'>
              {REWARD_TIPS.map((tip, i) => (
                <li key={tip.title} className='mn_tip'>
                  <span className='mn_tipNum' aria-hidden='true'>
                    {i + 1}
                  </span>
                  <span className='mn_tipText'>
                    <Text as='span' bold className='mn_tipTitle'>
                      {tip.title}
                    </Text>{" "}
                    <Text as='span' variant='muted' className='mn_tipBody'>
                      {tip.body}
                    </Text>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
    </>
  );
};

export default Manual;