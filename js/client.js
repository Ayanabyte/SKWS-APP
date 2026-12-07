import {createClient} from "https://esm.sh/@supabase/supabase-js@2.120.0";
import {config} from "./config.js";
export const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(config.url) && config.publishableKey.startsWith("sb_publishable_");
export const sb = configured ? createClient(config.url,config.publishableKey,{auth:{storageKey:"skws-auth",persistSession:true,autoRefreshToken:true}}) : null;
export function requireConfigured(){if(!sb)throw new Error("Falta conectar el nuevo proyecto de Supabase. Consulta la página de inicio.");}
export async function requireAdmin(){requireConfigured();const {data:{user},error}=await sb.auth.getUser();if(error||!user){location.replace("admin-login.html");return false;}const {data,error:err}=await sb.from("skws_admins").select("user_id").eq("user_id",user.id).maybeSingle();if(err)throw err;if(!data)throw new Error("Esta cuenta no tiene acceso de administrador SKWS.");return true;}
