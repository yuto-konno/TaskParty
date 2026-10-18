import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PropTypes from "prop-types";
import { Button, Input, Text } from "../../../../components";
import { useContrast } from "../../../../hooks/useContrast";
import { useLargerText } from "../../../../hooks/useLargerText";
import { applyAccessibility } from "../../../../utils/auth";
import "./CreateAccount.css";
import { API_BASE_URL } from "../../../../utils/constants";

const createAccountSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z.string().min(12, "Password must contain at least 12 characters."),
});

// POST /api/auth/signUp
const signUp = async (data) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/signUp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: data.email, password: data.password }),
  });
  if (!response.ok) {
    throw Object.assign(new Error("Sign up failed"), {
      status: response.status,
    });
  }
  return response.json();
};

const CreateAccount = ({ onSuccess }) => {
  const { applyContrast } = useContrast();
  const { applyLargerText } = useLargerText();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createAccountSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (formData) => {
    try {
      const result = await signUp(formData);
      localStorage.setItem("token", result.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          _id: result._id,
          displayName: result.displayName,
          email: result.email,
        }),
      );
      // Apply contrast + largerText from API into context before navigating
      await applyAccessibility(result.token, {
        applyContrast,
        applyLargerText,
      });
      onSuccess();
    } catch (err) {
      if (err.status === 409) {
        setError("email", {
          message: "An account with this email already exists.",
        });
      } else if (err.status === 400) {
        setError("password", {
          message: "Please check your email and password.",
        });
      } else {
        setError("email", { message: "Something went wrong. Try again." });
      }
    }
  };

  return (
    <form className="ca_form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="ca_field">
        <Text as="label" htmlFor="signup-email" className="ca_label">
          Email address
        </Text>
        <Text size="sm" variant="muted">
          Knock! Knock! Who are you?
        </Text>
        <Input
          id="signup-email"
          type="email"
          autoComplete="username"
          {...register("email")}
        />
        {errors.email && (
          <div className="ca_error" role="alert">
            <Text as="span" className="ca_error_icon" aria-hidden="true">
              !
            </Text>
            <Text size="sm" variant="error" bold>
              {errors.email.message}
            </Text>
          </div>
        )}
      </div>

      <div className="ca_field">
        <Text as="label" htmlFor="signup-password" className="ca_label">
          Password
        </Text>
        <Text size="sm" variant="muted">
          At least 12 characters.
        </Text>
        <Input
          id="signup-password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          {...register("password")}
        />
        {errors.password && (
          <div className="ca_error" role="alert">
            <Text as="span" className="ca_error_icon" aria-hidden="true">
              !
            </Text>
            <Text size="sm" variant="error" bold>
              {errors.password.message}
            </Text>
          </div>
        )}
        <Button
          type="button"
          variant="secondary"
          className="ca_show_password"
          aria-pressed={showPassword}
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? "Hide password" : "Show password"}
        </Button>
      </div>

      <div className="ca_actions">
        <Button
          type="submit"
          size="lg"
          className="ca_submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating account..." : "Create an account"}
        </Button>
      </div>
    </form>
  );
};

CreateAccount.propTypes = {
  onSuccess: PropTypes.func.isRequired,
};

export default CreateAccount;
