/**
 * Trust-bar counters shown on the homepage.
 * TODO(owner): replace placeholder figures with your real, honest numbers
 * before launch. Inflated stats erode the trust this brand is built on.
 */

export type Counter = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export const counters: Counter[] = [
  { label: "Students Enrolled", value: 4200, suffix: "+" },
  { label: "Countries Served", value: 32, suffix: "+" },
  { label: "Certified Teachers", value: 85, suffix: "+" },
  { label: "Years of Experience", value: 12, suffix: "+" },
];
