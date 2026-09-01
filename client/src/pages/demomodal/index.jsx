import { useState } from "react";
import { Button, Header, Heading, Link, SubHeading } from "../../components";
import { useContrast } from "../../hooks/useContrast";
import { usePageTitle } from "../../hooks/usePageTitle";
import JoinPartyModal from "./_components/JoinPartyModal/JoinPartyModal";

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

  const handleOnJoin = (payload, party) => {
    console.log("Joined party:", payload, party);
  };

  return (
    <>
      {/* Example Header */}
      <Header navItems={NAV_ITEMS} userInitials={"LT"} />

      {/* Example Heading */}
      <Heading as='h1' size='xl'>
        Modal <SubHeading>screen</SubHeading>
      </Heading>

      <Button onClick={toggleContrast}>
        Demo {isContrast ? "Normal" : "Contrast"}
      </Button>

      {/* Join with a code */}
      <Button variant='secondary' onClick={() => setIsJoinModalOpen(true)}>
        Join with a code modal
      </Button>

      {/* Join Party Modal */}
      <JoinPartyModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        onClick={handleOnJoin}
      />
    </>
  );
};

export default DemoModal;
