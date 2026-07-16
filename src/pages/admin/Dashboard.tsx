import { trpc } from "@/providers/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Building2,
  Users,
  BookOpen,
  MessageSquareQuote,
  HelpCircle,
  Briefcase,
  Handshake,
} from "lucide-react";

export default function AdminDashboard() {
  const properties = trpc.property.list.useQuery({});
  const enquiries = trpc.enquiry.list.useQuery({});
  const blog = trpc.blog.list.useQuery({});
  const testimonials = trpc.testimonial.list.useQuery({});
  const faqs = trpc.faq.list.useQuery({});
  const jobs = trpc.job.list.useQuery({});
  const users = trpc.user.list.useQuery({});

  const isLoading =
    properties.isLoading ||
    enquiries.isLoading ||
    blog.isLoading ||
    testimonials.isLoading ||
    faqs.isLoading ||
    jobs.isLoading ||
    users.isLoading;

  const stats = [
    {
      label: "Properties",
      value: properties.data?.total ?? 0,
      icon: Building2,
      gradient: "stat-card-gradient-1",
      iconColor: "text-[hsl(16,50%,40%)]",
    },
    {
      label: "Leads",
      value: enquiries.data?.total ?? 0,
      icon: Handshake,
      gradient: "stat-card-gradient-3",
      iconColor: "text-[hsl(30,50%,38%)]",
    },
    {
      label: "Blog Posts",
      value: blog.data?.total ?? 0,
      icon: BookOpen,
      gradient: "stat-card-gradient-2",
      iconColor: "text-[hsl(150,35%,35%)]",
    },
    {
      label: "Testimonials",
      value: testimonials.data?.total ?? 0,
      icon: MessageSquareQuote,
      gradient: "stat-card-gradient-4",
      iconColor: "text-[hsl(260,30%,42%)]",
    },
    {
      label: "FAQs",
      value: faqs.data?.total ?? 0,
      icon: HelpCircle,
      gradient: "stat-card-gradient-5",
      iconColor: "text-[hsl(340,35%,42%)]",
    },
    {
      label: "Job Listings",
      value: jobs.data?.total ?? 0,
      icon: Briefcase,
      gradient: "stat-card-gradient-6",
      iconColor: "text-[hsl(180,30%,38%)]",
    },
    {
      label: "Users",
      value: users.data?.total ?? 0,
      icon: Users,
      gradient: "stat-card-gradient-7",
      iconColor: "text-[hsl(20,50%,40%)]",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Overview of your platform metrics.
        </p>
      </div>

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 7 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-9 w-9 rounded-lg" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16" />
                </CardContent>
              </Card>
            ))
          : stats.map((stat) => (
              <Card
                key={stat.label}
                className={`overflow-hidden admin-card-hover ${stat.gradient}`}
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </CardTitle>
                  <div className="rounded-lg bg-white/60 p-2 shadow-sm">
                    <stat.icon className={`h-4 w-4 ${stat.iconColor}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </div>
                </CardContent>
              </Card>
            ))}
      </div>
    </div>
  );
}
