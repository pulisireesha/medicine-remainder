// Local YYYY-MM-DD helper (avoids UTC offset bugs from toISOString)
export const getTodayDateString = (now = new Date()) => {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// Due Now window in minutes (from scheduled time through +15 minutes)
const DUE_WINDOW_MINUTES = 15;

export const getReminderStatus = (medicine, now = new Date()) => {
  if (medicine.status === "Taken") {
    return "Taken";
  }

  const [year, month, day] = medicine.date.split("-").map(Number);
  const [hours, minutes] = medicine.time.split(":").map(Number);

  const scheduled = new Date(year, month - 1, day, hours, minutes, 0, 0);
  const diffMinutes = (now.getTime() - scheduled.getTime()) / 60000;

  if (diffMinutes < 0) {
    return "Upcoming";
  }
  if (diffMinutes <= DUE_WINDOW_MINUTES) {
    return "Due Now";
  }
  return "Missed";
};

export const formatTime12h = (timeStr) => {
  if (!timeStr) return "";
  const [hStr, mStr] = timeStr.split(":");
  let hours = Number(hStr);
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return `${String(hours).padStart(2, "0")}:${mStr} ${ampm}`;
};

export const sortByDateAndTime = (medicines) => {
  return [...medicines].sort((a, b) => {
    const keyA = `${a.date} ${a.time}`;
    const keyB = `${b.date} ${b.time}`;
    return keyA.localeCompare(keyB);
  });
};
