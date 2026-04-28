import React, { useState, useEffect, useRef } from 'react';

const StudyTimeTracker: React.FC = () => {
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
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsActive((prev) => !prev);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTime(0);
  };

  return (
    <div className="card">
      <h2>学习时长统计</h2>
      <div className="timer-display">
        {formatTime(time)}
      </div>
      <div className="timer-controls">
        <button onClick={toggleTimer}>
          {isActive ? '暂停' : '开始'}
        </button>
        <button onClick={resetTimer}>
          重置
        </button>
      </div>
      <div style={{ marginTop: '1rem', textAlign: 'center', color: 'rgba(255, 255, 255, 0.8)' }}>
        今日学习时长: {formatTime(time)}
      </div>
    </div>
  );
};

export default StudyTimeTracker;