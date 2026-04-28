import React from 'react';
import { ErrorStateProps } from '../types';

const ErrorState: React.FC<ErrorStateProps> = ({ 
  error, 
  onRetry, 
  title = '加载失败' 
}) => {
  const errorMessage = typeof error === 'string' ? error : error?.message || '未知错误';

  return (
    <div className="card">
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <h3 className="error-title">{title}</h3>
        <p className="error-message">{errorMessage}</p>
        {onRetry && (
          <button 
            className="error-retry-btn" 
            onClick={onRetry}
            aria-label="重试"
          >
            重新加载
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorState;
