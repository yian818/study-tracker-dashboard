import React, { useEffect, useCallback } from 'react';
import { ToastProps } from '../types';

const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  const { id, type, message, duration = 4000 } = toast;

  const handleClose = useCallback(() => {
    onClose(id);
  }, [id, onClose]);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(handleClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, handleClose]);

  const getToastIcon = () => {
    switch (type) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'warning':
        return '⚠️';
      case 'info':
      default:
        return 'ℹ️';
    }
  };

  return (
    <div className={`toast toast-${type}`} role="alert">
      <div className="toast-icon">{getToastIcon()}</div>
      <div className="toast-content">
        <p className="toast-message">{message}</p>
      </div>
      <button 
        className="toast-close" 
        onClick={handleClose}
        aria-label="关闭提示"
      >
        ×
      </button>
    </div>
  );
};

export default Toast;
