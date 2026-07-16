CREATE TYPE "public"."status" AS ENUM('new', 'contacted', 'qualified', 'closed');--> statement-breakpoint
CREATE TYPE "public"."type" AS ENUM('full_time', 'part_time', 'contract', 'internship');--> statement-breakpoint
CREATE TYPE "public"."listingStatus" AS ENUM('for_sale', 'for_rent', 'sold', 'rented', 'coming_soon');--> statement-breakpoint
CREATE TYPE "public"."pageStatus" AS ENUM('draft', 'published', 'archived');--> statement-breakpoint
CREATE TYPE "public"."propertyType" AS ENUM('apartment', 'duplex', 'villa', 'land', 'office_space', 'warehouse', 'commercial_property');--> statement-breakpoint
CREATE TYPE "public"."role" AS ENUM('user', 'admin');--> statement-breakpoint
CREATE TABLE "activity_logs" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" integer,
	"action" varchar(100) NOT NULL,
	"entityType" varchar(50) NOT NULL,
	"entityId" integer,
	"details" jsonb,
	"ipAddress" varchar(45),
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "blog_posts" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"excerpt" text,
	"content" text NOT NULL,
	"coverImage" text,
	"author" varchar(255),
	"category" varchar(100),
	"tags" jsonb,
	"publishedAt" timestamp DEFAULT now() NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "blog_posts_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "enquiries" (
	"id" serial PRIMARY KEY NOT NULL,
	"fullName" varchar(255) NOT NULL,
	"email" varchar(320) NOT NULL,
	"phone" varchar(20) NOT NULL,
	"whatsapp" varchar(20),
	"interestedPropertyId" bigint,
	"budgetRange" varchar(100),
	"preferredLocation" varchar(255),
	"message" text,
	"status" "status" DEFAULT 'new' NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "faqs" (
	"id" serial PRIMARY KEY NOT NULL,
	"question" text NOT NULL,
	"answer" text NOT NULL,
	"category" varchar(100),
	"order" integer DEFAULT 0,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "jobs" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"department" varchar(100),
	"location" varchar(255),
	"type" "type" DEFAULT 'full_time' NOT NULL,
	"description" text NOT NULL,
	"requirements" jsonb,
	"responsibilities" jsonb,
	"salaryRange" varchar(100),
	"isActive" integer DEFAULT 1,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "jobs_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "media" (
	"id" serial PRIMARY KEY NOT NULL,
	"filename" varchar(255) NOT NULL,
	"originalName" varchar(255) NOT NULL,
	"mimeType" varchar(100) NOT NULL,
	"size" integer NOT NULL,
	"url" text NOT NULL,
	"alt" varchar(255),
	"folder" varchar(100) DEFAULT 'uploads',
	"uploadedBy" integer,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pages" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"content" text,
	"excerpt" text,
	"coverImage" text,
	"pageStatus" "pageStatus" DEFAULT 'draft' NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "pages_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "properties" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"propertyType" "propertyType" NOT NULL,
	"listingStatus" "listingStatus" NOT NULL,
	"propertyId" varchar(50) NOT NULL,
	"dateListed" timestamp DEFAULT now() NOT NULL,
	"fullAddress" text NOT NULL,
	"city" varchar(100) NOT NULL,
	"state" varchar(100) NOT NULL,
	"price" numeric(15, 2) NOT NULL,
	"rentFrequency" varchar(50),
	"depositRequirements" text,
	"bedrooms" integer,
	"bathrooms" integer,
	"toilets" integer,
	"propertySize" integer,
	"landSize" integer,
	"features" jsonb,
	"mainImage" text NOT NULL,
	"imageGallery" jsonb,
	"videoUrl" text,
	"floorPlans" jsonb,
	"brochureUrl" text,
	"description" text NOT NULL,
	"contactPhone" varchar(20),
	"contactEmail" varchar(320),
	"filterTags" jsonb,
	"featured" integer DEFAULT 0,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "properties_slug_unique" UNIQUE("slug"),
	CONSTRAINT "properties_propertyId_unique" UNIQUE("propertyId")
);
--> statement-breakpoint
CREATE TABLE "subscribers" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" varchar(320) NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "subscribers_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "testimonials" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(255) NOT NULL,
	"role" varchar(255),
	"company" varchar(255),
	"content" text NOT NULL,
	"rating" integer DEFAULT 5,
	"avatar" text,
	"propertyId" bigint,
	"featured" integer DEFAULT 0,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"unionId" varchar(255) NOT NULL,
	"name" varchar(255),
	"email" varchar(320),
	"avatar" text,
	"role" "role" DEFAULT 'user' NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	"lastSignInAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_unionId_unique" UNIQUE("unionId")
);
--> statement-breakpoint
ALTER TABLE "enquiries" ADD CONSTRAINT "enquiries_interestedPropertyId_properties_id_fk" FOREIGN KEY ("interestedPropertyId") REFERENCES "public"."properties"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_propertyId_properties_id_fk" FOREIGN KEY ("propertyId") REFERENCES "public"."properties"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "entity_type_idx" ON "activity_logs" USING btree ("entityType");--> statement-breakpoint
CREATE INDEX "activity_user_idx" ON "activity_logs" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "category_idx" ON "blog_posts" USING btree ("category");--> statement-breakpoint
CREATE INDEX "status_idx" ON "enquiries" USING btree ("status");--> statement-breakpoint
CREATE INDEX "enquiry_created_idx" ON "enquiries" USING btree ("createdAt");--> statement-breakpoint
CREATE INDEX "is_active_idx" ON "jobs" USING btree ("isActive");--> statement-breakpoint
CREATE INDEX "folder_idx" ON "media" USING btree ("folder");--> statement-breakpoint
CREATE INDEX "city_idx" ON "properties" USING btree ("city");--> statement-breakpoint
CREATE INDEX "listing_status_idx" ON "properties" USING btree ("listingStatus");--> statement-breakpoint
CREATE INDEX "property_type_idx" ON "properties" USING btree ("propertyType");--> statement-breakpoint
CREATE INDEX "featured_idx" ON "properties" USING btree ("featured");