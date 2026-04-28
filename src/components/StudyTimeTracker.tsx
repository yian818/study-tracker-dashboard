import React, { useState, useEffect, useRef, useCallback } from 'react';
import { StudyTimeTrackerProps } from '../types';

const StudyTimeTracker: React.FC<StudyTimeTrackerProps> = ({ isLoading = false }) => {
  const [time, setTime] = useState<number>(0);
  const [isActive, setIsActive] = useState<boolean>(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isActive]);

  const formatTime = useCallback((seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const toggleTimer = useCallback(() => {
    setIsActive((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTime(0);
  }, []);

  if (isLoading) {
    return (
      <div className="card">
        <div className="skeleton-title" />
        <div className="skeleton-timer" />
        <div className="skeleton-buttons">
          <div className="skeleton-button" />
          <div className="skeleton-button" />
        </div>
        <div className="skeleton-text-small" />
      </div>
    );
  }

  return (
    <div className="card">
      <h2>学习时长统计</h2>
      <div className={`timer-display ${isActive ? 'timer-active' : ''}`}>
        {formatTime(time)}
      </div>
      <div className="timer-controls">
        <button 
          onClick={toggleTimer} 
          className={`timer-btn ${isActive ? 'timer-btn-pause' : 'timer-btn-start'}`}
          aria-label={isActive ? '暂停计时' : '开始计时'}
        >
          {isActive ? '暂停' : '开始'}
        </button>
        <button 
          onClick={resetTimer} 
          className="timer-btn timer-btn-reset"
          aria-label="重置计时"
          disabled={time === 0 && !isActive}
        >
          重置
        </button>
      </div>
      <div className="timer-footer">
        <span className="timer-icon">⏱️</span>
        <span className="timer-label">今日学习时长: {formatTime(time)}</span>
      </div>
    </div>
  );
};

export default StudyTimeTracker;
