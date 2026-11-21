// Dashboard defaults saved in this browser and edited on /settings.
export interface DashboardDefaults {
  cutoffTime: string; // London local time, HH:MM
  dayAhead: boolean;
}

const STORAGE_KEY = 'windward.defaults';
export const BUILT_IN_DEFAULTS: DashboardDefaults = { cutoffTime: '10:00', dayAhead: true };

export function loadDefaults(): DashboardDefaults {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (saved && /^\d{2}:\d{2}$/.test(saved.cutoffTime) && typeof saved.dayAhead === 'boolean') {
      return { cutoffTime: saved.cutoffTime, dayAhead: saved.dayAhead };
    }
  } catch {
    // unreadable storage: fall back to the built-in defaults
  }
  return BUILT_IN_DEFAULTS;
}

export function saveDefaults(defaults: DashboardDefaults): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
}

export function resetDefaults(): void {
  localStorage.removeItem(STORAGE_KEY);
}
