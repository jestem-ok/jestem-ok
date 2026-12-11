type SeniorBase = {
  id: string;
  name: string;
  confirmationVerb: "potwierdziła" | "potwierdził";
};

export type Senior =
  | (SeniorBase & {
      status: "confirmed";
      confirmedAt: string;
    })
  | (SeniorBase & {
      status: "pending";
    })
  | (SeniorBase & {
      status: "overdue";
      alertAt: string;
    });
