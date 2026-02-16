import z from "zod";

const normalizeMobile = (value: string) =>
  value.replace(/\s+/g, "").replace(/-/g, "");

const mobileNumberField = z
  .string()
  .nonempty("Mobile number is required")
  .transform(normalizeMobile) 
  .refine(
    (val) => /^(?:\+91)?[6-9]\d{9}$/.test(val),
    "Invalid mobile number. Must be 10 digits or +91XXXXXXXXXX"
  );

// User Search Schema
export const UserSearchSchema = z.object({
  mobile: mobileNumberField,
});

export type UserSearchFormValues = z.infer<typeof UserSearchSchema>;

// Payment Schema
export const PaymentSchema = z.object({
  mobile: mobileNumberField,
});

export type PaymentFormValues = z.infer<typeof PaymentSchema>;

// OTP Schema
export const OtpSchema = z.object({
  telephone: mobileNumberField,
});

export type OtpFormValues = z.infer<typeof OtpSchema>;

// Circle Search Schema
export const CircleSearchSchema = z.object({
  phoneNumber: mobileNumberField,
});

export type CircleSearchFormValues = z.infer<typeof CircleSearchSchema>;

// Export standalone field
export const mobileNumberSchema = mobileNumberField;