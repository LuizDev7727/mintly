import { generateAudio } from "@/functions/audio/generate-audio.ts";
import { checkMembership } from "@/infra/http/middleware/check-membership.ts";
import { tracer } from "@/infra/http/tracer/tracer.ts";
import { generateAudioSchema } from "@/schemas/generate-audio.schema.ts";
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { checkUserSession } from "../../../middleware/check-user-session.ts";

export const generateAudioRoute: FastifyPluginAsyncZod = async (app) => {
  app.post(
    "/api/:slug/generate-audio",
    {
      preHandler: [checkUserSession],
      schema: {
        params: z.object({
          slug: z.string(),
        }),
        body: generateAudioSchema,
        response: {
          202: z.object({
            runId: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { slug } = request.params;
      const body = request.body;
      const { id: userId } = request.user;

      const span = tracer.startSpan("generateAudio");
      span.setAttribute("organization.slug", slug);

      await checkMembership({ organizationSlug: slug, userId });

      const { runId } = await generateAudio(body);

      span.end();

      return reply.status(202).send({ runId });
    },
  );
};
