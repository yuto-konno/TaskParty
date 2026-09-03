import PropTypes from "prop-types";
import { Badge, Heading, Text } from "../../../../../components";
import "./styles.css";

const PartyPreview = ({ partyName, nextReward }) => {
  const trimmedPartyName = partyName.trim();
  const hasPartyName = trimmedPartyName.length > 0;
  const hasNextReward = Boolean(nextReward?.reward?.trim());

  const displayName = hasPartyName ? trimmedPartyName : "Your party name";
  const nextRewardLevel = nextReward?.level ?? 2;
  const nextRewardText = hasNextReward
    ? nextReward.reward
    : "No reward set yet";

  return (
    <section
      className="cp_preview"
      aria-labelledby="create-party-preview-title"
    >
      <Text as="p" size="sm" bold className="cp_previewEyebrow">
        Preview
      </Text>

      <div className="cp_previewHeader">
        <Heading
          as="h2"
          size="md"
          id="create-party-preview-title"
          className={`cp_previewTitle${
            hasPartyName ? "" : " cp_previewTitleEmpty"
          }`}
        >
          {displayName}
        </Heading>

        <Badge variant="level" size="sm" className="cp_previewLevel">
          LV 1
        </Badge>
      </div>

      <div className="cp_previewStats" aria-label="Party statistics">
        <Text as="span" size="sm">
          <strong>0</strong> quests
        </Text>

        <Text as="span" size="sm">
          <strong>0</strong> XP
        </Text>
      </div>

      <div className="cp_previewReward">
        <Text as="p" size="sm" bold className="cp_previewRewardLabel">
          Next reward · Level {nextRewardLevel}
        </Text>

        <Text
          as="p"
          size="sm"
          bold
          className={`cp_previewRewardText${
            hasNextReward ? "" : " cp_previewRewardTextEmpty"
          }`}
        >
          {nextRewardText}
        </Text>
      </div>
    </section>
  );
};

PartyPreview.propTypes = {
  partyName: PropTypes.string.isRequired,
  nextReward: PropTypes.shape({
    level: PropTypes.number.isRequired,
    reward: PropTypes.string.isRequired,
  }),
};

export default PartyPreview;
