import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import PropTypes from "prop-types";
import Modal from "../../../../../components/Modal/Modal";
import {
  Button,
  Input,
  Select,
  BoxButton,
  Text,
} from "../../../../../components";
import mockData from "./mockData.json";
import "./NewQuestModal.css";
import { API_BASE_URL, xpOptions } from "../../../../../utils/constants";

const NewQuestModal = ({ isOpen, onClose, onCreate, partyId }) => {
  const [partyMembers, setPartyMembers] = useState([]);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      details: "",
      claimedBy: "",
      dueDate: "",
      xp: null,
    },
  });

  useEffect(() => {
    if (!isOpen) reset();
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
      if (!res.ok) throw new Error("Failed to create quest");
      const createdData = await res.json();
      onCreate?.(createdData);
      onClose();
    } catch (err) {
      console.error("Failed to create quest:", err);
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
            error={errors.title?.message}
            className={errors.title ? "input_error" : ""}
            {...register("title", { required: "Please describe the quest." })}
          />
          {errors.title && (
            <Text as="span" size="sm" variant="error">
              {errors.title.message}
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
            {...register("details")}
          />
        </div>

        <div className="nqm_row">
          <Controller
            name="claimedBy"
            control={control}
            rules={{ required: "Please assign this quest to a member." }}
            render={({ field }) => (
              <Select
                {...field}
                id="nqm_assign"
                label="Assign to"
                placeholder="Select a member"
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
              className={errors.dueDate ? "input_error" : ""}
              {...register("dueDate", { required: "Please pick a due date." })}
            />
            {errors.dueDate && (
              <Text as="span" size="sm" variant="error">
                {errors.dueDate.message}
              </Text>
            )}
          </div>
        </div>

        {/*  XP selection  */}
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
            rules={{ required: "Please select an XP value." }}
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

        {/*  Actions  */}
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
            {isSubmitting ? "Creating…" : "Create quest"}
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
};

export default NewQuestModal;
