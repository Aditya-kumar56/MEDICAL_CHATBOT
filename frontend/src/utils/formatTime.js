// Returns the current time as something like "10:45 AM".
// Used whenever we create a new message so it gets a real timestamp.
const getCurrentTime = () => {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const period = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  if (hours === 0) hours = 12; // 0 should display as 12, not 0

  return `${hours}:${minutes} ${period}`;
}

export default getCurrentTime