import { z } from "zod";
import { createRouter, publicQuery, adminQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { enquiries } from "@db/schema";
import { desc, eq, sql } from "drizzle-orm";

export const enquiryRouter = createRouter({
  create: publicQuery
    .input(
      z.object({
        fullName: z.string().trim().min(1).max(255),
        email: z.string().email(),
        phone: z.string().trim().min(1).max(32),
        whatsapp: z.string().trim().max(32).optional(),
        interestedPropertyId: z.number().optional(),
        budgetRange: z.string().trim().max(100).optional(),
        preferredLocation: z.string().trim().max(255).optional(),
        message: z.string().trim().max(5000).optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const result = await db.insert(enquiries).values({
        fullName: input.fullName,
        email: input.email,
        phone: input.phone,
        whatsapp: input.whatsapp ?? null,
        interestedPropertyId: input.interestedPropertyId ?? null,
        budgetRange: input.budgetRange ?? null,
        preferredLocation: input.preferredLocation ?? null,
        message: input.message ?? null,
      }).returning();
      return { id: Number(result[0].id), success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),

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
        ? eq(enquiries.status, input.status as any)
        : undefined;

      const items = await db
        .select()
        .from(enquiries)
        .where(where)
        .orderBy(desc(enquiries.createdAt))
        .limit(input?.limit ?? 50)
        .offset(input?.offset ?? 0);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(enquiries)
        .where(where);

      return {
        items,
        total: countResult[0]?.count ?? 0,
      };
      } catch (error) {
        handleDbError(error);
      }
    }),

  updateStatus: adminQuery
    .input(
      z.object({
        id: z.number(),
        status: z.enum(["new", "contacted", "qualified", "closed"]),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      await db
        .update(enquiries)
        .set({ status: input.status })
        .where(eq(enquiries.id, input.id));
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
      await db.delete(enquiries).where(eq(enquiries.id, input.id));
      return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
