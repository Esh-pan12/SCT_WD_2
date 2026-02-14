import { useState, useRef } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  const start = () => {
    if (!running) {
      setRunning(true);
      intervalRef.current = setInterval(() => {
        setTime(prev => prev + 10);
      }, 10);
    }
  };

  const pause = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setTime(0);
    setLaps([]);
  };

  const lap = () => {
    if (running) {
      setLaps([...laps, formatTime(time)]);
    }
  };

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);

    return `${minutes.toString().padStart(2,"0")}:${
      seconds.toString().padStart(2,"0")
    }:${milliseconds.toString().padStart(2,"0")}`;
  };

  return (
    <div className="container">
      <h1 className="title">Task Stopwatch</h1>


      <div className={`time ${running ? "glow" : ""}`}>
        {formatTime(time)}
      </div>

      <div>
        <button onClick={start}>Start</button>
        <button onClick={pause}>Pause</button>
        <button onClick={reset}>Reset</button>
        <button onClick={lap}>Lap</button>
      </div>

      {running && <div className="ship">⛵</div>}

      {laps.length > 0 && (
        <div>
          {laps.map((l, i) => (
            <p key={i}>Lap {i + 1} — {l}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default Stopwatch;
