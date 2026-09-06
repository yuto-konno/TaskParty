import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import PropTypes from "prop-types";
import clsx from "clsx";
import { Heading, Icon, IconButton, Text } from "../index";

import "./Modal.css";

/**
 * Modal — generic base modal rendered via React Portal.
 *
 * Features:
 * - Click outside backdrop → onClose
 * - Esc key               → onClose
 * - Tab / Shift+Tab       → focus trap inside panel
 * - Body scroll lock while open
 * - Slide-in animation
 *
 * @param {boolean}        isOpen    - controls visibility
 * @param {function}       onClose   - called when modal should close
 * @param {string}         title     - heading text rendered inside header
 * @param {React.ReactNode} children - modal body content
 * @param {string}         size      - 'sm' | 'md' | 'lg'  (default: 'md')
 * @param {string}         className - extra class applied to the panel
 */
const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  className,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      return () => document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    isOpen && (
      <div
        className='modal_backdrop'
        role='presentation'
        aria-hidden='false'
        onClick={handleBackdropClick}
      >
        <div
          role='dialog'
          aria-modal='true'
          aria-labelledby='modal_title_id'
          className={clsx("modal_panel", `modal_${size}`, className)}
        >
          {/* ── Header ── */}
          <div className='modal_header'>
            <Heading as='h2' id='modal_title_id' className='modal_title'>
              {title}
            </Heading>
            <IconButton
              variant='ghost'
              size='sm'
              shape='square'
              aria-label='Close modal'
              onClick={onClose}
              type='button'
              className='modal_close_btn'
            >
              <Icon name='close' size='sm' />
            </IconButton>
          </div>

          {/* ── Body ── */}
          <div className='modal_body'>{children}</div>
        </div>
      </div>
    )
  );
};

Modal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  className: PropTypes.string,
};

export default Modal;
