// ==============================================================================
// CROSS COUNTRY® - SUPABASE INTEGRATION SERVICE
// ==============================================================================

// Safe environment variable accessor
const getSupabaseConfig = () => {
  let url = "";
  let anonKey = "";

  if (typeof window !== "undefined") {
    // Check localStorage overrides or window config
    url = localStorage.getItem("VITE_SUPABASE_URL") || window.VITE_SUPABASE_URL || "";
    anonKey = localStorage.getItem("VITE_SUPABASE_ANON_KEY") || window.VITE_SUPABASE_ANON_KEY || "";
  }

  // Fallback to process or import.meta if bundled
  try {
    if (!url && typeof import.meta !== "undefined" && import.meta.env) {
      url = import.meta.env.VITE_SUPABASE_URL || "";
      anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";
    }
  } catch (e) {
    // ignore
  }

  return { url, anonKey };
};

export const { url: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY } = getSupabaseConfig();

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_URL.startsWith("https://"));

let client = null;

if (isSupabaseConfigured && typeof window !== "undefined" && window.supabase) {
  try {
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log("Supabase Client initialized successfully.");
  } catch (err) {
    console.warn("Failed to initialize Supabase client:", err);
  }
}

export const supabase = client;

/**
 * Configure Supabase credentials at runtime from Admin panel
 */
export const configureSupabase = (url, anonKey) => {
  if (!url || !anonKey) {
    localStorage.removeItem("VITE_SUPABASE_URL");
    localStorage.removeItem("VITE_SUPABASE_ANON_KEY");
    return false;
  }
  localStorage.setItem("VITE_SUPABASE_URL", url);
  localStorage.setItem("VITE_SUPABASE_ANON_KEY", anonKey);
  window.location.reload();
  return true;
};
