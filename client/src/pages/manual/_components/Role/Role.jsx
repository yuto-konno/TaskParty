import { Text, Heading } from "../../../../components";
import "./styles.css";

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

const RolesTable = () => {
  return (
    <section id="mn-section-roles" className="mn_block">
      <Heading as="h2" size="md" className="mn_blockTitle">
        Roles &amp; permissions
      </Heading>
      <Text variant="muted" className="mn_blockIntro">
        What members and party leaders are each allowed to do.
      </Text>

      <table className="mn_table">
        <thead>
          <tr>
            <th scope="col">Action</th>
            <th scope="col">Member</th>
            <th scope="col">Party leader</th>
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
  );
};

export default RolesTable;