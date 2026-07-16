import { z } from "zod";
import { createRouter, publicQuery, adminQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { faqs } from "@db/schema";
import { eq, asc } from "drizzle-orm";

export const faqRouter = createRouter({
  list: publicQuery
    .input(
      z.object({
        category: z.string().optional(),
      }).optional()
    )
    .query(async ({ input }) => {
      try {
      const db = getDb();
      const where = input?.category
        ? eq(faqs.category, input.category)
        : undefined;

      return db
        .select()
        .from(faqs)
        .where(where)
        .orderBy(asc(faqs.order));
      } catch (error) {
        handleDbError(error);
      }
    }),

  create: adminQuery
    .input(
      z.object({
        question: z.string().min(1),
        answer: z.string().min(1),
        category: z.string().optional(),
        order: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const result = await db.insert(faqs).values({
        question: input.question,
        answer: input.answer,
        category: input.category ?? null,
        order: input.order ?? 0,
      }).returning();
      return { id: Number(result[0].id), success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),

  update: adminQuery
    .input(
      z.object({
        id: z.number(),
        question: z.string().min(1).optional(),
        answer: z.string().optional(),
        category: z.string().optional(),
        order: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const { id, ...data } = input;
      const updates: Record<string, any> = {};
      if (data.question !== undefined) updates.question = data.question;
      if (data.answer !== undefined) updates.answer = data.answer;
      if (data.category !== undefined) updates.category = data.category;
      if (data.order !== undefined) updates.order = data.order;
      await db.update(faqs).set(updates).where(eq(faqs.id, id));
      return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      await db.delete(faqs).where(eq(faqs.id, input.id));
      return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
