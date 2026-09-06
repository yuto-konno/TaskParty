import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import PropTypes from "prop-types";
import Modal from "../../../../components/Modal/Modal";
import { Button, Input, Select, BoxButton, Text } from "../../../../components";
import mockData from "./mockData.json";
import "./NewQuestModal.css";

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

  useEffect(() => {
    if (!isOpen) reset();
  }, [isOpen, reset]);

  const onSubmit = async (data) => {
    const payload = {
      title: data.title,
      details: data.details || undefined,
      assignTo: data.assignTo || null,
      dueDate: data.dueDate,
      xp: data.xp,
    };
    try {
      console.log("POST", mockData.createQuestEndpoint, payload);
      onCreate?.(payload);
      onClose();
    } catch (err) {
      console.error("Failed to create quest:", err);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title='New quest'
      size='md'
      className='nqm_modal_panel'
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className='nqm_form'>
        {/* ── Title ── */}
        <div className='nqm_field'>
          <Text
            as='label'
            size='sm'
            bold
            htmlFor='nqm_title'
            className='nqm_label'
          >
            What needs doing?
          </Text>
          <Input
            id='nqm_title'
            type='text'
            placeholder='Review the final writing on OneDrive'
            error={errors.title?.message}
            className={errors.title ? "input_error" : ""}
            {...register("title", { required: "Please describe the quest." })}
          />
          {errors.title && (
            <Text as='span' size='sm' variant='error'>
              {errors.title.message}
            </Text>
          )}
        </div>

        {/* ── Details (optional) ── */}
        <div className='nqm_field'>
          <Text
            as='label'
            size='sm'
            bold
            htmlFor='nqm_details'
            className='nqm_label'
          >
            Details
            <Text as='span' size='sm' variant='muted'>
              (optional)
            </Text>
          </Text>
          <Input
            id='nqm_details'
            type='text'
            placeholder='All for parts of the assignment'
            {...register("details")}
          />
        </div>

        {/* ── Assign to + Due date row ── */}
        <div className='nqm_row'>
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

          <div className='nqm_due_wrapper'>
            <Text
              as='label'
              size='sm'
              bold
              htmlFor='nqm_due'
              className='nqm_label'
            >
              Due date
            </Text>
            <Input
              id='nqm_due'
              type='date'
              className={errors.dueDate ? "input_error" : ""}
              {...register("dueDate", { required: "Please pick a due date." })}
            />
            {errors.dueDate && (
              <Text as='span' size='sm' variant='error'>
                {errors.dueDate.message}
              </Text>
            )}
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
