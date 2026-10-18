import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header, Heading, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import AuthSection from "./_components/AuthSection/AuthSection";
import CreateAccount from "./_components/CreateAccount/CreateAccount";
import SignIn from "./_components/SignIn/SignIn";
import "./styles.css";

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectMessage = location.state?.message;

  const [activeSection, setActiveSection] = useState("signin");

  usePageTitle(activeSection === "signup" ? "Sign up" : "Sign in");

  const handleSignInSuccess = () => {
    navigate("/party");
  };

  const handleCreateAccountSuccess = () => {
    navigate("/party");
  };

  return (
    <>
      <Header logoHref="/" />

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
              <span className="auth_title_accent"> party</span>
            </Heading>

            <Text size="lg" variant="muted" className="auth_subtitle">
              Share a task list with your peers to earn XP to level up and get
              the rewards together.
            </Text>
            {redirectMessage && (
              <Text variant="error" className="auth_redirect_notice">
                {redirectMessage}
              </Text>
            )}
          </section>

          <div className="auth_sections">
            <AuthSection
              step="1"
              title="Sign in"
              description="Come back to your parties!"
              isOpen={activeSection === "signin"}
              onToggle={() =>
                setActiveSection((prev) => (prev === "signin" ? null : "signin"))
              }
            >
              <SignIn onSuccess={handleSignInSuccess} />
            </AuthSection>

            <AuthSection
              step="2"
              title={
                activeSection === "signup" ? "Sign up" : "Create an account"
              }
              description="Get your name on the list and start a party yourself."
              isOpen={activeSection === "signup"}
              onToggle={() =>
                setActiveSection((prev) => (prev === "signup" ? null : "signup"))
              }
            >
              <CreateAccount onSuccess={handleCreateAccountSuccess} />
            </AuthSection>
          </div>

          <div className="auth_bottom_rule" aria-hidden="true" />
        </div>
      </main>
    </>
  );
};

export default Home;
