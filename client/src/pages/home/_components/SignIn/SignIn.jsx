import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PropTypes from "prop-types";
import { Button, Input, Text } from "../../../../components";
import { useContrast } from "../../../../hooks/useContrast";
import { useLargerText } from "../../../../hooks/useLargerText";
import { applyAccessibility } from "../../../../utils/auth";
import "./SignIn.css";
import { API_BASE_URL } from "../../../../utils/constants";

const signInSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

// POST /api/auth/signIn
const signIn = async (data) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/signIn`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: data.email, password: data.password }),
  });
  if (!response.ok) {
    throw Object.assign(new Error("Sign in failed"), {
      status: response.status,
    });
  }
  return response.json();
};

const SignIn = ({ onSuccess }) => {
  const { applyContrast } = useContrast();
  const { applyLargerText } = useLargerText();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (formData) => {
    try {
      const result = await signIn(formData);
      localStorage.setItem("token", result.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          _id: result._id,
          displayName: result.displayName,
          email: result.email,
        }),
      );

      await applyAccessibility(result.token, {
        applyContrast,
        applyLargerText,
      });
      onSuccess();
    } catch (err) {
      if (err.status === 401) {
        setError("password", { message: "Invalid email or password" });
      } else if (err.status === 400) {
        setError("password", {
          message: "Please check your email and password.",
        });
      } else {
        setError("password", { message: "Something went wrong. Try again." });
      }
    }
  };

  return (
    <form className="si_form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="si_field">
        <Text as="label" htmlFor="signin-email" className="si_label">
          Email address
        </Text>
        <Text size="sm" variant="muted">
          Knock! Knock! Who are you?
        </Text>
        <Input
          id="signin-email"
          type="email"
          autoComplete="username"
          {...register("email")}
        />
        {errors.email && (
          <div className="si_error" role="alert">
            <Text as="span" className="si_error_icon" aria-hidden="true">
              !
            </Text>
            <Text size="sm" variant="error" bold>
              {errors.email.message}
            </Text>
          </div>
        )}
      </div>

      <div className="si_field">
        <Text as="label" htmlFor="signin-password" className="si_label">
          Password
        </Text>
        <Text size="sm" variant="muted">
          At least 12 characters.
        </Text>
        <Input
          id="signin-password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          {...register("password")}
        />
        {errors.password && (
          <div className="si_error" role="alert">
            <Text as="span" className="si_error_icon" aria-hidden="true">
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
          className="si_show_password"
          aria-pressed={showPassword}
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? "Hide password" : "Show password"}
        </Button>
      </div>

      <div className="si_actions">
        <Button
          type="submit"
          size="lg"
          className="si_submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </div>
    </form>
  );
};

SignIn.propTypes = {
  onSuccess: PropTypes.func.isRequired,
};

export default SignIn;
