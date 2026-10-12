import { useEffect, useRef, useState, useCallback } from "react";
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
  if (res.status === 404 || res.status === 410 || res.status === 409)
    return null;
  if (!res.ok) return null;
  return await res.json();
};

const JoinPartyModal = ({ isOpen, onClose, onClick }) => {
  const [lookupState, setLookupState] = useState("idle"); // idle | loading | found | notFound
  const [foundParty, setFoundParty] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(joinSchema),
    defaultValues: { segment1: "", segment2: "", segment3: "" },
    mode: "onChange",
  });

  useEffect(() => {
    if (!isOpen) {
      reset();
      setLookupState("idle");
      setFoundParty(null);
    }
  }, [isOpen, reset]);

  const input1Ref = useRef(null);
  const input2Ref = useRef(null);
  const input3Ref = useRef(null);

  const segment1 = watch("segment1");
  const segment2 = watch("segment2");
  const segment3 = watch("segment3");

  const onSubmit = async (data) => {
    const inviteCode =
      `${data.segment1}${data.segment2}${data.segment3}`.toUpperCase();
    const token = localStorage.getItem("token");
    console.log("foundParty-onSubmit", foundParty);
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
      } else {
        setLookupState("notFound");
        setFoundParty(null);
      }
    } catch {
      setLookupState("notFound");
      setFoundParty(null);
    }
  }, []);

  useEffect(() => {
    runLookup(segment1, segment2, segment3);
  }, [segment1, segment2, segment3, runLookup]);

  const handlePaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, 9)
      .toUpperCase();

    if (pasted.length === 0) return;
    e.preventDefault();

    const s1 = pasted.slice(0, 3);
    const s2 = pasted.slice(3, 6);
    const s3 = pasted.slice(6, 9);
    setValue("segment1", s1, { shouldValidate: true });
    setValue("segment2", s2, { shouldValidate: true });
    setValue("segment3", s3, { shouldValidate: true });

    if (input1Ref.current) input1Ref.current.value = s1;
    if (input2Ref.current) input2Ref.current.value = s2;
    if (input3Ref.current) input3Ref.current.value = s3;

    if (s3.length > 0) input3Ref.current?.focus();
    else if (s2.length > 0) input2Ref.current?.focus();
    else input1Ref.current?.focus();
  };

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
            ref={input1Ref}
          />

          <Text
            as="span"
            size="lg"
            bold
            className="jpm_dash"
            aria-hidden="true"
          >
            –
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
            ref={input2Ref}
          />

          <Text
            as="span"
            size="lg"
            bold
            className="jpm_dash"
            aria-hidden="true"
          >
            –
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
            ref={input3Ref}
          />
        </div>

        {lookupState === "notFound" && (
          <div className="jpm_not_found" role="alert">
            <Text as="span" size="sm" variant="error">
              Party not found. Try again.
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
