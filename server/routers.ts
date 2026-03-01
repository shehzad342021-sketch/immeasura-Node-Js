import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createRoadmapSubmission, getRoadmapSubmission } from "./db";
import { notifyOwner } from "./_core/notification";

const goalSchema = z.object({
  lifeGoal: z.string(),
  businessGoal: z.string(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  roadmap: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required"),
          email: z.string().email("Valid email is required"),
          company: z.string().min(1, "Company is required"),
          year1Goals: goalSchema,
          year3Goals: goalSchema,
          year5Goals: goalSchema,
          year10Goals: goalSchema,
          bhagGoals: goalSchema,
        })
      )
      .mutation(async ({ input }) => {
        const id = await createRoadmapSubmission({
          name: input.name,
          email: input.email,
          company: input.company,
          year1Goals: input.year1Goals,
          year3Goals: input.year3Goals,
          year5Goals: input.year5Goals,
          year10Goals: input.year10Goals,
          bhagGoals: input.bhagGoals,
        });

        // Notify Mickey about the new submission
        await notifyOwner({
          title: `New Dirt Road Map: ${input.name} (${input.company})`,
          content: `A new Dirt Road Map has been submitted.\n\nName: ${input.name}\nEmail: ${input.email}\nCompany: ${input.company}\n\nYear 1 Life: ${input.year1Goals.lifeGoal}\nYear 1 Business: ${input.year1Goals.businessGoal}\n\nYear 3 Life: ${input.year3Goals.lifeGoal}\nYear 3 Business: ${input.year3Goals.businessGoal}\n\nYear 5 Life: ${input.year5Goals.lifeGoal}\nYear 5 Business: ${input.year5Goals.businessGoal}\n\nYear 10 Life: ${input.year10Goals.lifeGoal}\nYear 10 Business: ${input.year10Goals.businessGoal}\n\nBHAG: ${input.bhagGoals.lifeGoal}\nWhat Changes: ${input.bhagGoals.businessGoal}`,
        }).catch((err) => {
          console.warn("[Roadmap] Failed to notify owner:", err);
        });

        return { id, success: true };
      }),

    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const submission = await getRoadmapSubmission(input.id);
        if (!submission) {
          throw new Error("Submission not found");
        }
        return submission;
      }),
  }),
});

export type AppRouter = typeof appRouter;
