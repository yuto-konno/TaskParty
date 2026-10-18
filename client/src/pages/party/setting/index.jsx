import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import {
  Button,
  Heading,
  Input,
  Link,
  Select,
  Text,
} from "../../../components";
import { usePageTitle } from "../../../hooks/usePageTitle";
import PartyPreview from "./_components/PartyPreview/PartyPreview";
import RewardField from "./_components/RewardField/RewardField";
import { PARTY_TYPE_OPTIONS } from "../constants";
import "./styles.css";
import { API_BASE_URL } from "../../../utils/constants";

const createInitialRewards = (party) =>
  (party?.levels ?? []).map(({ level, xpRequired, reward }) => ({
    level,
    xpRequired,
    reward: reward ?? "",
  }));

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
  const [, , reloadData] = useOutletContext();
  const navigate = useNavigate();

  const [savedParty, setSavedParty] = useState(null);
  const [partyName, setPartyName] = useState("");
  const [partyType, setPartyType] = useState(
    PARTY_TYPE_OPTIONS[0]?.value ?? "",
  );
  const [rewards, setRewards] = useState([]);
  const [partyNameError, setPartyNameError] = useState("");
  const [formError, setFormError] = useState("");
  const [showRewardHelp, setShowRewardHelp] = useState(false);
  const [showSavedConfirmation, setShowSavedConfirmation] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");

  usePageTitle(
    savedParty?.name ? `${savedParty.name} settings` : "Party settings",
  );

  useEffect(() => {
    const controller = new AbortController();

    const loadPartySetting = async () => {
      const token = localStorage.getItem("token");

      setLoading(true);
      setLoadError("");

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/party/detail/${partyId}/setting`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load party settings.");
        }

        setSavedParty(data);
        setPartyName(data.name);
        setPartyType(data.partyType);
        setRewards(createInitialRewards(data));
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
          setLoadError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadPartySetting();

    return () => controller.abort();
  }, [partyId]);

  const currentLevel = calculateLevel(savedParty?.xpTotal ?? 0, rewards);
  const nextReward = rewards.find(({ level }) => level > currentLevel) ?? null;

  const leftRewards = rewards.slice(0, 5);
  const rightRewards = rewards.slice(5);
  const totalRewardXp = rewards.reduce(
    (total, reward) => total + reward.xpRequired,
    0,
  );

  const handlePartyNameChange = (event) => {
    const value = event.target.value;

    setPartyName(value);
    setShowSavedConfirmation(false);

    if (partyNameError && value) {
      setPartyNameError("");
    }
  };

  const handlePartyTypeChange = (event) => {
    setPartyType(event.target.value);
    setShowSavedConfirmation(false);
  };

  const handleRewardChange = (level, value) => {
    setShowSavedConfirmation(false);
    setRewards((currentRewards) =>
      currentRewards.map((reward) =>
        reward.level === level ? { ...reward, reward: value } : reward,
      ),
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedPartyName = partyName;

    if (!trimmedPartyName) {
      setPartyNameError("Enter a name for your party.");
      document.getElementById("party-setting-name")?.focus();
      return;
    }

    const token = localStorage.getItem("token");

    setSaving(true);
    setPartyNameError("");
    setFormError("");
    setShowSavedConfirmation(false);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/party/detail/${partyId}/setting`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: trimmedPartyName,
            partyType,
            levels: rewards.map(({ level, xpRequired, reward }) => ({
              level,
              xpRequired,
              reward: reward,
            })),
            showContributionToEveryone:
              savedParty?.showContributionToEveryone ?? false,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setFormError(data.error || "Failed to save party settings.");
        return;
      }

      setSavedParty(data);
      setPartyName(data.name);
      setPartyType(data.partyType);
      setRewards(createInitialRewards(data));
      setShowSavedConfirmation(true);
      reloadData();
    } catch (error) {
      console.error(error);
      setFormError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="ps_main">
        <Text role="status">Loading party settings...</Text>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="ps_main">
        <Text role="alert">{loadError}</Text>
        <Button
          type="button"
          variant="secondary"
          onClick={() => navigate(`/party/detail/${partyId}`)}
        >
          Back
        </Button>
      </main>
    );
  }

  return (
    <>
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
                  hint="Choose the category that best describes your party."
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
                        onChange={handleRewardChange}
                      />
                    ))}

                    <div className="ps_totalPanel">
                      <Text as="span" size="sm" bold>
                        Total
                      </Text>

                      <Text as="span" size="sm" variant="muted">
                        {totalRewardXp} XP to reach level 10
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
                questCount={savedParty?.questCount ?? 0}
                xpTotal={savedParty?.xpTotal ?? 0}
                nextReward={nextReward}
              />

              <div className="ps_actions">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  className="ps_actionButton"
                  onClick={() => navigate(`/party/detail/${partyId}`)}
                >
                  Back
                </Button>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="ps_actionButton"
                  disabled={saving || loading}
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
                  Changes to {savedParty?.name} saved.
                </Text>
              )}

              {formError && (
                <Text
                  role="alert"
                  className="ps_fieldError"
                >
                  {formError}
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
