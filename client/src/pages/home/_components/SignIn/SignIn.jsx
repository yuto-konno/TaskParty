import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PropTypes from "prop-types";
import { Button, Input, Text } from "../../../../components";
import mockData from "./mockData.json";
import "./SignIn.css";

const signInSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

// TODO: API
// POST /api/auth/signIn
const signIn = async (data) => {
  const matched = mockData.users.find((u) => u.email === data.email);
  if (!matched) throw Object.assign(new Error("email"), { field: "email" });
  if (matched.password !== data.password)
    throw Object.assign(new Error("password"), { field: "password" });
  return { user: matched };
};

const SignIn = ({ onSuccess }) => {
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

  const onSubmit = async (data) => {
    try {
      await signIn(data);
      onSuccess();
    } catch (err) {
      if (err.field === "email") {
        setError("email", { message: "email" });
      } else {
        setError("password", { message: "password" });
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
          Sign in
        </Button>
      </div>
    </form>
  );
};

SignIn.propTypes = {
  onSuccess: PropTypes.func.isRequired,
};

export default SignIn;
