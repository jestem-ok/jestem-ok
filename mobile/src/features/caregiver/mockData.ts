export type ConfirmationStatus = "confirmed" | "pending" | "overdue";

export type Senior = {
  id: string;
  name: string;
  status: ConfirmationStatus;
  confirmedAt?: string;
  alertAt?: string;
  confirmationVerb: "potwierdziła" | "potwierdził";
};

// Trzy scenariusze testowe dla dwóch podopiecznych.
// Pozwolą one sprawdzić wszystkie trzy stany bez backendu.
export const MOCK_SCENARIOS: Senior[][] = [
  [
    {
      id: "mama",
      name: "Mama",
      status: "confirmed",
      confirmedAt: "08:42",
      confirmationVerb: "potwierdziła"
    },
    {
      id: "tata",
      name: "Tata",
      status: "pending",
      confirmationVerb: "potwierdził"
    },
  ],
  [
    {
      id: "mama",
      name: "Mama",
      status: "overdue",
      alertAt: "12:00",
      confirmationVerb: "potwierdziła"
    },
    {
      id: "tata",
      name: "Tata",
      status: "confirmed",
      confirmedAt: "09:15",
      confirmationVerb: "potwierdził"
    },
  ],
  [
    {
      id: "mama",
      name: "Mama",
      status: "pending",
      confirmationVerb: "potwierdziła"
    },
    {
      id: "tata",
      name: "Tata",
      status: "overdue",
      alertAt: "12:00",
      confirmationVerb: "potwierdził"
    },
  ],
];