import { useState, useEffect } from "react";

const useDynamicCountdown = (cr_time, maxWait) => {
  // Convert `cr_time` to a Date object and calculate the end time
  const [timeLeft, setTimeLeft] = useState(() => {
    const [crHours, crMinutes] = cr_time.split(/:| /); // Split `09:45 AM` into hours and minutes
    const period = cr_time.includes("AM") ? "AM" : "PM";
    const now = new Date();

    // Create `cr_time` as a Date object
    const creationTime = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      period === "PM" ? +crHours % 12 + 12 : +crHours % 12, // Convert hours to 24-hour format
      +crMinutes
    );

    const endTime = new Date(creationTime.getTime() + maxWait * 60 * 1000); // Add `maxWait` to creation time
    const remainingTime = Math.max(0, Math.floor((endTime - now) / 1000)); // Calculate remaining time in seconds

    return remainingTime;
  });

  useEffect(() => {
    if (timeLeft <= 0) return; // Stop when countdown reaches 0

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer); // Cleanup on component unmount
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60); // Calculate remaining minutes
  const seconds = timeLeft % 60; // Calculate remaining seconds

  return { minutes, seconds };
};

export default useDynamicCountdown;
