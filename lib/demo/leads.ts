export type DemoLeadStatus = "new" | "in_progress" | "done";

export type DemoLead = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  summary: string;
  image?: string;
  status: DemoLeadStatus;
};
