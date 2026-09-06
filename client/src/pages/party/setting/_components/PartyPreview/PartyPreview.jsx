import PropTypes from "prop-types";
import { Badge, Heading, Text } from "../../../../../components";
import "./styles.css";

const PartyPreview = ({
  partyName,
  level,
  questCount,
  xpTotal,
  nextReward,
}) => {
  const trimmedPartyName = partyName.trim();
  const hasPartyName = trimmedPartyName.length > 0;
  const hasNextReward = Boolean(nextReward?.reward?.trim());

  const displayName = hasPartyName ? trimmedPartyName : "Party name";
  const nextRewardLevel = nextReward?.level ?? Math.min(level + 1, 10);
  const nextRewardText = hasNextReward
    ? nextReward.reward
    : "No reward set yet";

  return (
    <section
      className="ps_preview"
      aria-labelledby="party-setting-preview-title"
    >
      <Text as="p" size="sm" bold className="ps_previewEyebrow">
        Preview
      </Text>

      <div className="ps_previewHeader">
        <Heading
          as="h2"
          size="md"
          id="party-setting-preview-title"
          className={`ps_previewTitle${
            hasPartyName ? "" : " ps_previewTitleEmpty"
          }`}
        >
          {displayName}
        </Heading>

        <Badge variant="level" size="sm" className="ps_previewLevel">
          LV {level}
        </Badge>
      </div>

      <div className="ps_previewStats" aria-label="Party statistics">
        <Text as="span" size="sm">
          <strong>{questCount}</strong> {questCount === 1 ? "quest" : "quests"}
        </Text>

        <Text as="span" size="sm">
          <strong>{xpTotal}</strong> XP
        </Text>
      </div>

      <div className="ps_previewReward">
        <Text as="p" size="sm" bold className="ps_previewRewardLabel">
          Next reward · Level {nextRewardLevel}
        </Text>

        <Text
          as="p"
          size="sm"
          bold
          className={`ps_previewRewardText${
            hasNextReward ? "" : " ps_previewRewardTextEmpty"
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
  level: PropTypes.number.isRequired,
  questCount: PropTypes.number.isRequired,
  xpTotal: PropTypes.number.isRequired,
  nextReward: PropTypes.shape({
    level: PropTypes.number.isRequired,
    reward: PropTypes.string.isRequired,
  }),
};

export default PartyPreview;
