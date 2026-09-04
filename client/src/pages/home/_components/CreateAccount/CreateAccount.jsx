import { useState } from "react";
import PropTypes from "prop-types";

import { Button, Input, Text } from "../../../../components";

import "./styles.css";

const CreateAccount = ({ users, onCreateUser }) => {
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedEmail = form.email.trim().toLowerCase();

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

    if (form.password.length < 12) {
      newErrors.password = "Password must contain at least 12 characters.";
    }

    if (newErrors.email || newErrors.password) {
      setErrors(newErrors);
      return;
    }

    const newUser = {
      _id: `local-${Date.now()}`,
      displayName: normalizedEmail.split("@")[0],
      email: normalizedEmail,
      password: form.password,
    };

    setErrors({
      email: "",
      password: "",
    });

    onCreateUser(newUser);
  };

  return (
    <form className="auth_form signup_form" onSubmit={handleSubmit}>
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
          value={form.email}
          onChange={handleChange}
          error={errors.email || undefined}
        />

        {errors.email && (
          <div className="auth_error" role="alert">
            <span className="auth_error_icon" aria-hidden="true">
              !
            </span>

            <Text size="sm" variant="error" bold>
              {errors.email}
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
          type={showPassword ? "text" : "password"}
          value={form.password}
          onChange={handleChange}
          error={errors.password || undefined}
        />

        {errors.password && (
          <div className="auth_error" role="alert">
            <span className="auth_error_icon" aria-hidden="true">
              !
            </span>

            <Text size="sm" variant="error" bold>
              {errors.password}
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
          Create an account
        </Button>
      </div>
    </form>
  );
};

CreateAccount.propTypes = {
  users: PropTypes.arrayOf(
    PropTypes.shape({
      email: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onCreateUser: PropTypes.func.isRequired,
};

export default CreateAccount;
