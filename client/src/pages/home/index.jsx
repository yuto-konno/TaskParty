import { Button, Header, Heading, Input, Link, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useState } from "react";

import AuthSection from "./_components/AuthSection";
import "./styles.css";

const Home = () => {
  usePageTitle("Sign in");

  const [activeSection, setActiveSection] = useState("signin");
  const [showSignInPassword, setShowSignInPassword] = useState(false);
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
              <form className="auth_form">
                <div className="auth_field">
                  <label htmlFor="signin-email" className="auth_label">
                    Email address
                  </label>

                  <Text size="sm" variant="muted">
                    Knock! Knock! Who are you?
                  </Text>

                  <Input
                    id="signin-email"
                    name="email"
                    type="email"
                    defaultValue="lukas@flinders.edu"
                    error="Unknown email"
                  />

                  <div className="auth_error" role="alert">
                    <span className="auth_error_icon" aria-hidden="true">
                      !
                    </span>

                    <Text size="sm" variant="error" bold>
                      We don't recognise this address. Check again, or create an
                      account instead.
                    </Text>
                  </div>
                </div>

                <div className="auth_field">
                  <label htmlFor="signin-password" className="auth_label">
                    Password
                  </label>

                  <Text size="sm" variant="muted">
                    At least 12 characters.
                  </Text>

                  <Input
                    id="signin-password"
                    name="password"
                    type={showSignInPassword ? "text" : "password"}
                    defaultValue="password123456"
                  />

                  <Button
                    type="button"
                    variant="secondary"
                    className="auth_show_password"
                    aria-pressed={showSignInPassword}
                    onClick={() => setShowSignInPassword(!showSignInPassword)}
                  >
                    {showSignInPassword ? "Hide password" : "Show password"}
                  </Button>
                </div>

                <div className="auth_actions">
                  <Button type="button" size="lg" className="auth_submit">
                    Sign in
                  </Button>

                  <Link href="#">Forgot your password?</Link>
                </div>
              </form>
            </AuthSection>

            <AuthSection
              step="2"
              title="Create an account"
              description="Get your name on the list and start a party yourself."
              isOpen={activeSection === "signup"}
              onToggle={() => setActiveSection("signup")}
            >
              <div className="auth_signup_placeholder">
                <Text>Create account form will go here.</Text>
              </div>
            </AuthSection>
          </div>

          <div className="auth_bottom_rule" aria-hidden="true" />
        </div>
      </main>
    </>
  );
};

export default Home;
