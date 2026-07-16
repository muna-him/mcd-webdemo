import { z } from "zod";
import { createRouter, publicQuery, adminQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { jobs } from "@db/schema";
import { eq, desc, sql, and } from "drizzle-orm";

import { slugify } from "./lib/slug";

export const jobRouter = createRouter({
  list: publicQuery
    .input(
      z.object({
        department: z.string().optional(),
        active: z.boolean().optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      try {
      const db = getDb();
      const filters = [];

      if (input?.department) {
        filters.push(eq(jobs.department, input.department));
      }
      if (input?.active !== undefined) {
        filters.push(eq(jobs.isActive, input.active ? 1 : 0));
      }

      const where = filters.length > 0 ? and(...filters) : undefined;

      const items = await db
        .select()
        .from(jobs)
        .where(where)
        .orderBy(desc(jobs.createdAt))
        .limit(input?.limit ?? 50)
        .offset(input?.offset ?? 0);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(jobs)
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
        .from(jobs)
        .where(eq(jobs.slug, input.slug))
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
        department: z.string().optional(),
        location: z.string().optional(),
        type: z.enum(["full_time", "part_time", "contract", "internship"]).default("full_time"),
        description: z.string().min(1),
        requirements: z.array(z.string()).optional(),
        responsibilities: z.array(z.string()).optional(),
        salaryRange: z.string().optional(),
        isActive: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const slug = slugify(input.title);
      const result = await db.insert(jobs).values({
        title: input.title,
        slug,
        department: input.department ?? null,
        location: input.location ?? null,
        type: input.type,
        description: input.description,
        requirements: input.requirements ?? null,
        responsibilities: input.responsibilities ?? null,
        salaryRange: input.salaryRange ?? null,
        isActive: input.isActive ?? 1,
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
        department: z.string().optional(),
        location: z.string().optional(),
        type: z.enum(["full_time", "part_time", "contract", "internship"]).optional(),
        description: z.string().optional(),
        requirements: z.array(z.string()).optional(),
        responsibilities: z.array(z.string()).optional(),
        salaryRange: z.string().optional(),
        isActive: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const { id, ...data } = input;
      const updates: Record<string, any> = {};
      if (data.title !== undefined) { updates.title = data.title; updates.slug = slugify(data.title); }
      if (data.department !== undefined) updates.department = data.department;
      if (data.location !== undefined) updates.location = data.location;
      if (data.type !== undefined) updates.type = data.type;
      if (data.description !== undefined) updates.description = data.description;
      if (data.requirements !== undefined) updates.requirements = data.requirements;
      if (data.responsibilities !== undefined) updates.responsibilities = data.responsibilities;
      if (data.salaryRange !== undefined) updates.salaryRange = data.salaryRange;
      if (data.isActive !== undefined) updates.isActive = data.isActive;
      await db.update(jobs).set(updates).where(eq(jobs.id, id));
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
      await db.delete(jobs).where(eq(jobs.id, input.id));
      return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
