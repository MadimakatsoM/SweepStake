import { useEffect, useState } from "react";

const Timer = ({ roundStart }) => {
  const ROUND_DURATION = 600; // 10 minutes
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!roundStart) return;

    const interval = setInterval(() => {
      const now = Math.floor(Date.now() / 1000);
      const end = Number(roundStart) + ROUND_DURATION;
      const remaining = end - now;
      setTimeLeft(remaining > 0 ? remaining : 0);
    }, 1000);

    return () => clearInterval(interval);
  }, [roundStart]);

  return <p>Time left: {timeLeft}s</p>;
};

export default Timer;
