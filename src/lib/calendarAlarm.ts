export function downloadPhoneReminderIcs(options: {
  title: string;
  description: string;
  timeHHMM: string; // e.g. "18:30"
  daysLabel?: string;
}) {
  const [hh, mm] = options.timeHHMM.split(":").map((n) => parseInt(n, 10));
  const now = new Date();
  const start = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    Number.isFinite(hh) ? hh : 9,
    Number.isFinite(mm) ? mm : 0,
    0,
  );

  // If the chosen time already passed today, schedule for tomorrow
  if (start.getTime() <= now.getTime()) {
    start.setDate(start.getDate() + 1);
  }

  const end = new Date(start.getTime() + 15 * 60 * 1000); // 15-min block
  const pad = (n: number) => String(n).padStart(2, "0");
  const formatLocal = (d: Date) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(
      d.getHours(),
    )}${pad(d.getMinutes())}00`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//BuilderPath//AWS Student Builder Tracker//EN",
    "BEGIN:VEVENT",
    `UID:builderpath-${Date.now()}@student-builder-tracker.amplify.app`,
    `DTSTAMP:${formatLocal(now)}`,
    `DTSTART:${formatLocal(start)}`,
    `DTEND:${formatLocal(end)}`,
    `SUMMARY:BuilderPath: Complete ${options.title}`,
    `DESCRIPTION:${options.description.replace(/\n/g, " ")}`,
    "BEGIN:VALARM",
    "TRIGGER:PT0M",
    "ACTION:DISPLAY",
    `DESCRIPTION:Time to complete ${options.title} on AWS Builder Center!`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `builderpath-${options.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
