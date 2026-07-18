import {
  pgTable,
  pgEnum,
  serial,
  varchar,
  text,
  timestamp,
  bigint,
  integer,
  jsonb,
  decimal,
  index,
  foreignKey,
} from "drizzle-orm/pg-core";

// ─── Enums ───
export const userRoleEnum = pgEnum("role", ["user", "admin"]);
export const propertyTypeEnum = pgEnum("propertyType", [
  "apartment",
  "duplex",
  "villa",
  "land",
  "office_space",
  "warehouse",
  "commercial_property",
]);
export const listingStatusEnum = pgEnum("listingStatus", [
  "for_sale",
  "for_rent",
  "sold",
  "rented",
  "coming_soon",
]);
export const enquiryStatusEnum = pgEnum("status", ["new", "contacted", "qualified", "closed"]);
export const jobTypeEnum = pgEnum("type", ["full_time", "part_time", "contract", "internship"]);
export const pageStatusEnum = pgEnum("pageStatus", ["draft", "published", "archived"]);

// ─── Users (Supabase Auth) ───
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: userRoleEnum("role").default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

// ─── Properties ───
export const properties = pgTable("properties", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  propertyType: propertyTypeEnum("propertyType").notNull(),
  listingStatus: listingStatusEnum("listingStatus").notNull(),
  propertyId: varchar("propertyId", { length: 50 }).notNull().unique(),
  dateListed: timestamp("dateListed").defaultNow().notNull(),
  fullAddress: text("fullAddress").notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  state: varchar("state", { length: 100 }).notNull(),
  price: decimal("price", { precision: 15, scale: 2 }).notNull(),
  rentFrequency: varchar("rentFrequency", { length: 50 }),
  depositRequirements: text("depositRequirements"),
  bedrooms: integer("bedrooms"),
  bathrooms: integer("bathrooms"),
  toilets: integer("toilets"),
  propertySize: integer("propertySize"),
  landSize: integer("landSize"),
  features: jsonb("features").$type<string[]>(),
  mainImage: text("mainImage").notNull(),
  imageGallery: jsonb("imageGallery").$type<string[]>(),
  videoUrl: text("videoUrl"),
  floorPlans: jsonb("floorPlans").$type<string[]>(),
  brochureUrl: text("brochureUrl"),
  description: text("description").notNull(),
  contactPhone: varchar("contactPhone", { length: 20 }),
  contactEmail: varchar("contactEmail", { length: 320 }),
  filterTags: jsonb("filterTags").$type<string[]>(),
  featured: integer("featured").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
}, (t) => ({
  cityIdx: index("city_idx").on(t.city),
  listingStatusIdx: index("listing_status_idx").on(t.listingStatus),
  propertyTypeIdx: index("property_type_idx").on(t.propertyType),
  featuredIdx: index("featured_idx").on(t.featured),
}));

// ─── Enquiries / Leads ───
export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  whatsapp: varchar("whatsapp", { length: 20 }),
  interestedPropertyId: bigint("interestedPropertyId", { mode: "number" }),
  budgetRange: varchar("budgetRange", { length: 100 }),
  preferredLocation: varchar("preferredLocation", { length: 255 }),
  message: text("message"),
  status: enquiryStatusEnum("status").default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (t) => ({
  interestedPropertyFk: foreignKey({
    columns: [t.interestedPropertyId],
    foreignColumns: [properties.id],
  }).onDelete("set null"),
  statusIdx: index("status_idx").on(t.status),
  enquiryCreatedAtIdx: index("enquiry_created_idx").on(t.createdAt),
}));

// ─── Blog Posts ───
export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  excerpt: text("excerpt"),
  content: text("content").notNull(),
  coverImage: text("coverImage"),
  author: varchar("author", { length: 255 }),
  category: varchar("category", { length: 100 }),
  tags: jsonb("tags").$type<string[]>(),
  publishedAt: timestamp("publishedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
}, (t) => ({
  categoryIdx: index("category_idx").on(t.category),
}));

// ─── Testimonials ───
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  role: varchar("role", { length: 255 }),
  company: varchar("company", { length: 255 }),
  content: text("content").notNull(),
  rating: integer("rating").default(5),
  avatar: text("avatar"),
  propertyId: bigint("propertyId", { mode: "number" }),
  featured: integer("featured").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (t) => ({
  propertyFk: foreignKey({
    columns: [t.propertyId],
    foreignColumns: [properties.id],
  }).onDelete("set null"),
}));

// ─── FAQs ───
export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: varchar("category", { length: 100 }),
  order: integer("order").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Jobs / Careers ───
export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  department: varchar("department", { length: 100 }),
  location: varchar("location", { length: 255 }),
  type: jobTypeEnum("type").default("full_time").notNull(),
  description: text("description").notNull(),
  requirements: jsonb("requirements").$type<string[]>(),
  responsibilities: jsonb("responsibilities").$type<string[]>(),
  salaryRange: varchar("salaryRange", { length: 100 }),
  isActive: integer("isActive").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
}, (t) => ({
  isActiveIdx: index("is_active_idx").on(t.isActive),
}));

// ─── Pages (CMS) ───
export const pages = pgTable("pages", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  content: text("content"),
  excerpt: text("excerpt"),
  coverImage: text("coverImage"),
  status: pageStatusEnum("pageStatus").default("draft").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

// ─── Media Library ───
export const media = pgTable("media", {
  id: serial("id").primaryKey(),
  filename: varchar("filename", { length: 255 }).notNull(),
  originalName: varchar("originalName", { length: 255 }).notNull(),
  mimeType: varchar("mimeType", { length: 100 }).notNull(),
  size: integer("size").notNull(),
  url: text("url").notNull(),
  alt: varchar("alt", { length: 255 }),
  folder: varchar("folder", { length: 100 }).default("uploads"),
  uploadedBy: integer("uploadedBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (t) => ({
  folderIdx: index("folder_idx").on(t.folder),
}));

// ─── Gallery ───
export const galleryAlbums = pgTable("gallery_albums", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  coverImage: text("coverImage"),
  category: varchar("category", { length: 100 }),
  images: jsonb("images").$type<string[]>().default([]),
  sortOrder: integer("sortOrder").default(0),
  status: pageStatusEnum("pageStatus").default("draft").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
}, (t) => ({
  galleryCategoryIdx: index("gallery_category_idx").on(t.category),
  galleryStatusIdx: index("gallery_status_idx").on(t.status),
}));

// ─── Activity Logs ───
export const activityLogs = pgTable("activity_logs", {
  id: serial("id").primaryKey(),
  userId: integer("userId"),
  action: varchar("action", { length: 100 }).notNull(),
  entityType: varchar("entityType", { length: 50 }).notNull(),
  entityId: integer("entityId"),
  details: jsonb("details"),
  ipAddress: varchar("ipAddress", { length: 45 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (t) => ({
  entityTypeIdx: index("entity_type_idx").on(t.entityType),
  activityUserIdx: index("activity_user_idx").on(t.userId),
}));

// ─── Newsletter Subscribers ───
export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// ─── Types ───
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export type Property = typeof properties.$inferSelect;
export type InsertProperty = typeof properties.$inferInsert;

export type Enquiry = typeof enquiries.$inferSelect;
export type InsertEnquiry = typeof enquiries.$inferInsert;

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = typeof blogPosts.$inferInsert;

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = typeof testimonials.$inferInsert;

export type FAQ = typeof faqs.$inferSelect;
export type InsertFAQ = typeof faqs.$inferInsert;

export type Job = typeof jobs.$inferSelect;
export type InsertJob = typeof jobs.$inferInsert;

export type Subscriber = typeof subscribers.$inferSelect;
export type InsertSubscriber = typeof subscribers.$inferInsert;

export type Page = typeof pages.$inferSelect;
export type InsertPage = typeof pages.$inferInsert;

export type Media = typeof media.$inferSelect;
export type InsertMedia = typeof media.$inferInsert;

export type ActivityLog = typeof activityLogs.$inferSelect;
export type InsertActivityLog = typeof activityLogs.$inferInsert;

export type GalleryAlbum = typeof galleryAlbums.$inferSelect;
export type InsertGalleryAlbum = typeof galleryAlbums.$inferInsert;
