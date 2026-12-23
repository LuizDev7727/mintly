import { z } from "zod";

export const generateAudioSchema = z
  .object({
    text: z.string().min(1).max(5000),
    voiceDescription: z.string().min(1).optional()
  })
