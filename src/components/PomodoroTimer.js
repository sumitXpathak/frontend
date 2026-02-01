import React, { useState, useEffect, useRef, useCallback } from 'react';

function PomodoroTimer({ taskId, onSessionComplete }) {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const intervalRef = useRef(null);

  const handleComplete = useCallback(() => {
    const duration = sessionStartTime 
      ? Math.floor((Date.now() - sessionStartTime) / 1000) 
      : 25 * 60;
    
    onSessionComplete(taskId, duration);
    setIsRunning(false);
    setTimeLeft(25 * 60);
    setSessionStartTime(null);
    
    // Play notification sound or show alert
    alert('🍅 Pomodoro session complete! Great work!');
  }, [sessionStartTime, taskId, onSessionComplete]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      handleComplete();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft, handleComplete]);

  const handleStart = () => {
    setIsRunning(true);
    setSessionStartTime(Date.now());
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(25 * 60);
    setSessionStartTime(null);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="pomodoro-timer">
      <div className="timer-display">
        <span className="timer-icon">🍅</span>
        <span className="timer-time">{formatTime(timeLeft)}</span>
      </div>
      <div className="timer-controls">
        {!isRunning ? (
          <button onClick={handleStart} className="start-btn">
            ▶ Start
          </button>
        ) : (
          <button onClick={handlePause} className="pause-btn">
            ⏸ Pause
          </button>
        )}
        <button onClick={handleReset} className="reset-btn">
          ↻ Reset
        </button>
      </div>
    </div>
  );
}

export default PomodoroTimer;