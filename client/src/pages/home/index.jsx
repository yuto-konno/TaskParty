import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Header, Heading, Link, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";

import AuthSection from "./_components/AuthSection/AuthSection";
import CreateAccount from "./_components/CreateAccount/CreateAccount";
import SignIn from "./_components/SignIn/SignIn";
import mockData from "./mockData.json";

import "./styles.css";

const Home = () => {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("signin");

  const [users, setUsers] = useState(mockData.users);

  usePageTitle(activeSection === "signin" ? "Sign in" : "Sign up");

  const handleAuthenticationSuccess = () => {
    navigate("/party");
  };

  const handleCreateUser = (newUser) => {
    setUsers((currentUsers) => [...currentUsers, newUser]);

    navigate("/party");
  };

  return (
    <>
      <Header
        logoHref="/home"
        rightSlot={<Link href="/accessibility">Accessibility options</Link>}
      />

      <main className="auth_page">
        <div className="auth_content">
          <section className="auth_hero" aria-labelledby="auth-main-title">
            <Heading
              as="h1"
              size="xl"
              id="auth-main-title"
              className="auth_title"
            >
              Everything is better with a{" "}
              <span className="auth_title_accent">party</span>.
            </Heading>

            <Text size="lg" variant="muted" className="auth_subtitle">
              Share a task list with your peers to earn XP to level up and get
              the rewards together.
            </Text>
          </section>

          <div className="auth_sections">
            <AuthSection
              step="1"
              title="Sign in"
              description="Come back to your parties!"
              isOpen={activeSection === "signin"}
              onToggle={() => setActiveSection("signin")}
            >
              <SignIn users={users} onSuccess={handleAuthenticationSuccess} />
            </AuthSection>

            <AuthSection
              step="2"
              title={
                activeSection === "signup" ? "Sign up" : "Create an account"
              }
              description="Get your name on the list and start a party yourself."
              isOpen={activeSection === "signup"}
              onToggle={() => setActiveSection("signup")}
            >
              <CreateAccount users={users} onCreateUser={handleCreateUser} />
            </AuthSection>
          </div>

          <div className="auth_bottom_rule" aria-hidden="true" />
        </div>
      </main>
    </>
  );
};

export default Home;
