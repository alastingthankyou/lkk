const targets = {
  christmas: { date: new Date(2026, 11, 25, 0, 0, 0), label: "Christmas Day" },
  "new-year": { date: new Date(2027, 0, 1, 0, 0, 0), label: "New Year's Day" }
};

function setUnit(container, unit, value) {
  const element = container.querySelector(`[data-unit="${unit}"]`);
  if (element) element.textContent = String(value).padStart(2, "0");
}

function updateCountdown(name, target) {
  const container = document.querySelector(`[data-countdown="${name}"]`);
  const status = document.querySelector(`[data-countdown-status="${name}"]`);
  if (!container) return;

  const remaining = target.date.getTime() - Date.now();

  if (remaining <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach((unit) => setUnit(container, unit, 0));
    if (status) status.textContent = `${target.label} has arrived.`;
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  setUnit(container, "days", days);
  setUnit(container, "hours", hours);
  setUnit(container, "minutes", minutes);
  setUnit(container, "seconds", seconds);
}

export function initCountdowns() {
  const names = Object.keys(targets);
  if (!names.some((name) => document.querySelector(`[data-countdown="${name}"]`))) return;

  const updateAll = () => names.forEach((name) => updateCountdown(name, targets[name]));
  updateAll();
  window.setInterval(updateAll, 1000);
}
