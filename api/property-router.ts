import { z } from "zod";
import { createRouter, publicQuery, adminQuery, handleDbError } from "./middleware";
import { getDb } from "./queries/connection";
import { properties } from "@db/schema";
import { eq, desc, sql, like, and } from "drizzle-orm";

import { slugify } from "./lib/slug";

export const propertyRouter = createRouter({
  list: publicQuery
    .input(
      z.object({
        type: z.string().optional(),
        status: z.string().optional(),
        city: z.string().optional(),
        minPrice: z.number().optional(),
        maxPrice: z.number().optional(),
        bedrooms: z.number().optional(),
        featured: z.boolean().optional(),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      try {
      const db = getDb();
      const filters = [];

      if (input?.type) {
        filters.push(eq(properties.propertyType, input.type as any));
      }
      if (input?.status) {
        filters.push(eq(properties.listingStatus, input.status as any));
      }
      if (input?.city) {
        filters.push(like(properties.city, `%${input.city}%`));
      }
      if (input?.minPrice !== undefined) {
        filters.push(sql`${properties.price} >= ${input.minPrice}`);
      }
      if (input?.maxPrice !== undefined) {
        filters.push(sql`${properties.price} <= ${input.maxPrice}`);
      }
      if (input?.bedrooms !== undefined) {
        filters.push(sql`${properties.bedrooms} >= ${input.bedrooms}`);
      }
      if (input?.featured) {
        filters.push(eq(properties.featured, 1));
      }

      const where = filters.length > 0 ? and(...filters) : undefined;

      const items = await db
        .select()
        .from(properties)
        .where(where)
        .orderBy(desc(properties.createdAt))
        .limit(input?.limit ?? 50)
        .offset(input?.offset ?? 0);

      const countResult = await db
        .select({ count: sql<number>`count(*)` })
        .from(properties)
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
        .from(properties)
        .where(eq(properties.slug, input.slug))
        .limit(1);
      return result[0] ?? null;
      } catch (error) {
        handleDbError(error);
      }
    }),

  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      try {
      const db = getDb();
      const result = await db
        .select()
        .from(properties)
        .where(eq(properties.id, input.id))
        .limit(1);
      return result[0] ?? null;
      } catch (error) {
        handleDbError(error);
      }
    }),

  featured: publicQuery.query(async () => {
    try {
    const db = getDb();
    return db
      .select()
      .from(properties)
      .where(eq(properties.featured, 1))
      .orderBy(desc(properties.createdAt))
      .limit(6);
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
        .from(properties)
        .where(
          sql`${properties.title} LIKE ${`%${input.query}%`} OR ${properties.fullAddress} LIKE ${`%${input.query}%`} OR ${properties.city} LIKE ${`%${input.query}%`}`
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
        propertyType: z.enum(["apartment", "duplex", "villa", "land", "office_space", "warehouse", "commercial_property"]),
        listingStatus: z.enum(["for_sale", "for_rent", "sold", "rented", "coming_soon"]),
        fullAddress: z.string().min(1),
        city: z.string().min(1),
        state: z.string().min(1),
        price: z.number().min(0),
        rentFrequency: z.string().optional(),
        depositRequirements: z.string().optional(),
        bedrooms: z.number().optional(),
        bathrooms: z.number().optional(),
        toilets: z.number().optional(),
        propertySize: z.number().optional(),
        landSize: z.number().optional(),
        features: z.array(z.string()).optional(),
        mainImage: z.string().min(1),
        imageGallery: z.array(z.string()).optional(),
        videoUrl: z.string().optional(),
        floorPlans: z.array(z.string()).optional(),
        brochureUrl: z.string().optional(),
        description: z.string().min(1),
        contactPhone: z.string().optional(),
        contactEmail: z.string().optional(),
        filterTags: z.array(z.string()).optional(),
        featured: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const slug = slugify(input.title);
      const propertyId = `MCD-${Date.now().toString(36).toUpperCase()}`;
      const result = await db.insert(properties).values({
        title: input.title,
        slug,
        propertyId,
        propertyType: input.propertyType,
        listingStatus: input.listingStatus,
        fullAddress: input.fullAddress,
        city: input.city,
        state: input.state,
        price: String(input.price),
        rentFrequency: input.rentFrequency ?? null,
        depositRequirements: input.depositRequirements ?? null,
        bedrooms: input.bedrooms ?? null,
        bathrooms: input.bathrooms ?? null,
        toilets: input.toilets ?? null,
        propertySize: input.propertySize ?? null,
        landSize: input.landSize ?? null,
        features: input.features ?? null,
        mainImage: input.mainImage,
        imageGallery: input.imageGallery ?? null,
        videoUrl: input.videoUrl ?? null,
        floorPlans: input.floorPlans ?? null,
        brochureUrl: input.brochureUrl ?? null,
        description: input.description,
        contactPhone: input.contactPhone ?? null,
        contactEmail: input.contactEmail ?? null,
        filterTags: input.filterTags ?? null,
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
        title: z.string().min(1).optional(),
        propertyType: z.enum(["apartment", "duplex", "villa", "land", "office_space", "warehouse", "commercial_property"]).optional(),
        listingStatus: z.enum(["for_sale", "for_rent", "sold", "rented", "coming_soon"]).optional(),
        fullAddress: z.string().optional(),
        city: z.string().optional(),
        state: z.string().optional(),
        price: z.number().optional(),
        rentFrequency: z.string().optional(),
        depositRequirements: z.string().optional(),
        bedrooms: z.number().optional(),
        bathrooms: z.number().optional(),
        toilets: z.number().optional(),
        propertySize: z.number().optional(),
        landSize: z.number().optional(),
        features: z.array(z.string()).optional(),
        mainImage: z.string().optional(),
        imageGallery: z.array(z.string()).optional(),
        videoUrl: z.string().optional(),
        floorPlans: z.array(z.string()).optional(),
        brochureUrl: z.string().optional(),
        description: z.string().optional(),
        contactPhone: z.string().optional(),
        contactEmail: z.string().optional(),
        filterTags: z.array(z.string()).optional(),
        featured: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
      const db = getDb();
      const { id, ...data } = input;
      const updates: Record<string, any> = {};
      if (data.title !== undefined) { updates.title = data.title; updates.slug = slugify(data.title); }
      if (data.propertyType !== undefined) updates.propertyType = data.propertyType;
      if (data.listingStatus !== undefined) updates.listingStatus = data.listingStatus;
      if (data.fullAddress !== undefined) updates.fullAddress = data.fullAddress;
      if (data.city !== undefined) updates.city = data.city;
      if (data.state !== undefined) updates.state = data.state;
      if (data.price !== undefined) updates.price = String(data.price);
      if (data.rentFrequency !== undefined) updates.rentFrequency = data.rentFrequency;
      if (data.depositRequirements !== undefined) updates.depositRequirements = data.depositRequirements;
      if (data.bedrooms !== undefined) updates.bedrooms = data.bedrooms;
      if (data.bathrooms !== undefined) updates.bathrooms = data.bathrooms;
      if (data.toilets !== undefined) updates.toilets = data.toilets;
      if (data.propertySize !== undefined) updates.propertySize = data.propertySize;
      if (data.landSize !== undefined) updates.landSize = data.landSize;
      if (data.features !== undefined) updates.features = data.features;
      if (data.mainImage !== undefined) updates.mainImage = data.mainImage;
      if (data.imageGallery !== undefined) updates.imageGallery = data.imageGallery;
      if (data.videoUrl !== undefined) updates.videoUrl = data.videoUrl;
      if (data.floorPlans !== undefined) updates.floorPlans = data.floorPlans;
      if (data.brochureUrl !== undefined) updates.brochureUrl = data.brochureUrl;
      if (data.description !== undefined) updates.description = data.description;
      if (data.contactPhone !== undefined) updates.contactPhone = data.contactPhone;
      if (data.contactEmail !== undefined) updates.contactEmail = data.contactEmail;
      if (data.filterTags !== undefined) updates.filterTags = data.filterTags;
      if (data.featured !== undefined) updates.featured = data.featured;
      await db.update(properties).set(updates).where(eq(properties.id, id));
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
      await db.delete(properties).where(eq(properties.id, input.id));
      return { success: true };
      } catch (error) {
        handleDbError(error);
      }
    }),
});
