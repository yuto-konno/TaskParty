import { useState } from "react";
import PropTypes from "prop-types";

import { Button, Input, Text } from "../../../../components";

import "./styles.css";

const SignIn = ({ users, onSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedEmail = form.email.trim().toLowerCase();

    const matchedUser = users.find(
      (user) => user.email.toLowerCase() === normalizedEmail,
    );

    if (!matchedUser) {
      setError("email");
      return;
    }

    if (matchedUser.password !== form.password) {
      setError("password");
      return;
    }

    setError("");
    onSuccess();
  };

  return (
    <form className="auth_form signin_form" onSubmit={handleSubmit}>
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
          value={form.email}
          onChange={handleChange}
          error={error === "email" ? "Unknown email" : undefined}
        />

        {error === "email" && (
          <div className="auth_error" role="alert">
            <span className="auth_error_icon" aria-hidden="true">
              !
            </span>

            <Text size="sm" variant="error" bold>
              We don't recognise this address. Check again, or create an account
              instead.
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
          type={showPassword ? "text" : "password"}
          value={form.password}
          onChange={handleChange}
          error={error === "password" ? "Incorrect password" : undefined}
        />

        {error === "password" && (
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
          aria-pressed={showPassword}
          onClick={() => setShowPassword((current) => !current)}
        >
          {showPassword ? "Hide password" : "Show password"}
        </Button>
      </div>

      <div className="auth_actions">
        <Button type="submit" size="lg" className="auth_submit">
          Sign in
        </Button>
      </div>
    </form>
  );
};

SignIn.propTypes = {
  users: PropTypes.arrayOf(
    PropTypes.shape({
      email: PropTypes.string.isRequired,
      password: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onSuccess: PropTypes.func.isRequired,
};

export default SignIn;
