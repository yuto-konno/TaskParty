import { Header, Heading, Link, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";

import mockData from "../home/mockData.json";

const CURRENT_USER_ID = "u3";

const YourParties = () => {
  usePageTitle("Your parties");

  const activeParties = mockData.parties.filter(
    (party) =>
      !party.isArchived &&
      party.members.some((member) => member.userId === CURRENT_USER_ID),
  );

  return (
    <>
      <Header
        logoHref="/party"
        rightSlot={<Link href="/accessibility">Accessibility options</Link>}
      />

      <main>
        <Heading as="h1" size="xl">
          Your parties
        </Heading>

        <Text variant="muted">Parties, people and quests.</Text>

        <div>
          {activeParties.map((party) => (
            <div key={party._id}>
              <Heading as="h2" size="md">
                {party.name}
              </Heading>

              <Text variant="muted">{party.partyType}</Text>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default YourParties;
