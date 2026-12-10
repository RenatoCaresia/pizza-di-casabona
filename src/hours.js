// Os índices seguem domingo = 0. Abertura inclusiva e fechamento exclusivo.
const format = (t) => t.replace(":00", "h").replace(":", "h");
export function serviceState(schedule, date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: schedule.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const index = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    values.weekday,
  );
  const clock = values.hour + ":" + values.minute,
    today = schedule.days[index];
  if (today.opens && clock >= today.opens && clock < today.closes)
    return { open: true, label: "Aberto agora · até " + format(today.closes) };
  for (let delta = 0; delta <= 7; delta++) {
    const next = schedule.days[(index + delta) % 7];
    if (next.opens && (delta > 0 || clock < next.opens))
      return {
        open: false,
        label:
          "Fechado · abrimos " +
          (delta === 0 ? "hoje" : next.day) +
          " às " +
          format(next.opens),
      };
  }
  return { open: false, label: "Fechado · consulte a casa" };
}
