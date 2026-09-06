import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

import { Badge, Button, Input, Modal, Text } from "../../../../components";

import "./JoinPartyModal.css";

const normaliseSegment = (value) =>
  value
    .replace(/[^a-zA-Z0-9]/g, "")
    .toUpperCase()
    .slice(0, 3);

const getCurrentLevel = (party) => {
  const sortedLevels = [...party.levels].sort(
    (firstLevel, secondLevel) => firstLevel.level - secondLevel.level,
  );

  let currentLevel = 1;

  sortedLevels.forEach((level) => {
    if (party.xpTotal >= level.xpRequired) {
      currentLevel = level.level;
    }
  });

  return currentLevel;
};

const getNextLevel = (party, currentLevel) =>
  party.levels.find((level) => level.level === currentLevel + 1) ?? null;

const formatCreatedDate = (dateString) =>
  new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(dateString));

const JoinPartyModal = ({
  isOpen,
  onClose,
  onJoin,
  parties,
  tasks,
  currentUserId,
}) => {
  const [segments, setSegments] = useState(["", "", ""]);

  const inputRefs = useRef([]);

  useEffect(() => {
    if (!isOpen) {
      setSegments(["", "", ""]);
      return;
    }

    setSegments(["", "", ""]);

    const focusTimer = window.setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 0);

    return () => window.clearTimeout(focusTimer);
  }, [isOpen]);

  const inviteCode = segments.join("");
  const isCodeComplete = inviteCode.length === 9;

  const matchingParty = isCodeComplete
    ? parties.find(
        (party) =>
          !party.isArchived && party.inviteCode?.toUpperCase() === inviteCode,
      )
    : null;

  const isAlreadyMember =
    matchingParty?.members.some((member) => member.userId === currentUserId) ??
    false;

  const foundParty = matchingParty && !isAlreadyMember ? matchingParty : null;

  const openQuestCount = foundParty
    ? tasks.filter(
        (task) =>
          task.partyId === foundParty._id && task.status !== "completed",
      ).length
    : 0;

  const currentLevel = foundParty ? getCurrentLevel(foundParty) : null;

  const nextLevel =
    foundParty && currentLevel ? getNextLevel(foundParty, currentLevel) : null;

  const handleSegmentChange = (index, value) => {
    const normalisedValue = normaliseSegment(value);

    setSegments((currentSegments) => {
      const nextSegments = [...currentSegments];
      nextSegments[index] = normalisedValue;
      return nextSegments;
    });

    if (normalisedValue.length === 3 && index < 2) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (
      event.key === "Backspace" &&
      segments[index].length === 0 &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    const pastedCode = event.clipboardData
      .getData("text")
      .replace(/[^a-zA-Z0-9]/g, "")
      .toUpperCase()
      .slice(0, 9);

    if (!pastedCode) {
      return;
    }

    event.preventDefault();

    setSegments([
      pastedCode.slice(0, 3),
      pastedCode.slice(3, 6),
      pastedCode.slice(6, 9),
    ]);

    if (pastedCode.length > 6) {
      inputRefs.current[2]?.focus();
    } else if (pastedCode.length > 3) {
      inputRefs.current[1]?.focus();
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!foundParty) {
      return;
    }

    onJoin(foundParty._id);
  };

  const showNotFound = isCodeComplete && !matchingParty;

  const showAlreadyMember = isCodeComplete && isAlreadyMember;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Join a party" size="md">
      <form className="yp_join_form" onSubmit={handleSubmit}>
        <Text as="p" size="sm" variant="muted" className="yp_join_description">
          Enter the nine characters someone shared with you. Case doesn&apos;t
          matter.
        </Text>

        <fieldset className="yp_join_fieldset">
          <legend className="yp_join_code_label">Invite code</legend>

          <div className="yp_join_inputs" onPaste={handlePaste}>
            {segments.map((segment, index) => (
              <div key={index} className="yp_join_segment_group">
                <Input
                  ref={(element) => {
                    inputRefs.current[index] = element;
                  }}
                  id={`join-code-${index + 1}`}
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  maxLength={3}
                  value={segment}
                  aria-label={`Invite code ${
                    index === 0 ? "first" : index === 1 ? "middle" : "last"
                  } three characters`}
                  error={showNotFound ? "Party not found" : undefined}
                  className="yp_join_segment"
                  onChange={(event) =>
                    handleSegmentChange(index, event.target.value)
                  }
                  onKeyDown={(event) => handleKeyDown(index, event)}
                />

                {index < 2 && (
                  <Text
                    as="span"
                    size="lg"
                    bold
                    className="yp_join_dash"
                    aria-hidden="true"
                  >
                    –
                  </Text>
                )}
              </div>
            ))}
          </div>
        </fieldset>

        {showNotFound && (
          <Text
            as="p"
            size="sm"
            variant="error"
            role="alert"
            className="yp_join_status"
          >
            Party not found. Try again.
          </Text>
        )}

        {showAlreadyMember && (
          <Text
            as="p"
            size="sm"
            variant="muted"
            role="status"
            className="yp_join_status"
          >
            You are already a member of this party.
          </Text>
        )}

        {foundParty && (
          <>
            <Text
              as="p"
              size="sm"
              variant="success"
              role="status"
              className="yp_join_status"
            >
              Party found!
            </Text>

            <div className="yp_join_party_card">
              <Badge variant="level" size="md" className="yp_join_party_level">
                LV {currentLevel}
              </Badge>

              <div className="yp_join_party_info">
                <Text as="p" size="md" bold className="yp_join_party_name">
                  {foundParty.name}
                </Text>

                <Text as="p" size="sm" variant="muted">
                  {foundParty.members.length} members · {openQuestCount} open
                  quests · created {formatCreatedDate(foundParty.createdAt)}
                </Text>

                <Text as="p" size="sm" variant="muted">
                  {nextLevel
                    ? `Working toward ${nextLevel.reward || `Level ${nextLevel.level}`}`
                    : "Maximum configured level reached"}
                </Text>
              </div>
            </div>

            <div className="yp_join_notice" role="note">
              <Text as="p" size="sm">
                Everyone in this party can see that you joined, and you can see
                its shared quests. You can leave the party later if needed.
              </Text>
            </div>
          </>
        )}

        <div className="yp_join_actions">
          <Button type="button" variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>

          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={!foundParty}
          >
            Join
          </Button>
        </div>
      </form>
    </Modal>
  );
};

JoinPartyModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onJoin: PropTypes.func.isRequired,
  currentUserId: PropTypes.string.isRequired,
  parties: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      xpTotal: PropTypes.number.isRequired,
      inviteCode: PropTypes.string.isRequired,
      isArchived: PropTypes.bool.isRequired,
      createdAt: PropTypes.string.isRequired,
      members: PropTypes.arrayOf(
        PropTypes.shape({
          userId: PropTypes.string.isRequired,
        }),
      ).isRequired,
      levels: PropTypes.arrayOf(
        PropTypes.shape({
          level: PropTypes.number.isRequired,
          xpRequired: PropTypes.number.isRequired,
          reward: PropTypes.string,
        }),
      ).isRequired,
    }),
  ).isRequired,
  tasks: PropTypes.arrayOf(
    PropTypes.shape({
      partyId: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default JoinPartyModal;
