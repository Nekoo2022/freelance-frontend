import z from "zod";

export const updateGigSchema = z.object({
  title: z.string().min(5).max(50),
  description: z.string().min(100).max(1000),
  requirements: z.string().min(100).max(1000),
  price: z.string(),
  deliveryTime: z.number(),
});

export type UpdateGigSchemaType = z.infer<typeof updateGigSchema>;
