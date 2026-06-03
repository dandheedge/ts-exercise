import { useEffect, useState } from 'react';
import './SuccessToast.css';

interface SuccessToastProps {
  show: boolean;
  onNext: () => void;
  onDismiss: () => void;
}

export function SuccessToast({ show, onNext, onDismiss }: SuccessToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [show]);

  if (!visible) return null;

  return (
    <div className="success-toast">
      <div className="success-toast__icon">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M6 9L8 11L12 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="success-toast__body">
        <span className="success-toast__title">Correct!</span>
        <span className="success-toast__hint">Challenge complete</span>
      </div>
      <button className="success-toast__next" onClick={onNext}>
        Next
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M4 2L9 6L4 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <button className="success-toast__close" onClick={onDismiss}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}
