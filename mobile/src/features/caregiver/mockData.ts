import type { Senior } from "./types";

// Three test scenarios for two seniors.
// They cover all three statuses without a backend.
export const MOCK_SCENARIOS: Senior[][] = [
  [
    {
      id: "mama",
      name: "Mama",
      status: "confirmed",
      confirmedAt: "08:42",
      confirmationVerb: "potwierdziła",
    },
    {
      id: "tata",
      name: "Tata",
      status: "pending",
      confirmationVerb: "potwierdził",
    },
  ],
  [
    {
      id: "mama",
      name: "Mama",
      status: "overdue",
      alertAt: "12:00",
      confirmationVerb: "potwierdziła",
    },
    {
      id: "tata",
      name: "Tata",
      status: "confirmed",
      confirmedAt: "09:15",
      confirmationVerb: "potwierdził",
    },
  ],
  [
    {
      id: "mama",
      name: "Mama",
      status: "pending",
      confirmationVerb: "potwierdziła",
    },
    {
      id: "tata",
      name: "Tata",
      status: "overdue",
      alertAt: "12:00",
      confirmationVerb: "potwierdził",
    },
  ],
];
