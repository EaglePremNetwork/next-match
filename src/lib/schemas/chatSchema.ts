import z from "zod";

export const chatSchema = z.object({
  text: z.string().min(1),
});

export type chatSchema = z.infer<typeof chatSchema>;
