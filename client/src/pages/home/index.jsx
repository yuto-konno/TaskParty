import { Button, Header, Heading, Input, Link, Text } from "../../components";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import mockData from "../../api/mockData.json";

import AuthSection from "./_components/AuthSection";
import "./styles.css";

const Home = () => {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("signin");
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);

  const [users, setUsers] = useState(mockData.users);

  const [signInError, setSignInError] = useState("");

  const [signInForm, setSignInForm] = useState({
    email: "",
    password: "",
  });

  const [signUpForm, setSignUpForm] = useState({
    email: "",
    password: "",
  });

  const [signUpErrors, setSignUpErrors] = useState({
    email: "",
    password: "",
  });

  const handleSignInChange = (event) => {
    const { name, value } = event.target;

    setSignInForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
    setSignInError("");
  };

  const handleSignInSubmit = (event) => {
    event.preventDefault();

    const normalizedEmail = signInForm.email.trim().toLowerCase();

    const matchedUser = users.find(
      (user) => user.email.toLowerCase() === normalizedEmail,
    );

    if (!matchedUser) {
      setSignInError("email");
      return;
    }

    if (matchedUser.password !== signInForm.password) {
      setSignInError("password");
      return;
    }

    setSignInError("");
    navigate("/party");
  };

  const handleSignUpChange = (event) => {
    const { name, value } = event.target;

    setSignUpForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setSignUpErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }));
  };

  const handleSignUpSubmit = (event) => {
    event.preventDefault();

    const normalizedEmail = signUpForm.email.trim().toLowerCase();

    const newErrors = {
      email: "",
      password: "",
    };

    const emailAlreadyExists = users.some(
      (user) => user.email.toLowerCase() === normalizedEmail,
    );

    if (emailAlreadyExists) {
      newErrors.email = "This email is already registered.";
    }

    if (signUpForm.password.length < 12) {
      newErrors.password = "Password must contain at least 12 characters.";
    }

    if (newErrors.email || newErrors.password) {
      setSignUpErrors(newErrors);
      return;
    }

    const newUser = {
      _id: `local-${Date.now()}`,
      displayName: normalizedEmail.split("@")[0],
      email: normalizedEmail,
      password: signUpForm.password,
    };

    setUsers((currentUsers) => [...currentUsers, newUser]);

    setSignUpErrors({
      email: "",
      password: "",
    });

    navigate("/party");
  };

  usePageTitle(activeSection === "signin" ? "Sign in" : "Sign up");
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
              <form className="auth_form" onSubmit={handleSignInSubmit}>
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
                    value={signInForm.email}
                    onChange={handleSignInChange}
                    error={
                      signInError === "email" ? "Unknown email" : undefined
                    }
                  />

                  {signInError === "email" && (
                    <div className="auth_error" role="alert">
                      <span className="auth_error_icon" aria-hidden="true">
                        !
                      </span>

                      <Text size="sm" variant="error" bold>
                        We don't recognise this address. Check again, or create
                        an account instead.
                      </Text>
                    </div>
                  )}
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
                    value={signInForm.password}
                    onChange={handleSignInChange}
                    error={
                      signInError === "password"
                        ? "Incorrect password"
                        : undefined
                    }
                  />

                  {signInError === "password" && (
                    <div className="auth_error" role="alert">
                      <span className="auth_error_icon" aria-hidden="true">
                        !
                      </span>

                      <Text size="sm" variant="error" bold>
                        That password doesn't match this account. Try again.
                      </Text>
                    </div>
                  )}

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
                  <Button type="submit" size="lg" className="auth_submit">
                    Sign in
                  </Button>

                  <Link href="#">Forgot your password?</Link>
                </div>
              </form>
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
              <form className="auth_form" onSubmit={handleSignUpSubmit}>
                <div className="auth_field">
                  <label htmlFor="signup-email" className="auth_label">
                    Email address
                  </label>

                  <Text size="sm" variant="muted">
                    Knock! Knock! Who are you?
                  </Text>

                  <Input
                    id="signup-email"
                    name="email"
                    type="email"
                    value={signUpForm.email}
                    onChange={handleSignUpChange}
                    error={signUpErrors.email || undefined}
                  />

                  {signUpErrors.email && (
                    <div className="auth_error" role="alert">
                      <span className="auth_error_icon" aria-hidden="true">
                        !
                      </span>

                      <Text size="sm" variant="error" bold>
                        {signUpErrors.email}
                      </Text>
                    </div>
                  )}
                </div>

                <div className="auth_field">
                  <label htmlFor="signup-password" className="auth_label">
                    Password
                  </label>

                  <Text size="sm" variant="muted">
                    At least 12 characters.
                  </Text>

                  <Input
                    id="signup-password"
                    name="password"
                    type={showSignUpPassword ? "text" : "password"}
                    value={signUpForm.password}
                    onChange={handleSignUpChange}
                    error={signUpErrors.password || undefined}
                  />

                  {signUpErrors.password && (
                    <div className="auth_error" role="alert">
                      <span className="auth_error_icon" aria-hidden="true">
                        !
                      </span>

                      <Text size="sm" variant="error" bold>
                        {signUpErrors.password}
                      </Text>
                    </div>
                  )}

                  <Button
                    type="button"
                    variant="secondary"
                    className="auth_show_password"
                    aria-pressed={showSignUpPassword}
                    onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                  >
                    {showSignUpPassword ? "Hide password" : "Show password"}
                  </Button>
                </div>

                <div className="auth_actions">
                  <Button type="submit" size="lg" className="auth_submit">
                    Create an account
                  </Button>
                </div>
              </form>
            </AuthSection>
          </div>

          <div className="auth_bottom_rule" aria-hidden="true" />
        </div>
      </main>
    </>
  );
};

export default Home;
