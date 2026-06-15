/** Shared option lists for lead / registration forms. */

export const ageGroups = [
  "Child (4–9)",
  "Pre-teen (10–12)",
  "Teen (13–17)",
  "Adult (18+)",
  "Senior (55+)",
] as const;

/** Markets prioritised first, then a broad fallback list. */
export const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "New Zealand",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Germany",
  "France",
  "Netherlands",
  "Sweden",
  "Ireland",
  "Singapore",
  "Malaysia",
  "South Africa",
  "Other",
] as const;

/** Dialing codes for the phone country-code helper (most common markets). */
export const dialCodes = [
  { code: "+1", label: "US/CA +1" },
  { code: "+44", label: "UK +44" },
  { code: "+61", label: "AU +61" },
  { code: "+64", label: "NZ +64" },
  { code: "+971", label: "UAE +971" },
  { code: "+966", label: "KSA +966" },
  { code: "+974", label: "QA +974" },
  { code: "+965", label: "KW +965" },
  { code: "+49", label: "DE +49" },
  { code: "+33", label: "FR +33" },
] as const;
