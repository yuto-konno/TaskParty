import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import PropTypes from "prop-types";
import Modal from "../../../../components/Modal/Modal";
import {
  Button,
  Input,
  Select,
  BoxButton,
  Text,
  Icon,
} from "../../../../components";
import mockData from "./mockData.json";
import "./NewQuestModal.css";

/**
 * NewQuestModal — "New quest" creation modal.
 *
 * Form fields:
 *  - title      (required)  — "What needs doing?"
 *  - details    (optional)  — "Details"
 *  - assignTo   (required)  — dropdown, members loaded from mock API
 *  - dueDate    (required)  — date picker
 *  - xp         (required)  — BoxButton selection (10 / 25 / 50 / 100)
 *
 * Validation: react-hook-form (no zod, validate on submit only).
 * On submit → POST payload to console (replace with real API call).
 *
 * @param {boolean}  isOpen
 * @param {function} onClose
 * @param {function} onCreate  - called with form payload on success
 */
const NewQuestModal = ({ isOpen, onClose, onCreate }) => {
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
      assignTo: "",
      dueDate: "",
      xp: null,
    },
  });

  /* ── Reset when modal closes ── */
  useEffect(() => {
    if (!isOpen) reset();
  }, [isOpen, reset]);

  /* ── Submit ── */
  const onSubmit = async (data) => {
    const payload = {
      title: data.title,
      details: data.details || undefined,
      assignTo: data.assignTo || null,
      dueDate: data.dueDate,
      xp: data.xp,
    };
    try {
      // Replace with real API call:
      // await axios.post(mockData.createQuestEndpoint, payload);
      console.log("POST", mockData.createQuestEndpoint, payload);
      onCreate?.(payload);
      onClose();
    } catch (err) {
      console.error("Failed to create quest:", err);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title='New quest' size='md'>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className='nqm_form'>
        {/* ── Title ── */}
        <Text as='p' size='sm' bold className='nqm_xp_heading'>
          How big is it?
        </Text>
        <Input
          label='What needs doing?'
          id='nqm_title'
          type='text'
          placeholder='Review the final writing on OneDrive'
          error={errors.title?.message}
          {...register("title", { required: "Please describe the quest." })}
        />

        {/* ── Details (optional) ── */}
        <Input
          label='Details'
          hint='(optional)'
          id='nqm_details'
          type='text'
          placeholder='All for parts of the assignment'
          {...register("details")}
        />

        {/* ── Assign to + Due date row ── */}
        <div className='nqm_row'>
          {/* Assign to — options come from mock API (mockData.partyMembers) */}
          <Controller
            name='assignTo'
            control={control}
            rules={{ required: false }}
            render={({ field }) => (
              <Select
                {...field}
                id='nqm_assign'
                label='Assign to'
                options={mockData.partyMembers}
                error={errors.assignTo?.message}
                className='nqm_assign_select'
              />
            )}
          />

          {/* Due date */}
          <div className='nqm_due_wrapper'>
            <Text as='label' size='md'>
              Due Date
            </Text>
            <Input
              label='Due date'
              id='nqm_due'
              type='date'
              error={errors.dueDate?.message}
              className='nqm_due_wrapper_input'
              inputClassName='nqm_due_input'
              {...register("dueDate", { required: "Please pick a due date." })}
            />
          </div>
        </div>

        {/* ── XP selection ── */}
        <div className='nqm_xp_section'>
          <Text as='p' size='sm' bold className='nqm_xp_heading'>
            How big is it?
          </Text>
          <Text as='p' size='sm' variant='muted' className='nqm_xp_hint'>
            Sets the XP the party earns when it&apos;s done.
          </Text>

          <Controller
            name='xp'
            control={control}
            rules={{ required: "Please select an XP value." }}
            render={({ field }) => (
              <div className='nqm_xp_row'>
                {mockData.xpOptions.map((opt) => (
                  <BoxButton
                    key={opt.value}
                    type='button'
                    label={String(opt.value)}
                    sublabel={opt.label}
                    selected={field.value === opt.value}
                    onClick={() => field.onChange(opt.value)}
                    className='nqm_xp_btn'
                  />
                ))}
              </div>
            )}
          />
          {errors.xp && (
            <Text as='span' size='sm' variant='error' className='nqm_xp_error'>
              {errors.xp.message}
            </Text>
          )}
        </div>

        {/* ── Actions ── */}
        <div className='nqm_actions'>
          <Button
            type='button'
            variant='secondary'
            size='md'
            className='nqm_btn_cancel'
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type='submit'
            variant='primary'
            size='md'
            disabled={isSubmitting}
            className='nqm_btn_create'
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
