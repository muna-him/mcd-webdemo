CREATE TABLE "gallery_albums" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"slug" varchar(255) NOT NULL,
	"description" text,
	"coverImage" text,
	"category" varchar(100),
	"images" jsonb DEFAULT '[]'::jsonb,
	"sortOrder" integer DEFAULT 0,
	"pageStatus" "pageStatus" DEFAULT 'draft' NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "gallery_albums_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE INDEX "gallery_category_idx" ON "gallery_albums" USING btree ("category");--> statement-breakpoint
CREATE INDEX "gallery_status_idx" ON "gallery_albums" USING btree ("pageStatus");