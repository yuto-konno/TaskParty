import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Header,
  Heading,
  Input,
  Link,
  Select,
  Text,
} from "../../../components";
import { usePageTitle } from "../../../hooks/usePageTitle";
import PartyPreview from "./_components/PartyPreview/PartyPreview";
import RewardField from "./_components/RewardField/RewardField";
import {
  createRewardRows,
  DEFAULT_PARTY_TYPE,
  PARTY_TYPE_OPTIONS,
  TOTAL_REWARD_XP,
} from "./constants";
import "./styles.css";

const NAV_ITEMS = [
  { label: "Party", to: "/party" },
  { label: "Activity", to: "/" },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const CreateParty = () => {
  usePageTitle("Create a party");

  const navigate = useNavigate();

  const [partyName, setPartyName] = useState("");
  const [partyType, setPartyType] = useState(DEFAULT_PARTY_TYPE);
  const [rewards, setRewards] = useState(() =>
    createRewardRows(DEFAULT_PARTY_TYPE),
  );
  const [partyNameError, setPartyNameError] = useState("");
  const [showRewardHelp, setShowRewardHelp] = useState(false);

  const firstReward =
    rewards.find(({ reward }) => reward.trim().length > 0) ?? null;

  const leftRewards = rewards.slice(0, 5);
  const rightRewards = rewards.slice(5);

  const handlePartyNameChange = (event) => {
    setPartyName(event.target.value);

    if (partyNameError && event.target.value.trim()) {
      setPartyNameError("");
    }
  };

  const handlePartyTypeChange = (event) => {
    const selectedType = event.target.value;
    const suggestedRewards = createRewardRows(selectedType);

    setPartyType(selectedType);
    setRewards((currentRewards) =>
      currentRewards.map((currentReward, index) => ({
        ...currentReward,
        placeholder: suggestedRewards[index].placeholder,
      })),
    );
  };

  const handleRewardChange = (level, value) => {
    setRewards((currentRewards) =>
      currentRewards.map((reward) =>
        reward.level === level ? { ...reward, reward: value } : reward,
      ),
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedPartyName = partyName.trim();

    if (!trimmedPartyName) {
      setPartyNameError("Enter a name for your party.");
      document.getElementById("create-party-name")?.focus();
      return;
    }

    const selectedType = PARTY_TYPE_OPTIONS.find(
      ({ value }) => value === partyType,
    );

    const createdParty = {
      _id: `local-party-${Date.now()}`,
      name: trimmedPartyName,
      partyType: selectedType?.label ?? "Study Group",
      xpTotal: 0,
      isArchived: false,
      levels: rewards.map(({ level, xpRequired, reward }) => ({
        level,
        xpRequired,
        reward: reward.trim(),
      })),
    };

    /*
     * Assessment 2.1 uses router state as a temporary hand-off to the Parties
     * screen. Assessment 2.2 will replace this with POST /api/party/create.
     */
    navigate("/party", { state: { createdParty } });
  };

  return (
    <>
      <Header navItems={NAV_ITEMS} userInitials="LT" />

      <main className="cp_main" aria-labelledby="create-party-title">
        <header className="cp_pageIntro">
          <Heading as="h1" size="xl" id="create-party-title">
            Create a <span className="cp_titleAccent">party</span>
          </Heading>

          <Text variant="muted" className="cp_subtitle">
            You will be the party leader!
          </Text>
        </header>

        <form className="cp_form" onSubmit={handleSubmit} noValidate>
          <div className="cp_layout">
            <div className="cp_formColumn">
              <section
                className="cp_detailsPanel"
                aria-label="Party information"
              >
                <div className="cp_fieldGroup">
                  <label className="cp_fieldLabel" htmlFor="create-party-name">
                    Party name
                  </label>

                  <Text
                    id="create-party-name-hint"
                    size="sm"
                    variant="muted"
                    className="cp_fieldHint"
                  >
                    What your group calls itself.
                  </Text>

                  <Input
                    id="create-party-name"
                    type="text"
                    value={partyName}
                    maxLength={80}
                    placeholder="Flat 20.01 - The Switch"
                    error={partyNameError}
                    aria-describedby={
                      partyNameError
                        ? "create-party-name-hint create-party-name-error"
                        : "create-party-name-hint"
                    }
                    className="cp_partyNameInput"
                    onChange={handlePartyNameChange}
                  />

                  {partyNameError && (
                    <Text
                      id="create-party-name-error"
                      size="sm"
                      className="cp_fieldError"
                      role="alert"
                    >
                      {partyNameError}
                    </Text>
                  )}
                </div>

                <Select
                  id="create-party-type"
                  label="What kind of party?"
                  hint="Only changes the example rewards we suggest."
                  options={PARTY_TYPE_OPTIONS}
                  value={partyType}
                  className="cp_partyTypeSelect"
                  onChange={handlePartyTypeChange}
                />
              </section>

              <section
                className="cp_rewardsSection"
                aria-labelledby="create-party-rewards-title"
              >
                <div className="cp_rewardsHeading">
                  <Heading as="h2" size="md" id="create-party-rewards-title">
                    Set your level rewards
                  </Heading>

                  <Link
                    showArrow
                    className="cp_rewardHelpLink"
                    aria-expanded={showRewardHelp}
                    aria-controls="create-party-reward-help"
                    onClick={() =>
                      setShowRewardHelp((currentlyVisible) => !currentlyVisible)
                    }
                  >
                    How to choose good rewards
                  </Link>
                </div>

                <Text variant="muted" className="cp_rewardsDescription">
                  Ten levels, agree together and accomplish together. A level
                  can be blank, it just passes quietly. The party leader can
                  edit these at any time.
                </Text>

                {showRewardHelp && (
                  <div id="create-party-reward-help" className="cp_rewardHelp">
                    <Text size="sm">
                      Choose realistic rewards that everyone agrees on, and make
                      larger rewards proportional to the effort needed for later
                      levels.
                    </Text>
                  </div>
                )}

                <div className="cp_rewardColumns">
                  <div className="cp_rewardColumn">
                    {leftRewards.map((reward) => (
                      <RewardField
                        key={reward.level}
                        level={reward.level}
                        xpRequired={reward.xpRequired}
                        value={reward.reward}
                        placeholder={reward.placeholder}
                        onChange={handleRewardChange}
                      />
                    ))}
                  </div>

                  <div className="cp_rewardColumn">
                    {rightRewards.map((reward) => (
                      <RewardField
                        key={reward.level}
                        level={reward.level}
                        xpRequired={reward.xpRequired}
                        value={reward.reward}
                        placeholder={reward.placeholder}
                        onChange={handleRewardChange}
                      />
                    ))}

                    <div className="cp_totalPanel">
                      <Text as="span" size="sm" bold>
                        Total
                      </Text>

                      <Text as="span" size="sm" variant="muted">
                        {TOTAL_REWARD_XP} XP to reach level 10
                      </Text>
                    </div>
                  </div>
                </div>
              </section>

              <section
                className="cp_endNotice"
                aria-labelledby="party-end-title"
              >
                <Heading
                  as="h2"
                  size="sm"
                  id="party-end-title"
                  className="cp_endNoticeTitle"
                >
                  When the party ends
                </Heading>

                <Text variant="muted" className="cp_endNoticeText">
                  A party archives itself when it reaches{" "}
                  <strong>level 10</strong>, or <strong>one year</strong> after
                  it was created—whichever comes first. Everyone can still read
                  the completed quests.
                </Text>
              </section>
            </div>

            <div className="cp_sidebar">
              <PartyPreview partyName={partyName} nextReward={firstReward} />

              <div className="cp_actions">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  className="cp_actionButton"
                  onClick={() => navigate("/party")}
                >
                  Back
                </Button>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="cp_actionButton"
                >
                  Create party
                </Button>
              </div>
            </div>
          </div>
        </form>
      </main>
    </>
  );
};

export default CreateParty;
