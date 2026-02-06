import { useState, useEffect, useRef } from "react";
import "./ActivityTracker.css";

function ActivityTracker() {
  const [count, setCount] = useState(0);
  const [time, setTime] = useState(0);
  const [tracking, setTracking] = useState(false);
  const firstRender = useRef(true);

  //Button Click Counter
  const handleIncrease = () => {
    setCount((c) => c + 1);
  };

  const handleToggle = () => {
    setTracking((t) => !t);
  };

  //Track Page Load
  useEffect(() => {
    console.log("Page loaded");
  }, []);

  //React to State Change
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    console.log("Count Updated");
  }, [count]);

  //Update Document Title
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  //Timer with Cleanup
  useEffect(() => {
    const id = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  //Conditional Effect
  useEffect(() => {
    if (tracking) {
      console.log("Tracking active");
    }
  }, [tracking]);

  return (
    <>
      <div className="activity-tracker-con">
        <h1 className="tittle">User Activity Tracker</h1>

        <div className="counter-con">
          <p>Count</p>
          <h1>{count}</h1>
          <button onClick={handleIncrease} className="increase-btn">
            Increase
          </button>
        </div>

        <div className="timer-con">
          <p>Timer</p>
          <h1>{time}s</h1>
        </div>

        <button onClick={handleToggle} className="tracking-btn">
          {tracking ? "Stop Tracking" : "Start Tracking"}
        </button>
      </div>
    </>
  );
}

export default ActivityTracker;
