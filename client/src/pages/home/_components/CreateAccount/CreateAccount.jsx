import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PropTypes from "prop-types";
import { Button, Input, Text } from "../../../../components";
import "./CreateAccount.css";

const createAccountSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z.string().min(12, "Password must contain at least 12 characters."),
});

// TODO: API
// POST /api/auth/signUp
const signUp = async (data) => {
  return {
    user: {
      displayName: data.email.split("@")[0],
      email: data.email,
    },
  };
};

const CreateAccount = ({ onSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createAccountSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data) => {
    await signUp(data);
    onSuccess(data);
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
          Create an account
        </Button>
      </div>
    </form>
  );
};

CreateAccount.propTypes = {
  onSuccess: PropTypes.func.isRequired,
};

export default CreateAccount;
