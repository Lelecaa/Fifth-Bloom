/*
  FIFTH BLOOM — CONFIGURAÇÃO DO SUPABASE
*/

const SUPABASE_URL = "https://weinhevekzgvjshuaews.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_u_fVxw6ybnlGlPQBnj6ikw_YcoM9M7I";

if (
    window.supabase &&
    SUPABASE_URL.startsWith("https://") &&
    SUPABASE_PUBLISHABLE_KEY.startsWith("sb_publishable_")
) {
    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );

    console.log("Supabase configurado com sucesso!");
} else {
    console.error("Erro ao carregar ou configurar o Supabase.");
}
