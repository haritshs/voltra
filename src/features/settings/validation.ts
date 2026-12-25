import type { SettingsErrors, SettingsForm } from "../../types/energy";

export function toNumber(value: string) {
  const cleaned = value.replace(/,/g, "").trim();
  return cleaned === "" ? NaN : Number(cleaned);
}

export function validate(form: SettingsForm): SettingsErrors {
  const errors: SettingsErrors = {};
  const floors = toNumber(form.floors);
  const area = toNumber(form.area);
  const capacity = toNumber(form.capacity);

  if (!form.name.trim()) errors.name = "Building name is required";
  if (!Number.isInteger(floors) || floors < 1 || floors > 200) errors.floors = "Enter a whole number from 1 to 200";
  if (!(area > 0)) errors.area = "Enter the floor area in m²";
  if (!(capacity >= 50 && capacity <= 10000)) errors.capacity = "Capacity must be between 50 and 10,000 kW";
  if (form.days.length === 0) errors.days = "Pick at least one operating day";
  if (form.open >= form.close) errors.close = "Closing time must be after opening time";

  return errors;
}

export function countChanges(form: SettingsForm, saved: SettingsForm) {
  return (Object.keys(form) as (keyof SettingsForm)[]).filter(
    (key) => JSON.stringify(form[key]) !== JSON.stringify(saved[key]),
  ).length;
}

export type FieldChange = <K extends keyof SettingsForm>(key: K, value: SettingsForm[K]) => void;