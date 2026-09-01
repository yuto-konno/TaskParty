import { useState } from "react";
import { Header, Heading, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import mockData from "./mockData.json";
import "./styles.css";

const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Activity", to: "/" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const Accessibility = () => {
  usePageTitle("Accessibility");

  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials={mockData.user.initials} />

      <main className="ac_container">
        <Heading as="h1" size="xl" className="ac_pageTitle">
          Accessibility
        </Heading>
        <Text variant="muted" className="ac_pageIntro">
          Changes apply straight away and are saved to your account.
        </Text>

        <div className="ac_columns">
          <section className="ac_panel">
            <Heading as="h2" size="sm" className="ac_panelTitle">Sound</Heading>
          </section>

          <section className="ac_panel">
            <Heading as="h2" size="sm" className="ac_panelTitle">Display</Heading>
          </section>

          <section className="ac_panel">
            <Heading as="h2" size="sm" className="ac_panelTitle">Screen reader</Heading>
          </section>
        </div>
      </main>
    </>
  );
};

export default Accessibility;