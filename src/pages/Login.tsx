import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Sparkles, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        toast.error(error.message);
        return;
      }

      window.location.href = "/admin";
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Ambient background glow effects */}
      <div
        aria-hidden
        className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(197,163,85,0.18) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 70%)" }}
      />

      <div className="w-full max-w-md relative z-10 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <Link to="/" className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/8 border border-white/12 shadow-luxury backdrop-blur-xl transition-transform hover:scale-105">
            <img
              src="/images/MCD_Logo.png"
              alt="MCD"
              className="h-8 w-auto brightness-0 invert opacity-95"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </Link>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase border border-gold/40 text-gold bg-gold/10 mb-2">
              <Sparkles className="w-3 h-3 text-gold" />
              Administrative Portal
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Sign In to MCD CMS
            </h1>
            <p className="text-xs text-white/50 mt-1 max-w-xs mx-auto">
              Secure control center for Mcdavidson Technologies portfolio & content.
            </p>
          </div>
        </div>

        {/* Login Card */}
        <div className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur-2xl p-6 sm:p-8 shadow-luxury space-y-5">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold text-white/80">
                Staff Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@mcdavidson.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/5 border-white/12 text-white placeholder:text-white/30 rounded-xl focus:border-gold focus:ring-gold/20"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-xs font-semibold text-white/80">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="bg-white/5 border-white/12 text-white placeholder:text-white/30 rounded-xl focus:border-gold focus:ring-gold/20"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="w-full rounded-xl font-bold text-xs uppercase tracking-wider text-obsidian transition-all duration-300 hover:scale-[1.02] shadow-gold-glow mt-2"
              style={{
                background: "linear-gradient(135deg, #C5A355 0%, #F0D080 50%, #C5A355 100%)",
              }}
            >
              {loading ? "Authenticating..." : "Access Dashboard"}
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </form>
        </div>

        {/* Return to website */}
        <div className="text-center">
          <Link
            to="/"
            className="text-xs text-white/40 hover:text-white/80 inline-flex items-center gap-1.5 transition-colors no-underline"
          >
            <ExternalLink className="w-3 h-3" />
            Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
