import { z } from "zod";
import { createRouter, adminQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { users } from "@db/schema";
import { desc, eq, sql } from "drizzle-orm";

export const userRouter = createRouter({
  list: adminQuery
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      try {
        const db = getDb();
        const items = await db
          .select()
          .from(users)
          .orderBy(desc(users.createdAt))
          .limit(input?.limit ?? 50)
          .offset(input?.offset ?? 0);

        const countResult = await db
          .select({ count: sql<number>`count(*)` })
          .from(users);

        return {
          items,
          total: countResult[0]?.count ?? 0,
        };
      } catch (error) {
        handleDbError(error);
      }
    }),

  updateRole: adminQuery
    .input(
      z.object({
        id: z.number(),
        role: z.enum(["user", "admin"]),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const db = getDb();
        await db
          .update(users)
          .set({ role: input.role })
          .where(eq(users.id, input.id));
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
        await db.delete(users).where(eq(users.id, input.id));
        return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
