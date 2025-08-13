import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
    faXmark
  } from "@fortawesome/free-solid-svg-icons";

interface GlobalModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  modalBodyClass?: any;
  closeBtn: boolean
}

const GlobalModal: React.FC<GlobalModalProps> = ({ isOpen, onClose, children, modalBodyClass, closeBtn }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div
      className={`modal fade ${isOpen ? "show d-block" : ""}`}
      tabIndex={-1}
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
      onClick={handleOverlayClick}
    >
      <div className={`modal-dialog modal-dialog-centered ${modalBodyClass}`}>
        <div className="modal-content modal-inner">
            {
                closeBtn && (
                    <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
                        <FontAwesomeIcon  icon={faXmark}/>
                    </button>
                )
            }
            <div className="modal-body">{children}</div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default GlobalModal;
