import { z } from "zod";
import { createRouter, publicQuery, adminQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { blogPosts } from "@db/schema";
import { eq, desc, sql } from "drizzle-orm";

import { slugify } from "./lib/slug";

export const blogRouter = createRouter({
  list: publicQuery
    .input(
      z.object({
        category: z.string().optional(),
        limit: z.number().min(1).max(100).default(20),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      try {
      const db = getDb();
      const where = input?.category
        ? eq(blogPosts.category, input.category)
        : undefined;

      const items = await db
        .select()
        .from(blogPosts)
        .where(where)
        .orderBy(desc(blogPosts.publishedAt))
        .limit(input?.limit ?? 20)
        .offset(input?.offset ?? 0);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(blogPosts)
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
        .from(blogPosts)
        .where(eq(blogPosts.slug, input.slug))
        .limit(1);
      return result[0] ?? null;
      } catch (error) {
        handleDbError(error);
      }
    }),

  search: publicQuery
    .input(z.object({ query: z.string() }))
    .query(async ({ input }) => {
      try {
      const db = getDb();
      return db
        .select()
        .from(blogPosts)
        .where(
          sql`${blogPosts.title} LIKE ${`%${input.query}%`} OR ${blogPosts.content} LIKE ${`%${input.query}%`}`
        )
        .limit(20);
      } catch (error) {
        handleDbError(error);
      }
    }),

  create: adminQuery
    .input(
      z.object({
        title: z.string().min(1),
        content: z.string().min(1),
        excerpt: z.string().optional(),
        coverImage: z.string().optional(),
        author: z.string().optional(),
        category: z.string().optional(),
        tags: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const slug = slugify(input.title);
      const result = await db.insert(blogPosts).values({
        title: input.title,
        slug,
        content: input.content,
        excerpt: input.excerpt ?? null,
        coverImage: input.coverImage ?? null,
        author: input.author ?? null,
        category: input.category ?? null,
        tags: input.tags ?? null,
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
        content: z.string().optional(),
        excerpt: z.string().optional(),
        coverImage: z.string().optional(),
        author: z.string().optional(),
        category: z.string().optional(),
        tags: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const { id, ...data } = input;
      const updates: Record<string, any> = {};
      if (data.title !== undefined) { updates.title = data.title; updates.slug = slugify(data.title); }
      if (data.content !== undefined) updates.content = data.content;
      if (data.excerpt !== undefined) updates.excerpt = data.excerpt;
      if (data.coverImage !== undefined) updates.coverImage = data.coverImage;
      if (data.author !== undefined) updates.author = data.author;
      if (data.category !== undefined) updates.category = data.category;
      if (data.tags !== undefined) updates.tags = data.tags;
      await db.update(blogPosts).set(updates).where(eq(blogPosts.id, id));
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
      await db.delete(blogPosts).where(eq(blogPosts.id, input.id));
      return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
