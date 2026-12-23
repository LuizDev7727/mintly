import type { generateAudioTask } from "@/infra/trigger/generate-audio.task.ts";
import type { generateAudioSchema } from "@/schemas/generate-audio.schema.ts";
import { tasks } from "@trigger.dev/sdk";
import type { z } from "zod";

type GenerateAudioParams = z.infer<typeof generateAudioSchema>;

type GenerateAudioResponse = {
  runId: string;
};

export async function generateAudio(
  params: GenerateAudioParams,
): Promise<GenerateAudioResponse> {
  const {
    text,
    voiceDescription,
  } = params;

  const { id: runId } = await tasks.trigger<typeof generateAudioTask>(
    "generate-audio",
    {
      text,
      voiceDescription,
    },
  );

  return { runId };
}
