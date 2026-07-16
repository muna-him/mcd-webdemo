import { z } from "zod";
import { createRouter, publicQuery, adminQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { testimonials } from "@db/schema";
import { eq, desc } from "drizzle-orm";

export const testimonialRouter = createRouter({
  list: publicQuery
    .input(
      z.object({
        featured: z.boolean().optional(),
        limit: z.number().min(1).max(100).default(50),
      }).optional()
    )
    .query(async ({ input }) => {
      try {
      const db = getDb();
      const where = input?.featured
        ? eq(testimonials.featured, 1)
        : undefined;

      return db
        .select()
        .from(testimonials)
        .where(where)
        .orderBy(desc(testimonials.createdAt))
        .limit(input?.limit ?? 50);
      } catch (error) {
        handleDbError(error);
      }
    }),

  create: adminQuery
    .input(
      z.object({
        name: z.string().min(1),
        role: z.string().optional(),
        company: z.string().optional(),
        content: z.string().min(1),
        rating: z.number().min(1).max(5).default(5),
        propertyId: z.number().optional(),
        featured: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const result = await db.insert(testimonials).values({
        name: input.name,
        role: input.role ?? null,
        company: input.company ?? null,
        content: input.content,
        rating: input.rating,
        propertyId: input.propertyId ?? null,
        featured: input.featured ?? 0,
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
        name: z.string().min(1).optional(),
        role: z.string().optional(),
        company: z.string().optional(),
        content: z.string().optional(),
        rating: z.number().min(1).max(5).optional(),
        featured: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const { id, ...data } = input;
      const updates: Record<string, any> = {};
      if (data.name !== undefined) updates.name = data.name;
      if (data.role !== undefined) updates.role = data.role;
      if (data.company !== undefined) updates.company = data.company;
      if (data.content !== undefined) updates.content = data.content;
      if (data.rating !== undefined) updates.rating = data.rating;
      if (data.featured !== undefined) updates.featured = data.featured;
      await db.update(testimonials).set(updates).where(eq(testimonials.id, id));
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
      await db.delete(testimonials).where(eq(testimonials.id, input.id));
      return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
