import { useState } from "react";
import { Button, Header, Heading, SubHeading } from "../../components";
import { useContrast } from "../../hooks/useContrast";
import { usePageTitle } from "../../hooks/usePageTitle";
// import JoinPartyModal from "./_components/JoinPartyModal/JoinPartyModal";
// import NewQuestModal from "./_components/NewQuestModal/NewQuestModal";

const NAV_ITEMS = [
  { label: "Party", to: "/party" },
  { label: "Demomodal", to: "/demomodal" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const DemoModal = () => {
  // Set a title
  usePageTitle("Your Parties");

  // Test contrast
  const { isContrast, toggleContrast } = useContrast();

  // Join party modal state
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  // New quest modal state
  const [isNewQuestOpen, setIsNewQuestOpen] = useState(false);

  const handleOnJoin = (payload, party) => {
    console.log("Joined party:", payload, party);
  };

  return (
    <>
      {/* Example Header */}
      <Header navItems={NAV_ITEMS} userInitials={"LT"} />
      {/* Example Heading */}
      <Heading as="h1" size="xl">
        Modal <SubHeading>screen</SubHeading>
      </Heading>
      <Button onClick={toggleContrast}>
        Demo {isContrast ? "Normal" : "Contrast"}
      </Button>
      {/* Join with a code */}
      <Button variant="secondary" onClick={() => setIsJoinModalOpen(true)}>
        Join with a code modal
      </Button>
      {/* New quest */}
      <Button variant="secondary" onClick={() => setIsNewQuestOpen(true)}>
        New quest modal
      </Button>
      Join Party Modal
      {/* <JoinPartyModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        onClick={handleOnJoin}
      /> */}
      {/* New Quest Modal */}
      {/* <NewQuestModal
        isOpen={isNewQuestOpen}
        onClose={() => setIsNewQuestOpen(false)}
        onCreate={(payload) => console.log("Quest created:", payload)}
      /> */}
    </>
  );
};

export default DemoModal;
