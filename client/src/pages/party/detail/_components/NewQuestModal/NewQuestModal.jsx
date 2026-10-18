import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PropTypes from "prop-types";
import Modal from "../../../../../components/Modal/Modal";
import {
  Button,
  Input,
  Select,
  BoxButton,
  Text,
} from "../../../../../components";
import "./NewQuestModal.css";
import { API_BASE_URL, xpOptions } from "../../../../../utils/constants";

const XP_VALUES = xpOptions.map((o) => o.value);

const getToday = () => new Date().toLocaleDateString("en-CA");

const newQuestSchema = z.object({
  title: z
    .string()
    .min(1, "Please describe the quest.")
    .max(100, "Quest name must be 100 characters or fewer."),

  details: z
    .string()
    .max(1000, "Details must be 1000 characters or fewer.")
    .optional()
    .or(z.literal("")),

  claimedBy: z.string().optional().or(z.literal("")),

  dueDate: z.iso
    .date("Please pick a valid date.")
    .refine((d) => d >= getToday(), "Due date cannot be in the past."),

  xp: z
    .number({ invalid_type_error: "Please select an XP value." })
    .refine((v) => XP_VALUES.includes(v), {
      message: "Please select an XP value.",
    }),
});

const NewQuestModal = ({ isOpen, onClose, onCreate, partyId }) => {
  const [partyMembers, setPartyMembers] = useState([]);
  const [formError, setFormError] = useState("");
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(newQuestSchema),
    defaultValues: {
      title: "",
      details: "",
      claimedBy: "",
      dueDate: "",
      xp: null,
    },
  });

  useEffect(() => {
    if (!isOpen) {
      reset();
      setFormError("");
    }
  }, [isOpen, reset]);

  useEffect(() => {
    if (!isOpen || !partyId) return;
    const token = localStorage.getItem("token");
    fetch(`${API_BASE_URL}/api/party/detail/${partyId}/task/member`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
    })
      .then((r) => r.json())
      .then(setPartyMembers)
      .catch(console.error);
  }, [isOpen, partyId]);

  const onSubmit = async (data) => {
    setFormError("");
    const token = localStorage.getItem("token");
    const payload = {
      title: data.title,
      description: data.details || undefined,
      dueDate: data.dueDate || undefined,
      claimedBy: data.claimedBy || undefined,
      points: data.xp,
    };
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/party/detail/${partyId}/task/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify(payload),
        },
      );
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to create quest");
      }
      const createdData = await res.json();
      onCreate?.(createdData);
      onClose();
    } catch (err) {
      console.error("Failed to create quest:", err);
      setFormError(err.message);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="New quest"
      size="md"
      className="nqm_modal_panel"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="nqm_form">
        <div className="nqm_field">
          <Text
            as="label"
            size="sm"
            bold
            htmlFor="nqm_title"
            className="nqm_label"
          >
            What needs doing?
          </Text>
          <Input
            id="nqm_title"
            type="text"
            placeholder="Enter a quest name"
            className={errors.title ? "input_error" : ""}
            maxLength={100}
            {...register("title")}
          />
          {errors.title && (
            <Text as="span" size="sm" variant="error">
              {errors.title.message}
            </Text>
          )}
          {formError && (
            <Text as="p" size="sm" variant="error" className="nqm_form_error">
              {formError}
            </Text>
          )}
        </div>

        <div className="nqm_field">
          <Text
            as="label"
            size="sm"
            bold
            htmlFor="nqm_details"
            className="nqm_label"
          >
            Details
            <Text as="span" size="sm" variant="muted">
              (optional)
            </Text>
          </Text>
          <Input
            id="nqm_details"
            type="text"
            placeholder="Add details for quest"
            className={errors.details ? "input_error" : ""}
            maxLength={1000}
            {...register("details")}
          />
          {errors.details && (
            <Text as="span" size="sm" variant="error">
              {errors.details.message}
            </Text>
          )}
        </div>

        <div className="nqm_row">
          <Controller
            name="claimedBy"
            control={control}
            rules={{ required: false }}
            render={({ field }) => (
              <Select
                {...field}
                id="nqm_assign"
                label="Assign to"
                options={partyMembers}
                error={errors.claimedBy?.message}
                className="nqm_assign_select"
              />
            )}
          />

          <div className="nqm_due_wrapper">
            <Text
              as="label"
              size="sm"
              bold
              htmlFor="nqm_due"
              className="nqm_label"
            >
              Due date
            </Text>
            <Input
              id="nqm_due"
              type="date"
              min={getToday()}
              className={errors.dueDate ? "input_error" : ""}
              {...register("dueDate")}
            />
            {errors.dueDate && (
              <Text as="span" size="sm" variant="error">
                {errors.dueDate.message}
              </Text>
            )}
          </div>
        </div>

        <div className="nqm_xp_section">
          <Text as="p" size="sm" bold className="nqm_xp_heading">
            How big is it?
          </Text>
          <Text as="p" size="sm" variant="muted" className="nqm_xp_hint">
            Sets the XP the party earns when it&apos;s done.
          </Text>

          <Controller
            name="xp"
            control={control}
            render={({ field }) => (
              <div className="nqm_xp_row">
                {xpOptions.map((opt) => (
                  <BoxButton
                    key={opt.value}
                    type="button"
                    label={String(opt.value)}
                    sublabel={opt.label}
                    selected={field.value === opt.value}
                    onClick={() => field.onChange(opt.value)}
                    className="nqm_xp_btn"
                  />
                ))}
              </div>
            )}
          />
          {errors.xp && (
            <Text as="span" size="sm" variant="error" className="nqm_xp_error">
              {errors.xp.message}
            </Text>
          )}
        </div>

        <div className="nqm_actions">
          <Button
            type="button"
            variant="secondary"
            size="md"
            className="nqm_btn_cancel"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isSubmitting}
            className="nqm_btn_create"
          >
            Create quest
          </Button>
        </div>
      </form>
    </Modal>
  );
};

NewQuestModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onCreate: PropTypes.func,
  partyId: PropTypes.string,
};

export default NewQuestModal;
