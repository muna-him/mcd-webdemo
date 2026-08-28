import { z } from "zod";
import { createRouter, adminQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { activityLogs } from "@db/schema";
import { desc, sql } from "drizzle-orm";

export const activityLogRouter = createRouter({
  list: adminQuery
    .input(
      z.object({
        entityType: z.string().optional(),
        userId: z.number().optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      try {
        const db = getDb();
        const conditions = [];
        if (input?.entityType) {
          conditions.push(sql`${activityLogs.entityType} = ${input.entityType}`);
        }
        if (input?.userId) {
          conditions.push(sql`${activityLogs.userId} = ${input.userId}`);
        }
        const where = conditions.length > 0 ? sql.join(conditions, sql` AND `) : undefined;

        const items = await db
          .select()
          .from(activityLogs)
          .where(where)
          .orderBy(desc(activityLogs.createdAt))
          .limit(input?.limit ?? 50)
          .offset(input?.offset ?? 0);

        const countResult = await db
          .select({ count: sql<number>`count(*)` })
          .from(activityLogs)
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
        action: z.string().min(1),
        entityType: z.string().min(1),
        entityId: z.number().optional(),
        details: z.any().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        if (!ctx.user) {
          throw new Error("Authenticated user is required");
        }
        const db = getDb();
        const result = await db.insert(activityLogs).values({
          userId: ctx.user.id,
          action: input.action,
          entityType: input.entityType,
          entityId: input.entityId ?? null,
          details: input.details ?? null,
        }).returning();
        return { id: Number(result[0].id), success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
