import { createClient } from "@supabase/supabase-js";
import { VEHICLES, type Vehicle } from "@/data/vehicles";

/**
 * Optional Supabase integration.
 * When NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are configured,
 * fetchInventory() and submitEnquiry() talk to Supabase directly.
 * Otherwise the app gracefully serves curated demo data with local persistence.
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;

export async function fetchInventory(): Promise<{
  vehicles: Vehicle[];
  source: "supabase" | "demo";
}> {
  if (!supabase) {
    return { vehicles: VEHICLES, source: "demo" };
  }
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .order("price_inr", { ascending: false });

  if (error || !data || data.length === 0) {
    return { vehicles: VEHICLES, source: "demo" };
  }

  return { vehicles: data as Vehicle[], source: "supabase" };
}

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
  vehicleName?: string;
  preferredDate?: string;
  preferredTime?: string;
  enquiryType: "viewing" | "test_drive" | "configurator" | "contact";
  notes?: string;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<{
  ok: boolean;
  storedIn: "supabase" | "local";
}> {
  if (supabase) {
    const { error } = await supabase.from("enquiries").insert([
      {
        ...payload,
        created_at: new Date().toISOString(),
      },
    ]);
    if (!error) {
      return { ok: true, storedIn: "supabase" };
    }
  }

  if (typeof window !== "undefined") {
    try {
      const existing = JSON.parse(
        window.localStorage.getItem("gw_enquiries") || "[]"
      );
      existing.unshift({ ...payload, createdAt: new Date().toISOString() });
      window.localStorage.setItem("gw_enquiries", JSON.stringify(existing.slice(0, 25)));
    } catch {
      // Ignore storage quota errors
    }
  }
  return { ok: true, storedIn: "local" };
}
