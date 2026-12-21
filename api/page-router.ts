import { z } from "zod";
import { createRouter, adminQuery, publicQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { pages } from "@db/schema";
import { and, desc, eq, sql } from "drizzle-orm";

export const pageRouter = createRouter({
  list: adminQuery
    .input(
      z.object({
        status: z.string().optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      try {
      const db = getDb();
      const where = input?.status
        ? eq(pages.status, input.status as any)
        : undefined;

      const items = await db
        .select()
        .from(pages)
        .where(where)
        .orderBy(desc(pages.createdAt))
        .limit(input?.limit ?? 50)
        .offset(input?.offset ?? 0);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(pages)
        .where(where);

      return {
        items,
        total: countResult[0]?.count ?? 0,
      };
      } catch (error) {
        handleDbError(error);
      }
    }),

  getBySlug: publicQuery
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      try {
      const db = getDb();
      const result = await db
        .select()
        .from(pages)
        .where(and(eq(pages.slug, input.slug), eq(pages.status, "published")))
        .limit(1);
      return result[0] ?? null;
      } catch (error) {
        handleDbError(error);
      }
    }),

  create: adminQuery
    .input(
      z.object({
        title: z.string().min(1),
        slug: z.string().min(1),
        content: z.string().optional(),
        excerpt: z.string().optional(),
        coverImage: z.string().optional(),
        status: z.enum(["draft", "published", "archived"]).default("draft"),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const result = await db.insert(pages).values({
        title: input.title,
        slug: input.slug,
        content: input.content ?? null,
        excerpt: input.excerpt ?? null,
        coverImage: input.coverImage ?? null,
        status: input.status,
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
        title: z.string().min(1).optional(),
        slug: z.string().min(1).optional(),
        content: z.string().optional(),
        excerpt: z.string().optional(),
        coverImage: z.string().optional(),
        status: z.enum(["draft", "published", "archived"]).optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const { id, ...data } = input;
      const updates: Record<string, any> = {};
      if (data.title !== undefined) updates.title = data.title;
      if (data.slug !== undefined) updates.slug = data.slug;
      if (data.content !== undefined) updates.content = data.content;
      if (data.excerpt !== undefined) updates.excerpt = data.excerpt;
      if (data.coverImage !== undefined) updates.coverImage = data.coverImage;
      if (data.status !== undefined) updates.status = data.status;
      await db.update(pages).set(updates).where(eq(pages.id, id));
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
      await db.delete(pages).where(eq(pages.id, input.id));
      return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
