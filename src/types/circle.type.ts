export interface Circle {
  circleId: string
  name: string
  description: string | null
  address: string | null
  mobileNumber: string | null
  whatsappNumber: string | null
  emailAddress: string | null
  lattitude: string | null
  longitude: string | null
  location: string | null
  restrictLocation: boolean
  brochureUrl: string[]
  active: boolean
}

export type FormMode = "none" | "create" | "view" | "edit";

export type StatusMessage = {
  text: string;
  color: "error" | "success" | "info";
};