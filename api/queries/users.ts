import { supabaseAdmin } from "../lib/supabase";
import { env } from "../lib/env";

interface DbUser {
  id: number;
  unionId: string;
  name: string | null;
  email: string | null;
  avatar: string | null;
  role: "user" | "admin";
  createdAt: Date;
  updatedAt: Date;
  lastSignInAt: Date;
}

export async function findUserByUnionId(unionId: string): Promise<DbUser | undefined> {
  const { data, error } = await supabaseAdmin
    .from("users")
    .select("*")
    .eq("unionId", unionId)
    .limit(1)
    .single();

  if (error || !data) return undefined;
  const user = data as Omit<DbUser, "createdAt" | "updatedAt" | "lastSignInAt"> & {
    createdAt: string;
    updatedAt: string;
    lastSignInAt: string;
  };
  return {
    ...user,
    createdAt: new Date(user.createdAt),
    updatedAt: new Date(user.updatedAt),
    lastSignInAt: new Date(user.lastSignInAt),
  };
}

export async function upsertUser(data: {
  unionId: string;
  email?: string | null;
  name?: string | null;
  avatar?: string | null;
  lastSignInAt?: Date | null;
}) {
  let role: "user" | "admin" = "user";
  if (data.unionId === env.ownerUnionId) {
    role = "admin";
  }

  const now = new Date().toISOString();
  const upsertData = {
    unionId: data.unionId,
    email: data.email ?? null,
    name: data.name ?? null,
    avatar: data.avatar ?? null,
    role,
    lastSignInAt: data.lastSignInAt?.toISOString() ?? now,
    updatedAt: now,
  };

  const { error } = await supabaseAdmin
    .from("users")
    .upsert(upsertData, { onConflict: "unionId" });

  if (error) {
    throw error;
  }
}
