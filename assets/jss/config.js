/* Lord Real Estate — broker portal connection.
   Leave both values empty to run the portal in DEMO MODE: everything is kept in each
   visitor's own browser, so nothing is shared and nothing goes live for real.
   To go live, create a free Supabase project and paste its URL and "anon public" key here.
   Step-by-step instructions: BROKER-PORTAL-SETUP.md
   The anon key is meant to be public; your data is protected by the database rules in supabase/schema.sql. */
window.LORD_CONFIG = {
  supabaseUrl: "",       // for example: https://abcdefghijkl.supabase.co
  supabaseAnonKey: ""    // Project settings > API > Project API keys > anon public
};
