import React from "react";
import useDynamicCountdown from "./useDynamicCountdown";

const CountdownTimer = ({ cr_time, maxWait }) => {
  const { minutes, seconds } = useDynamicCountdown(cr_time, maxWait);

  return (
    <div>
        <p><strong>Time Left:</strong> {minutes}:{seconds < 10 ? `0${seconds}` : seconds} Minutes</p>    
    </div>
  );
};

export default CountdownTimer;
