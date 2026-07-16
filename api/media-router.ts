import { z } from "zod";
import { createRouter, adminQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { media } from "@db/schema";
import { desc, eq, sql } from "drizzle-orm";

export const mediaRouter = createRouter({
  list: adminQuery
    .input(
      z.object({
        folder: z.string().optional(),
        mimeType: z.string().optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      try {
      const db = getDb();
      const conditions = [];
      if (input?.folder) {
        conditions.push(sql`${media.folder} = ${input.folder}`);
      }
      if (input?.mimeType) {
        conditions.push(sql`${media.mimeType} LIKE ${"%" + input.mimeType + "%"}`);
      }
      const where = conditions.length > 0 ? sql.join(conditions, sql` AND `) : undefined;

      const items = await db
        .select()
        .from(media)
        .where(where)
        .orderBy(desc(media.createdAt))
        .limit(input?.limit ?? 50)
        .offset(input?.offset ?? 0);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(media)
        .where(where);

      return {
        items,
        total: countResult[0]?.count ?? 0,
      };
      } catch (error) {
        handleDbError(error);
      }
    }),

  create: adminQuery
    .input(
      z.object({
        filename: z.string().min(1),
        originalName: z.string().min(1),
        mimeType: z.string().min(1),
        size: z.number().min(0),
        url: z.string().min(1),
        alt: z.string().optional(),
        folder: z.string().optional(),
        uploadedBy: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const result = await db.insert(media).values({
        filename: input.filename,
        originalName: input.originalName,
        mimeType: input.mimeType,
        size: input.size,
        url: input.url,
        alt: input.alt ?? null,
        folder: input.folder ?? "uploads",
        uploadedBy: input.uploadedBy ?? null,
      }).returning();
      return { id: Number(result[0].id), success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      await db.delete(media).where(eq(media.id, input.id));
      return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),

  updateAlt: adminQuery
    .input(z.object({ id: z.number(), alt: z.string().optional() }))
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      await db.update(media).set({ alt: input.alt ?? null }).where(eq(media.id, input.id));
      return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
