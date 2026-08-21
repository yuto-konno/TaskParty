import { Button, Header, Heading, Link, SubHeading } from "../../components";
import { useContrast } from "../../hooks/useContrast";
import { usePageTitle } from "../../hooks/usePageTitle";

const NAV_ITEMS = [
  { label: "Party", to: "/party", end: true },
  { label: "Activity", to: "/" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const Parties = () => {
  // Set a title
  usePageTitle("Your Parties");

  // Test contrast
  const { isContrast, toggleContrast } = useContrast();

  return (
    <>
      {/* Example Header */}
      <Header navItems={NAV_ITEMS} />

      {/* Example Heading */}
      <Heading as='h1' size='xl'>
        Parties <SubHeading>screen</SubHeading>
      </Heading>

      <Link href='/party/detail/testgroup8parrty' className='yp_testLink'>
        Party detail
      </Link>
      <Button onClick={toggleContrast}>
        Demo {isContrast ? "Normal" : "Contrast"}
      </Button>
    </>
  );
};

export default Parties;
