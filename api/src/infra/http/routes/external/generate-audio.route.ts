import { generateAudio } from "@/functions/audio/generate-audio.ts";
import { generateAudioSchema } from "@/schemas/generate-audio.schema.ts";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { checkApiKey } from "../../middleware/check-api-key.ts";
import { tracer } from "../../tracer/tracer.ts";

export const generateAudioExternalRoute: FastifyPluginAsyncZod = async (
  app,
) => {
  app.post(
    "/api/v1/generate-audio",
    {
      preHandler: [checkApiKey],
      schema: {
        body: generateAudioSchema,
        response: {
          202: z.object({
            runId: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const body = request.body;

      const span = tracer.startSpan("generate-audio-external");
      span.setAttribute("organization.id", request.organization.id);

      const { runId } = await generateAudio(body);

      span.end();

      return reply.status(202).send({ runId });
    },
  );
};
