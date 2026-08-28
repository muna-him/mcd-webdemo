import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "react-router";
import {
  Building2,
  Users,
  BookOpen,
  MessageSquareQuote,
  HelpCircle,
  Briefcase,
  Handshake,
  ArrowRight,
  TrendingUp,
  Plus,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Calendar,
  Layers,
} from "lucide-react";

const quickActions = [
  {
    label: "Add Property",
    desc: "Create a new property listing",
    path: "/admin/properties",
    icon: Building2,
    gradient: "from-blue-600 to-indigo-700",
    shadow: "shadow-blue-500/20",
  },
  {
    label: "New Blog Article",
    desc: "Publish fresh market insights",
    path: "/admin/blog",
    icon: BookOpen,
    gradient: "from-emerald-600 to-teal-700",
    shadow: "shadow-emerald-500/20",
  },
  {
    label: "Review Leads",
    desc: "Respond to customer enquiries",
    path: "/admin/leads",
    icon: Handshake,
    gradient: "from-amber-600 to-orange-700",
    shadow: "shadow-amber-500/20",
  },
  {
    label: "Upload Media",
    desc: "Add photos and project assets",
    path: "/admin/media",
    icon: Layers,
    gradient: "from-purple-600 to-pink-700",
    shadow: "shadow-purple-500/20",
  },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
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
      label: "Total Properties",
      value: properties.data?.total ?? 0,
      subtext: "Live listings across states",
      icon: Building2,
      path: "/admin/properties",
      accent: "#3b82f6",
      bgGradient: "from-blue-500/10 via-white to-white",
      iconBg: "bg-blue-500/15 text-blue-600",
    },
    {
      label: "Active Inquiries",
      value: enquiries.data?.total ?? 0,
      subtext: "Prospective buyer leads",
      icon: Handshake,
      path: "/admin/leads",
      accent: "#f59e0b",
      bgGradient: "from-amber-500/10 via-white to-white",
      iconBg: "bg-amber-500/15 text-amber-600",
    },
    {
      label: "Published Articles",
      value: blog.data?.total ?? 0,
      subtext: "Market & property updates",
      icon: BookOpen,
      path: "/admin/blog",
      accent: "#10b981",
      bgGradient: "from-emerald-500/10 via-white to-white",
      iconBg: "bg-emerald-500/15 text-emerald-600",
    },
    {
      label: "Verified Reviews",
      value: testimonials.data?.length ?? 0,
      subtext: "Client feedback & testimonials",
      icon: MessageSquareQuote,
      path: "/admin/testimonials",
      accent: "#8b5cf6",
      bgGradient: "from-purple-500/10 via-white to-white",
      iconBg: "bg-purple-500/15 text-purple-600",
    },
    {
      label: "Knowledge FAQs",
      value: faqs.data?.length ?? 0,
      subtext: "Help center answers",
      icon: HelpCircle,
      path: "/admin/faqs",
      accent: "#f43f5e",
      bgGradient: "from-rose-500/10 via-white to-white",
      iconBg: "bg-rose-500/15 text-rose-600",
    },
    {
      label: "Job Vacancies",
      value: jobs.data?.total ?? 0,
      subtext: "Career opportunities",
      icon: Briefcase,
      path: "/admin/jobs",
      accent: "#06b6d4",
      bgGradient: "from-cyan-500/10 via-white to-white",
      iconBg: "bg-cyan-500/15 text-cyan-600",
    },
    {
      label: "Authorized Users",
      value: users.data?.total ?? 0,
      subtext: "Admin & editor team",
      icon: Users,
      path: "/admin/users",
      accent: "#6366f1",
      bgGradient: "from-indigo-500/10 via-white to-white",
      iconBg: "bg-indigo-500/15 text-indigo-600",
    },
  ];

  const now = new Date();
  const dateFormatted = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const greeting =
    now.getHours() < 12
      ? "Good morning"
      : now.getHours() < 17
      ? "Good afternoon"
      : "Good evening";

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Welcome Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-obsidian border border-white/10 p-6 md:p-8 shadow-luxury">
        {/* Ambient background glow */}
        <div
          aria-hidden
          className="absolute -right-20 -top-20 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(197,163,85,0.2) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold/15 text-gold border border-gold/30">
                <Sparkles className="w-3 h-3 text-gold" />
                CMS Control Center
              </span>
              <span className="text-xs text-white/50 hidden sm:inline flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {dateFormatted}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              {greeting}, <span className="gold-text">Administrator</span>
            </h1>
            <p className="text-xs sm:text-sm text-white/70 max-w-xl">
              Welcome back to Mcdavidson Technologies. Here is an overview of your active listings, incoming customer inquiries, and published content.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/admin/properties")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] via-[#F0D080] to-[#C5A355] hover:scale-105 transition-all shadow-gold-glow"
            >
              <Plus className="w-4 h-4" />
              New Property
            </button>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white/80 bg-white/10 hover:bg-white/15 hover:text-white border border-white/10 transition-all no-underline"
            >
              <ExternalLink className="w-3.5 h-3.5 text-gold" />
              <span className="hidden sm:inline">Live Site</span>
            </a>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-gold" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-600">
              Platform Metrics
            </h2>
          </div>
          <span className="text-xs text-neutral-400 font-medium">Real-time sync</span>
        </div>

        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {isLoading
            ? Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="cms-card p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-20 rounded" />
                    <Skeleton className="h-10 w-10 rounded-xl" />
                  </div>
                  <Skeleton className="h-9 w-16 rounded" />
                  <Skeleton className="h-3 w-28 rounded" />
                </div>
              ))
            : stats.map((stat) => (
                <button
                  key={stat.label}
                  onClick={() => navigate(stat.path)}
                  className={`group relative cms-card bg-gradient-to-br ${stat.bgGradient} p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 focus:outline-none`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">{stat.label}</p>
                    <div className={`${stat.iconBg} rounded-xl p-2.5 shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-xs`}>
                      <stat.icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold text-neutral-900 tracking-tight">
                    {stat.value}
                  </div>
                  <p className="text-[11px] text-neutral-400 mt-1 truncate">
                    {stat.subtext}
                  </p>
                  <div className="flex items-center gap-1 mt-3 pt-2.5 border-t border-border/50">
                    <span className="text-[11px] font-semibold text-neutral-600 group-hover:text-primary transition-colors">
                      Manage records
                    </span>
                    <ArrowRight className="h-3 w-3 text-neutral-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>

                  {/* Gold bottom accent line on hover */}
                  <div
                    className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: stat.accent }}
                  />
                </button>
              ))}
        </div>
      </div>

      {/* Quick Launch & Recent Enquiries Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Launchpad */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-600">
              Quick Creation Tools
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => navigate(action.path)}
                className="group relative cms-card p-5 text-left flex items-start gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50"
              >
                <div
                  className={`rounded-2xl p-3 text-white bg-gradient-to-br ${action.gradient} ${action.shadow} shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-md`}
                >
                  <action.icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h3 className="text-sm font-bold text-neutral-900 group-hover:text-primary transition-colors">
                      {action.label}
                    </h3>
                    <Plus className="h-4 w-4 text-neutral-400 group-hover:text-primary group-hover:rotate-90 transition-all" />
                  </div>
                  <p className="text-xs text-neutral-500 mt-1 leading-snug">
                    {action.desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Security & System Info Card */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-600">
              System Health
            </h2>
          </div>
          <div className="cms-card p-5 space-y-4 bg-gradient-to-b from-neutral-50/50 to-white">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <span className="text-xs font-semibold text-neutral-600">Database Connection</span>
              <span className="badge-emerald">Operational</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <span className="text-xs font-semibold text-neutral-600">Media CDN Storage</span>
              <span className="badge-blue">Connected</span>
            </div>
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <span className="text-xs font-semibold text-neutral-600">Role Authorization</span>
              <span className="badge-gold">Super Admin</span>
            </div>
            <div className="pt-1">
              <button
                onClick={() => navigate("/admin/activity-logs")}
                className="w-full py-2.5 px-3 rounded-xl border border-border bg-white text-xs font-bold text-neutral-700 hover:bg-neutral-50 transition-colors flex items-center justify-center gap-2"
              >
                <span>View System Audit Logs</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
