import { useEscapeKey } from '../../hooks/useEscapeKey';

/** Overlay dialog. Closes on overlay click, close button or Escape. */
export default function Modal({ title, onClose, bodyClassName = '', boxStyle, bodyStyle, children }) {
  useEscapeKey(onClose);

  return (
    <div className="custom-modal-overlay" onClick={onClose}>
      <div
        className="custom-modal-box"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={boxStyle}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="custom-modal-header">
          <h2 className="custom-modal-title">{title}</h2>
          <button type="button" className="custom-modal-close-btn" onClick={onClose} aria-label="Close modal">
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
        <div className={`custom-modal-body ${bodyClassName}`} style={bodyStyle}>
          {children}
        </div>
      </div>
    </div>
  );
}
