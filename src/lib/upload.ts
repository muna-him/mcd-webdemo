import { supabase } from "@/lib/supabase";

export async function uploadFile(file: File): Promise<{ url: string; filename: string; originalName: string; mimeType: string; size: number }> {
  const formData = new FormData();
  formData.append("file", file);

  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  const headers: HeadersInit = {
    "x-requested-with": "fetch",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch("/api/upload", {
    method: "POST",
    headers,
    credentials: "include",
    body: formData,
  });

  if (!res.ok) {
    let message = `Upload failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.error) message = data.error;
    } catch {
      // ignore JSON parse errors
    }
    if (res.status === 401) {
      message = "Your session has expired. Please sign in again.";
    }
    throw new Error(message);
  }

  return res.json();
}
