import { authRouter } from "./auth-router";
import { propertyRouter } from "./property-router";
import { enquiryRouter } from "./enquiry-router";
import { blogRouter } from "./blog-router";
import { testimonialRouter } from "./testimonial-router";
import { faqRouter } from "./faq-router";
import { jobRouter } from "./job-router";
import { userRouter } from "./user-router";
import { activityLogRouter } from "./activity-log-router";
import { pageRouter } from "./page-router";
import { mediaRouter } from "./media-router";
import { galleryRouter } from "./gallery-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  property: propertyRouter,
  enquiry: enquiryRouter,
  blog: blogRouter,
  testimonial: testimonialRouter,
  faq: faqRouter,
  job: jobRouter,
  user: userRouter,
  activityLog: activityLogRouter,
  page: pageRouter,
  media: mediaRouter,
  gallery: galleryRouter,
});

export type AppRouter = typeof appRouter;
