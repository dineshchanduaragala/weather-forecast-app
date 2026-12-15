export function formatTemp(celsius, unit) {
  if (typeof celsius !== "number" || Number.isNaN(celsius)) return "--";
  if (unit === "F") {
    return `${Math.round((celsius * 9) / 5 + 32)}°F`;
  }
  return `${Math.round(celsius)}°C`;
}

export function parseLocalDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`);
}

export function getOpenWeatherIconUrl(iconCode) {
  return iconCode
    ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
    : "";
}

export function groupDailyForecast(list = []) {
  const byDate = new Map();

  for (const item of list) {
    const [dateKey, timePart] = (item.dt_txt || "").split(" ");
    if (!dateKey) continue;

    if (!byDate.has(dateKey)) {
      byDate.set(dateKey, []);
    }
    byDate.get(dateKey).push({ ...item, timePart });
  }

  return Array.from(byDate.entries())
    .slice(0, 5)
    .map(([date, entries]) => {
      const maxTemp = Math.max(...entries.map((e) => e.main.temp_max));
      const minTemp = Math.min(...entries.map((e) => e.main.temp_min));
      const representative =
        entries.find((e) => e.timePart === "12:00:00") ||
        entries[Math.floor(entries.length / 2)];

      return {
        date,
        maxTemp,
        minTemp,
        icon: representative?.weather?.[0]?.icon || "",
        description: representative?.weather?.[0]?.description || "Weather",
      };
    });
}
