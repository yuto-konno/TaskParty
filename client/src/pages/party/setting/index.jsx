import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
  PARTY_TYPE_OPTIONS,
  TOTAL_REWARD_XP,
} from "./constants";
import mockData from "./mockData.json";
import "./styles.css";

const createNavItems = (partyId) => [
  { label: "Party", to: "/party", end: true },
  { label: "Activity", to: `/party/detail/${partyId}` },
  { label: "Manual", to: "/manual" },
  { label: "Accessibility", to: "/accessibility" },
];

const getInitials = (displayName) => {
  const nameParts = displayName.trim().split(/\s+/);

  if (nameParts.length === 1) {
    return nameParts[0].slice(0, 2).toUpperCase();
  }

  return `${nameParts[0][0]}${nameParts.at(-1)[0]}`.toUpperCase();
};

const createInitialRewards = (party) => {
  const suggestedRewards = createRewardRows(party.partyType);

  return suggestedRewards.map((suggestedReward) => {
    const savedReward = party.levels.find(
      ({ level }) => level === suggestedReward.level,
    );

    return {
      ...suggestedReward,
      xpRequired: savedReward?.xpRequired ?? suggestedReward.xpRequired,
      reward: savedReward?.reward ?? "",
    };
  });
};

const calculateLevel = (xpTotal, rewards) => {
  let currentLevel = 1;
  let cumulativeXp = 0;

  for (const reward of rewards) {
    cumulativeXp += reward.xpRequired;

    if (xpTotal < cumulativeXp) break;

    currentLevel = reward.level;
  }

  return currentLevel;
};

const PartySetting = () => {
  const { partyId } = useParams();
  const navigate = useNavigate();

  const sourceParty =
    mockData.parties.find((party) => party._id === partyId) ??
    mockData.parties[0];

  const currentUser = mockData.users.find(
    (user) => user._id === mockData.currentUserId,
  );

  usePageTitle(`${sourceParty.name} settings`);

  const [savedParty, setSavedParty] = useState(sourceParty);
  const [partyName, setPartyName] = useState(sourceParty.name);
  const [partyType, setPartyType] = useState(sourceParty.partyType);
  const [rewards, setRewards] = useState(() =>
    createInitialRewards(sourceParty),
  );
  const [partyNameError, setPartyNameError] = useState("");
  const [showRewardHelp, setShowRewardHelp] = useState(false);
  const [showSavedConfirmation, setShowSavedConfirmation] = useState(false);

  const currentLevel = calculateLevel(sourceParty.xpTotal, rewards);
  const nextReward = rewards.find(({ level }) => level > currentLevel) ?? null;

  const leftRewards = rewards.slice(0, 5);
  const rightRewards = rewards.slice(5);

  const handlePartyNameChange = (event) => {
    const value = event.target.value;

    setPartyName(value);
    setShowSavedConfirmation(false);

    if (partyNameError && value.trim()) {
      setPartyNameError("");
    }
  };

  const handlePartyTypeChange = (event) => {
    const selectedType = event.target.value;
    const suggestedRewards = createRewardRows(selectedType);

    setPartyType(selectedType);
    setShowSavedConfirmation(false);
    setRewards((currentRewards) =>
      currentRewards.map((currentReward, index) => ({
        ...currentReward,
        placeholder: suggestedRewards[index].placeholder,
      })),
    );
  };

  const handleRewardChange = (level, value) => {
    setShowSavedConfirmation(false);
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
      document.getElementById("party-setting-name")?.focus();
      return;
    }

    setPartyName(trimmedPartyName);
    setSavedParty({
      ...savedParty,
      name: trimmedPartyName,
      partyType,
      levels: rewards.map(({ level, xpRequired, reward }) => ({
        level,
        xpRequired,
        reward: reward.trim(),
      })),
    });
    setShowSavedConfirmation(true);
  };

  return (
    <>
      <Header
        navItems={createNavItems(sourceParty._id)}
        userInitials={getInitials(currentUser?.displayName ?? "LT")}
      />

      <main className="ps_main" aria-labelledby="party-setting-title">
        <header className="ps_pageIntro">
          <Heading as="h1" size="xl" id="party-setting-title">
            Setting
          </Heading>

          <Text variant="muted" className="ps_subtitle">
            You are the party leader!
          </Text>
        </header>

        <form className="ps_form" onSubmit={handleSubmit} noValidate>
          <div className="ps_layout">
            <div className="ps_formColumn">
              <section
                className="ps_detailsPanel"
                aria-label="Party information"
              >
                <div className="ps_fieldGroup">
                  <label className="ps_fieldLabel" htmlFor="party-setting-name">
                    Party name
                  </label>

                  <Text
                    id="party-setting-name-hint"
                    size="sm"
                    variant="muted"
                    className="ps_fieldHint"
                  >
                    What your group calls itself.
                  </Text>

                  <Input
                    id="party-setting-name"
                    type="text"
                    value={partyName}
                    maxLength={80}
                    placeholder="Party name"
                    error={partyNameError}
                    aria-describedby={
                      partyNameError
                        ? "party-setting-name-hint party-setting-name-error"
                        : "party-setting-name-hint"
                    }
                    className="ps_partyNameInput"
                    onChange={handlePartyNameChange}
                  />

                  {partyNameError && (
                    <Text
                      id="party-setting-name-error"
                      size="sm"
                      className="ps_fieldError"
                      role="alert"
                    >
                      {partyNameError}
                    </Text>
                  )}
                </div>

                <Select
                  id="party-setting-type"
                  label="What kind of party?"
                  hint="Only changes the example rewards we suggest."
                  options={PARTY_TYPE_OPTIONS}
                  value={partyType}
                  className="ps_partyTypeSelect"
                  onChange={handlePartyTypeChange}
                />
              </section>

              <section
                className="ps_rewardsSection"
                aria-labelledby="party-setting-rewards-title"
              >
                <div className="ps_rewardsHeading">
                  <Heading as="h2" size="md" id="party-setting-rewards-title">
                    Set your level rewards
                  </Heading>

                  <Link
                    showArrow
                    className="ps_rewardHelpLink"
                    aria-expanded={showRewardHelp}
                    aria-controls="party-setting-reward-help"
                    onClick={() =>
                      setShowRewardHelp((currentlyVisible) => !currentlyVisible)
                    }
                  >
                    How to choose good rewards
                  </Link>
                </div>

                <Text variant="muted" className="ps_rewardsDescription">
                  Ten levels, agree together and accomplish together. A level
                  can be blank, it just passes quietly. The party leader can
                  edit these at any time.
                </Text>

                {showRewardHelp && (
                  <div id="party-setting-reward-help" className="ps_rewardHelp">
                    <Text size="sm">
                      Choose realistic rewards that everyone agrees on, and make
                      larger rewards proportional to the effort needed for later
                      levels.
                    </Text>
                  </div>
                )}

                <div className="ps_rewardColumns">
                  <div className="ps_rewardColumn">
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

                  <div className="ps_rewardColumn">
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

                    <div className="ps_totalPanel">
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
            </div>

            <aside
              className="ps_sidebar"
              aria-label="Party preview and actions"
            >
              <PartyPreview
                partyName={partyName}
                level={currentLevel}
                questCount={sourceParty.questCount}
                xpTotal={sourceParty.xpTotal}
                nextReward={nextReward}
              />

              <div className="ps_actions">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  className="ps_actionButton"
                  onClick={() => navigate(`/party/detail/${sourceParty._id}`)}
                >
                  Back
                </Button>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="ps_actionButton"
                >
                  Save changes
                </Button>
              </div>

              {showSavedConfirmation && (
                <Text
                  role="status"
                  aria-live="polite"
                  className="ps_saveStatus"
                >
                  Changes to {savedParty.name} saved locally.
                </Text>
              )}
            </aside>
          </div>
        </form>
      </main>
    </>
  );
};

export default PartySetting;
