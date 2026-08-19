import { Button, Link } from "../../components";
import { useContrast } from "../../hooks/useContrast";
import { usePageTitle } from "../../hooks/usePageTitle";

const Parties = () => {
  // Set a title
  usePageTitle("Your Parties");

  // Test contrast
  const { isContrast, toggleContrast } = useContrast();

  return (
    <>
      Parties screen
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
