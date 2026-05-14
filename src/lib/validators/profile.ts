import { z } from "zod";

export const profileSchema = z.object({

  firstName: z.string()
    .min(2, "First name is required")
    .regex(/^[a-zA-Z\s]*$/, "First name can only contain letters"),
  lastName: z.string()
    .min(2, "Last name is required")
    .regex(/^[a-zA-Z\s]*$/, "Last name can only contain letters"),
  
  country: z.string().optional(),
  state: z.string().optional(),
  
  email: z.string().email(), 
  phoneNumber: z.string()
    .regex(/^\+?[0-9]*$/, "Invalid phone number. Only numbers and + allowed")
    .optional()
    .or(z.literal("")),
  
  name: z.string().optional(), 
  bio: z.string().optional(),
  avatar: z.string().optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
