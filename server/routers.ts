import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { conversationAnalyses, emotionalProfiles, payments, subscriptions, users } from "../drizzle/schema";
import { eq } from "drizzle-orm";

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Emotional Profiles
  profile: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return null;

      const result = await db
        .select()
        .from(emotionalProfiles)
        .where(eq(emotionalProfiles.userId, ctx.user.id));

      return result[0] || null;
    }),

    update: protectedProcedure
      .input(
        z.object({
          scoreHarmonie: z.number().min(0).max(100).optional(),
          traits: z.array(z.any()).optional(),
          dynamique: z.string().optional(),
          auraColor: z.string().optional(),
          auraIntensity: z.number().min(0).max(100).optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const existing = await db
          .select()
          .from(emotionalProfiles)
          .where(eq(emotionalProfiles.userId, ctx.user.id));

        if (existing.length > 0) {
          await db
            .update(emotionalProfiles)
            .set({ ...input, updatedAt: new Date() })
            .where(eq(emotionalProfiles.userId, ctx.user.id));
        } else {
          await db.insert(emotionalProfiles).values({
            userId: ctx.user.id,
            ...input,
          } as any);
        }

        return { success: true };
      }),
  }),

  // Conversation Analyses
  analyze: router({
    create: protectedProcedure
      .input(
        z.object({
          screenshotUrl: z.string(),
          analysisResult: z.object({
            traits: z.array(z.object({ name: z.string(), score: z.number() })),
            dynamics: z.array(z.string()),
            advice: z.array(z.string()),
          }),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        await db.insert(conversationAnalyses).values({
          userId: ctx.user.id,
          screenshotUrl: input.screenshotUrl,
          analysisResult: input.analysisResult,
        });

        return { success: true };
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return [];

      return await db
        .select()
        .from(conversationAnalyses)
        .where(eq(conversationAnalyses.userId, ctx.user.id));
    }),

    get: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) return null;

        const result = await db
          .select()
          .from(conversationAnalyses)
          .where(
            eq(conversationAnalyses.id, input.id) &&
            eq(conversationAnalyses.userId, ctx.user.id)
          );

        return result[0] || null;
      }),
  }),

  // Subscriptions
  subscription: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return null;

      const result = await db
        .select()
        .from(subscriptions)
        .where(eq(subscriptions.userId, ctx.user.id));

      return result[0] || null;
    }),

    upgrade: protectedProcedure
      .input(z.object({ plan: z.enum(["free", "monthly", "annual"]) }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        const existing = await db
          .select()
          .from(subscriptions)
          .where(eq(subscriptions.userId, ctx.user.id));

        if (existing.length > 0) {
          await db
            .update(subscriptions)
            .set({ plan: input.plan, updatedAt: new Date() })
            .where(eq(subscriptions.userId, ctx.user.id));
        } else {
          await db.insert(subscriptions).values({
            userId: ctx.user.id,
            plan: input.plan,
            status: input.plan === "free" ? "free" : "pending",
          });
        }

        return { success: true };
      }),
  }),

  // Payments (Admin)
  payment: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return [];

      // Seuls les admins peuvent voir tous les paiements
      if (ctx.user?.role !== "admin") {
        return await db
          .select()
          .from(payments)
          .where(eq(payments.userId, ctx.user.id));
      }

      return await db.select().from(payments);
    }),

    confirm: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        // Vérifier que c'est un admin
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }

        await db
          .update(payments)
          .set({ status: "confirmed", confirmedAt: new Date(), confirmedBy: ctx.user.id })
          .where(eq(payments.id, input.id));

        return { success: true };
      }),

    cancel: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");

        // Vérifier que c'est un admin
        if (ctx.user?.role !== "admin") {
          throw new Error("Unauthorized");
        }

        await db
          .update(payments)
          .set({ status: "cancelled" })
          .where(eq(payments.id, input.id));

        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
