import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { Header, Heading, Link, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";

import "./styles.css";
import PartyCard from "./_components/PartyCard/PartyCard";
import DueTaskCard from "./_components/DueTaskCard/DueTaskCard";
import PartyActionCard from "./_components/PartyActionCard/PartyActionCard";
import JoinPartyModal from "./_components/JoinPartyModal/JoinPartyModal";
import { API_BASE_URL } from "../../utils/constants";

const getAuthToken = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw Object.assign(new Error("Authentication required"), { status: 401 });
  }

  return token;
};

// GET /api/party
const fetchParties = async () => {
  const response = await fetch(`${API_BASE_URL}/api/party`, {
    headers: { Authorization: `Bearer ${getAuthToken()}` },
  });

  if (!response.ok) {
    throw Object.assign(new Error("Unable to load parties"), {
      status: response.status,
    });
  }

  return await response.json();
};

// GET /api/party/tasks
const fetchDueTasks = async () => {
  const response = await fetch(`${API_BASE_URL}/api/party/tasks`, {
    headers: { Authorization: `Bearer ${getAuthToken()}` },
  });

  if (!response.ok) {
    throw Object.assign(new Error("Unable to load due tasks"), {
      status: response.status,
    });
  }

  return await response.json();
};

// PUT /api/party/tasks
const completeTask = async (taskId, isCompleted) => {
  const response = await fetch(`${API_BASE_URL}/api/party/tasks`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAuthToken()}`,
    },
    body: JSON.stringify({ taskId, isCompleted }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw Object.assign(new Error(data.error || "Unable to update task"), {
      status: response.status,
    });
  }

  return response.json();
};

const sessionErrorMessage =
  "Your session is missing or has expired. Please sign in again.";

const YourParties = () => {
  const navItems = [
    { label: "Party", to: "/party", end: true },
    { label: "Archive", to: "/archive" },
    { label: "Manual", to: "/manual" },
    { label: "Accessibility", to: "/accessibility" },
  ];

  usePageTitle("Your parties");

  const navigate = useNavigate();

  const [parties, setParties] = useState([]);
  const [dueTodayTasks, setDueTodayTasks] = useState([]);
  const [summary, setSummary] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  useEffect(() => {
    let isActive = true;

    const loadYourParties = async () => {
      try {
        const [partyData, taskData] = await Promise.all([
          fetchParties(),
          fetchDueTasks(),
        ]);

        if (!isActive) return;

        setParties(partyData.data?.parties ?? []);
        setSummary(partyData.data?.summary ?? null);
        setUser(partyData.data?.user ?? null);
        setDueTodayTasks(taskData.data?.tasksDueToday ?? []);
      } catch (requestError) {
        if (!isActive) return;
        if (requestError.status == 401) {
          localStorage.removeItem("token");
          navigate("/");
        } else {
          setError("Unable to load your parties. Please try again.");
        }
      } finally {
        if (isActive) setLoading(false);
      }
    };

    loadYourParties();

    return () => {
      isActive = false;
    };
  }, []);

  const playCue = (file) => {
    let sound = {};
    try {
      sound = JSON.parse(localStorage.getItem("soundPrefs") || "{}") ?? {};
    } catch {
      // Use defaults if saved preferences cannot be read.
    }

    if (sound.enabled === false || sound.questCompleted === false) return;
    const volume = Number.isFinite(sound.volume)
      ? Math.min(100, Math.max(0, sound.volume))
      : 70;

    try {
      const audio = new Audio(`/music/${file}`);
      audio.volume = volume / 100;
      audio.play().catch(() => {});
    } catch {
      // Audio availability must not affect a successful task update.
    }
  };

  const handleCompleteTask = async (taskId) => {
    const task = dueTodayTasks.find((t) => t._id === taskId);
    if (!task || task.isCompleted) return;

    setError("");
    setErrors((prev) => ({ ...prev, [taskId]: undefined }));
    setDueTodayTasks((prev) =>
      prev.map((t) => (t._id === taskId ? { ...t, isCompleted: true } : t)),
    );

    try {
      await completeTask(taskId, true);
      playCue("quest-completed.wav");
      setErrors((prev) => ({ ...prev, [taskId]: undefined }));

      try {
        const partyData = await fetchParties();
        setParties(partyData.data?.parties ?? []);
        setSummary(partyData.data?.summary ?? null);
        setUser(partyData.data?.user ?? null);
      } catch (requestError) {
        setError(
          requestError.status === 401
            ? sessionErrorMessage
            : "Task updated, but the party summary could not be refreshed. Please try again.",
        );
      }
    } catch (requestError) {
      setDueTodayTasks((prev) =>
        prev.map((currentTask) =>
          currentTask._id === taskId
            ? { ...currentTask, isCompleted: task.isCompleted }
            : currentTask,
        ),
      );
      setErrors((prev) => ({
        ...prev,
        [taskId]:
          requestError.status === 401
            ? sessionErrorMessage
            : requestError.message,
      }));
    }
  };

  if (loading) {
    return (
      <>
        <Header navItems={navItems} />
        <main className="yp_page">
          <section className="yp_content" aria-labelledby="your-parties-title">
            <Heading as="h1" size="xl" id="your-parties-title">
              Your parties
            </Heading>
            <Text role="status" aria-live="polite">
              Loading your parties...
            </Text>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <Header navItems={navItems} userInitials={user?.initials} />

      <main className="yp_page">
        <section className="yp_content" aria-labelledby="your-parties-title">
          <div className="yp_intro">
            <Heading as="h1" size="xl" id="your-parties-title">
              Your parties
            </Heading>
            {summary && (
              <Text variant="muted">
                {summary.totalParties} party(s) · {summary.totalQuestsWaiting}{" "}
                quest(s) waiting on you
              </Text>
            )}
          </div>

          {error && (
            <Text variant="error" role="alert">
              {error}
            </Text>
          )}

          <div className="yp_party_toolbar">
            <Link href="/archive" showArrow>
              Archived
            </Link>
          </div>

          {/* Party cards — data from GET /api/party */}
          <div className="yp_party_grid">
            {parties.map((party) => {
              return (
                <PartyCard
                  key={party._id}
                  name={party.name}
                  currentLevel={party.level}
                  xpTotal={party.levelXp}
                  openQuestCount={party.quests.totalOpenQuest}
                  yourQuestCount={party.quests.totalMyQuest}
                  nextDueLabel={party.quests.nextDue}
                  nextLevel={
                    party.reward
                      ? {
                          level: party.reward.nextLevel,
                          xpRequired: party.nextLevelXP,
                          reward: party.reward.description,
                        }
                      : null
                  }
                  members={party.members.map((m) => ({
                    id: m._id,
                    initials: m.initials,
                    displayName: m.initials,
                  }))}
                  onClick={() => navigate(`/party/detail/${party._id}`)}
                />
              );
            })}
          </div>

          <div className="yp_action_grid">
            <PartyActionCard
              title="Create a party"
              description="You'll be the party leader"
              iconName="plus"
              onClick={() => navigate("/party/create")}
            />
            <PartyActionCard
              title="Join with a code"
              description="Nine characters from a friend"
              onClick={() => setIsJoinModalOpen(true)}
            />
          </div>

          <JoinPartyModal
            isOpen={isJoinModalOpen}
            onClose={() => setIsJoinModalOpen(false)}
            onJoined={(partyId) => {
              setIsJoinModalOpen(false);
              navigate(`/party/detail/${partyId}`);
            }}
          />

          {/* Due today — data from GET /api/party/tasks */}
          <section className="yp_due_section" aria-labelledby="due-today-title">
            <Heading
              as="h2"
              size="md"
              id="due-today-title"
              className="yp_due_heading"
            >
              DUE TODAY, ACROSS EVERY PARTY
            </Heading>

            <div className="yp_due_list">
              {dueTodayTasks.length > 0 ? (
                dueTodayTasks.map((task) => (
                  <DueTaskCard
                    key={task._id}
                    title={task.title}
                    description={task.description}
                    partyName={task.partyName}
                    points={task.xp}
                    isCompleted={task.isCompleted}
                    error={errors[task._id]}
                    onComplete={() => handleCompleteTask(task._id)}
                  />
                ))
              ) : (
                <Text variant="muted">No quests are due today.</Text>
              )}
            </div>
          </section>
        </section>
      </main>
    </>
  );
};

export default YourParties;
