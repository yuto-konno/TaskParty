import { useEffect, useState, useCallback, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PropTypes from "prop-types";
import clsx from "clsx";
import { Button, Badge, Text, Input, Modal } from "../../../../components";
import mockData from "./mockData.json";
import "./JoinPartyModal.css";
import { API_BASE_URL } from "../../../../utils/constants";

const inputSchema = z
  .string()
  .length(3, "Must be 3 characters")
  .regex(/^[a-zA-Z0-9]+$/, "Letters and numbers only");

const joinSchema = z.object({
  segment1: inputSchema,
  segment2: inputSchema,
  segment3: inputSchema,
});

const JoinPartyModal = ({ isOpen, onClose, onJoined }) => {
  const [lookupState, setLookupState] = useState("idle"); // idle | loading | found | notFound | membered
  const [foundParty, setFoundParty] = useState(null);

  const [seg1Val, setSeg1Val] = useState("");
  const [seg2Val, setSeg2Val] = useState("");
  const [seg3Val, setSeg3Val] = useState("");

  const input1Ref = useRef(null);
  const input2Ref = useRef(null);
  const input3Ref = useRef(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    clearErrors,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(joinSchema),
    defaultValues: { segment1: "", segment2: "", segment3: "" },
    mode: "onChange",
  });

  useEffect(() => {
    if (!isOpen) {
      reset();
      clearErrors("segment1");
      clearErrors("segment2");
      clearErrors("segment3");
      setSeg1Val("");
      setSeg2Val("");
      setSeg3Val("");
      setLookupState("idle");
      setFoundParty(null);
    }
  }, [isOpen, reset, clearErrors]);

  const onSubmit = async (data) => {
    if (lookupState !== "found") return;
    const inviteCode =
      `${data.segment1}${data.segment2}${data.segment3}`.toUpperCase();
    const token = localStorage.getItem("token");
    const payload = { inviteCode };
    try {
      const res = await fetch(`${API_BASE_URL}/api/party/join`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ partyId: foundParty._id }),
      });
      if (!res.ok) throw new Error("Failed to join party");
      onJoined?.(foundParty._id);
      onClose();
    } catch (err) {
      console.error("Failed to join party:", err);
    }
  };

  const runLookup = useCallback(async (s1, s2, s3) => {
    const allFilled = s1.length === 3 && s2.length === 3 && s3.length === 3;
    if (!allFilled) {
      setLookupState("idle");
      setFoundParty(null);
      return;
    }
    setLookupState("loading");
    setFoundParty(null);
    try {
      const party = await lookupParty(`${s1}${s2}${s3}`);
      if (party) {
        setLookupState("found");
        setFoundParty(party);
      }
    } catch {
      setLookupState("notFound");
      setFoundParty(null);
    }
  }, []);

  const lookupParty = async (inviteCode) => {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_BASE_URL}/api/party/join/checkCode`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ code: inviteCode }),
    });
    if (res.status === 404) {
      setLookupState("notFound");
      return null;
    }

    if (res.status === 409) {
      setLookupState("membered");
      return null;
    }

    return await res.json();
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, 9)
      .toUpperCase();

    if (pasted.length === 0) return;
    e.preventDefault();
    clearErrors("segment1");
    clearErrors("segment2");
    clearErrors("segment3");

    const s1 = pasted.slice(0, 3);
    const s2 = pasted.slice(3, 6);
    const s3 = pasted.slice(6, 9);

    setSeg1Val(s1);
    setSeg2Val(s2);
    setSeg3Val(s3);

    setValue("segment1", s1, { shouldValidate: false });
    setValue("segment2", s2, { shouldValidate: false });
    setValue("segment3", s3, { shouldValidate: false });

    if (s3.length > 0) input3Ref.current?.focus();
    else if (s2.length > 0) input2Ref.current?.focus();
    else input1Ref.current?.focus();
  };

  useEffect(() => {
    runLookup(seg1Val, seg2Val, seg3Val);
  }, [seg1Val, seg2Val, seg3Val, runLookup]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Join a party" size="md">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text as="p" size="sm" variant="muted" className="jpm_description">
          Enter the nine characters someone shared with you. Case doesn&apos;t
          matter
        </Text>

        <Text as="p" size="sm" bold className="jpm_code_label">
          Invite code
        </Text>

        <div className="jpm_inputs_row" onPaste={handlePaste}>
          {/* Segment 1 */}
          <Input
            {...register("segment1")}
            id="jpm_seg1"
            type="text"
            inputMode="text"
            maxLength={3}
            autoComplete="off"
            aria-label="Invite code — first 3 characters"
            className={clsx(
              "jpm_seg_input",
              lookupState === "notFound" && "jpm_seg_error",
            )}
            value={seg1Val}
            ref={input1Ref}
            onChange={(e) => {
              const val = e.target.value
                .replace(/[^a-zA-Z0-9]/g, "")
                .slice(0, 3)
                .toUpperCase();
              setSeg1Val(val);
              setValue("segment1", val, { shouldValidate: false });
              clearErrors("segment1");
              clearErrors("segment2");
              clearErrors("segment3");
            }}
          />

          <Text
            as="span"
            size="lg"
            bold
            className="jpm_dash"
            aria-hidden="true"
          >
            -
          </Text>

          {/* Segment 2 */}
          <Input
            {...register("segment2")}
            id="jpm_seg2"
            type="text"
            inputMode="text"
            maxLength={3}
            autoComplete="off"
            aria-label="Invite code — middle 3 characters"
            className={clsx(
              "jpm_seg_input",
              lookupState === "notFound" && "jpm_seg_error",
            )}
            value={seg2Val}
            ref={input2Ref}
            onChange={(e) => {
              const val = e.target.value
                .replace(/[^a-zA-Z0-9]/g, "")
                .slice(0, 3)
                .toUpperCase();
              setSeg2Val(val);
              setValue("segment2", val, { shouldValidate: false });
              clearErrors("segment1");
              clearErrors("segment2");
              clearErrors("segment3");
            }}
          />

          <Text
            as="span"
            size="lg"
            bold
            className="jpm_dash"
            aria-hidden="true"
          >
            -
          </Text>

          {/* Segment 3 */}
          <Input
            {...register("segment3")}
            id="jpm_seg3"
            type="text"
            inputMode="text"
            maxLength={3}
            autoComplete="off"
            aria-label="Invite code — last 3 characters"
            className={clsx(
              "jpm_seg_input",
              lookupState === "notFound" && "jpm_seg_error",
            )}
            value={seg3Val}
            ref={input3Ref}
            onChange={(e) => {
              const val = e.target.value
                .replace(/[^a-zA-Z0-9]/g, "")
                .slice(0, 3)
                .toUpperCase();
              setSeg3Val(val);
              setValue("segment3", val, { shouldValidate: false });
              clearErrors("segment1");
              clearErrors("segment2");
              clearErrors("segment3");
            }}
          />
        </div>

        {(errors.segment1 || errors.segment2 || errors.segment3) && (
          <div className="jpm_error" role="alert">
            {errors.segment1 && (
              <Text as="p" size="sm" variant="error">
                Block 1: {errors.segment1.message}
              </Text>
            )}
            {errors.segment2 && (
              <Text as="p" size="sm" variant="error">
                Block 2: {errors.segment2.message}
              </Text>
            )}
            {errors.segment3 && (
              <Text as="p" size="sm" variant="error">
                Block 3: {errors.segment3.message}
              </Text>
            )}
          </div>
        )}

        {lookupState === "notFound" && (
          <div className="jpm_error" role="alert">
            <Text as="span" size="sm" variant="error">
              Party not found. Try again.
            </Text>
          </div>
        )}

        {lookupState === "membered" && (
          <div className="jpm_error" role="alert">
            <Text as="span" size="sm" variant="error">
              You are already a member of this party
            </Text>
          </div>
        )}

        {lookupState === "found" && (
          <Text as="p" size="sm" variant="success" className="jpm_status_msg">
            Party found!
          </Text>
        )}

        {lookupState === "found" && foundParty && (
          <>
            <div className="jpm_party_card">
              <Badge variant="level" size="md" className="jpm_party_badge">
                LV {foundParty.level}
              </Badge>
              <div className="jpm_party_info">
                <Text as="p" size="md" bold className="jpm_party_name">
                  {foundParty.name}
                </Text>
                <Text as="p" size="sm" variant="muted">
                  {foundParty.memberCount} members · {foundParty.openQuests}{" "}
                  open quests · created {foundParty.createdDate} · working
                  toward {foundParty.workingToward}
                </Text>
              </div>
            </div>

            {/* Privacy notice */}
            <div className="jpm_notice" role="note">
              <Text as="p" size="sm">
                Everyone in this party can see that you joined, and you can see
                every quest, including ones written before you arrived. You can
                leave at any time.
              </Text>
            </div>
          </>
        )}

        <div className="jpm_actions">
          <Button
            type="button"
            variant="secondary"
            size="md"
            className="jpm_btn_cancel"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            className="jpm_btn_join"
            disabled={isSubmitting}
          >
            Join
          </Button>
        </div>
      </form>
    </Modal>
  );
};

JoinPartyModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onClick: PropTypes.func,
};

export default JoinPartyModal;
