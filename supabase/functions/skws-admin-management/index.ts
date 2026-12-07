import {createClient} from "npm:@supabase/supabase-js@2.120.0";
const cors={"Access-Control-Allow-Origin":"https://ayanabyte.github.io","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, OPTIONS","Content-Type":"application/json"};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:cors});
Deno.serve(async req=>{
if(req.method==="OPTIONS")return new Response(null,{headers:cors});
if(req.method!=="POST")return reply({error:"Método no permitido"},405);
try{
const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,{auth:{persistSession:false,autoRefreshToken:false}});
const token=req.headers.get("Authorization")?.match(/^Bearer (.+)$/i)?.[1];if(!token)return reply({error:"Sin sesión"},401);
const {data:{user},error:authError}=await db.auth.getUser(token);if(authError||!user)return reply({error:"Sesión inválida"},401);
const {data:actor,error:ae}=await db.from("skws_admins").select("access_role").eq("user_id",user.id).maybeSingle();if(ae||!actor||!["R5","superadmin"].includes(actor.access_role))return reply({error:"Sin permisos"},403);
const superadmin=actor.access_role==="superadmin";const allowed=(r:string)=>r==="R4"||superadmin&&["R5","superadmin"].includes(r);
const b=await req.json();
if(b.action==="list"){const {data,error}=await db.from("skws_admins").select("user_id,username,display_name,access_role,player_name");if(error)throw error;return reply({admins:data.filter(x=>allowed(x.access_role)||x.user_id===user.id)});}
if(b.action==="create"){const role=b.role,username=String(b.username||"").trim().toLowerCase(),password=String(b.password||"");if(!allowed(role)||!/^[a-z0-9._-]{1,40}$/.test(username)||password.length<10||password.length>72)return reply({error:"Datos o permisos inválidos"},400);
let player=null;if(role!=="superadmin"){const {data,error}=await db.from("skws_players").select("name,rank").eq("name",b.player).maybeSingle();if(error||!data||data.rank!==role)return reply({error:"Selecciona un jugador del rango correspondiente"},400);player=data.name;}
const {data,error}=await db.auth.admin.createUser({email:username+"@skws.invalid",password,email_confirm:true});if(error)throw error;
const {error:insertError}=await db.from("skws_admins").insert({user_id:data.user.id,username,display_name:player||username,player_name:player,access_role:role});if(insertError){await db.auth.admin.deleteUser(data.user.id);throw insertError;}return reply({ok:true});}
if(!["revoke","reset"].includes(b.action))return reply({error:"Acción inválida"},400);
const {data:target,error:te}=await db.from("skws_admins").select("access_role,user_id").eq("user_id",b.id).maybeSingle();if(te||!target||!allowed(target.access_role)||target.user_id===user.id)return reply({error:"Sin permisos"},403);
if(b.action==="reset"){const password=String(b.password||"");if(password.length<10||password.length>72)return reply({error:"Contraseña de 10 a 72 caracteres"},400);const {error}=await db.auth.admin.updateUserById(target.user_id,{password});if(error)throw error;}
else{const {error}=await db.from("skws_admins").delete().eq("user_id",target.user_id);if(error)throw error;const {error:ban}=await db.auth.admin.updateUserById(target.user_id,{ban_duration:"876000h"});if(ban)return reply({error:"Permisos revocados; no se pudo bloquear la cuenta de acceso"},500);}
return reply({ok:true});
}catch(e){return reply({error:"No se pudo completar la operación. Comprueba los datos y que la cuenta no exista."},400);}
});