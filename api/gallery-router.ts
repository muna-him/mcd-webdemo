import { z } from "zod";
import { createRouter, publicQuery, adminQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { galleryAlbums } from "@db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { slugify } from "./lib/slug";

export const galleryRouter = createRouter({
  list: publicQuery
    .input(
      z.object({
        category: z.string().optional(),
        status: z.string().optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      try {
        const db = getDb();
        const where = input?.category
          ? eq(galleryAlbums.category, input.category)
          : input?.status
            ? eq(galleryAlbums.status, input.status as "draft" | "published" | "archived")
            : undefined;

        const items = await db
          .select()
          .from(galleryAlbums)
          .where(where)
          .orderBy(desc(galleryAlbums.sortOrder), desc(galleryAlbums.createdAt))
          .limit(input?.limit ?? 50)
          .offset(input?.offset ?? 0);

        const countResult = await db
          .select({ count: sql<number>`count(*)` })
          .from(galleryAlbums)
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
          .from(galleryAlbums)
          .where(eq(galleryAlbums.slug, input.slug))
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
        description: z.string().optional(),
        coverImage: z.string().optional(),
        category: z.string().optional(),
        images: z.array(z.string()).optional(),
        sortOrder: z.number().optional(),
        status: z.enum(["draft", "published", "archived"]),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const db = getDb();
        const slug = slugify(input.title);
        const result = await db.insert(galleryAlbums).values({
          title: input.title,
          slug,
          description: input.description ?? null,
          coverImage: input.coverImage ?? null,
          category: input.category ?? null,
          images: input.images ?? [],
          sortOrder: input.sortOrder ?? 0,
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
        description: z.string().optional(),
        coverImage: z.string().optional(),
        category: z.string().optional(),
        images: z.array(z.string()).optional(),
        sortOrder: z.number().optional(),
        status: z.enum(["draft", "published", "archived"]).optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const db = getDb();
        const { id, ...data } = input;
        const updates: Record<string, unknown> = {};
        if (data.title !== undefined) { updates.title = data.title; updates.slug = slugify(data.title); }
        if (data.description !== undefined) updates.description = data.description;
        if (data.coverImage !== undefined) updates.coverImage = data.coverImage;
        if (data.category !== undefined) updates.category = data.category;
        if (data.images !== undefined) updates.images = data.images;
        if (data.sortOrder !== undefined) updates.sortOrder = data.sortOrder;
        if (data.status !== undefined) updates.status = data.status;
        await db.update(galleryAlbums).set(updates).where(eq(galleryAlbums.id, id));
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
        await db.delete(galleryAlbums).where(eq(galleryAlbums.id, input.id));
        return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
