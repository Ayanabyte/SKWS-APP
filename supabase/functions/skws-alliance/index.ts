import {createClient} from "npm:@supabase/supabase-js@2.120.0";
const headers={"Access-Control-Allow-Origin":"https://ayanabyte.github.io","Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Content-Type":"application/json","Cache-Control":"no-store"};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers});
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{headers});
 if(!["GET","POST"].includes(req.method))return reply({error:"Method not allowed"},405);
 try{
 const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,{auth:{persistSession:false,autoRefreshToken:false}});
 if(req.method==="POST"){
 const token=req.headers.get("Authorization")?.match(/^Bearer (.+)$/i)?.[1];
 if(!token)return reply({error:"Unauthorized"},401);
 const {data:{user},error:authError}=await db.auth.getUser(token);
 if(authError||!user)return reply({error:"Unauthorized"},401);
 const {data:actor,error:ae}=await db.from("skws_admins").select("access_role").eq("user_id",user.id).maybeSingle();
 if(ae||!actor||!["R4","R5","superadmin"].includes(actor.access_role))return reply({error:"Forbidden"},403);
 const response=await fetch("https://mcp.lastintel.io",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json, text/event-stream","MCP-Protocol-Version":"2025-06-18"},body:JSON.stringify({jsonrpc:"2.0",id:3,method:"tools/call",params:{name:"get_alliance",arguments:{allianceId:"uvV95d46d7j6G1eCBsTbPw"}}}),signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error("LastIntel unavailable");
 const raw=await response.text();const result=raw.trimStart().startsWith("{")?JSON.parse(raw):JSON.parse(raw.split("\n").find(l=>l.startsWith("data:")&&l.includes('"result"'))!.slice(5));
 const alliance=result.result.content.filter(c=>c.type==="text"&&c.text.startsWith("{")).map(c=>JSON.parse(c.text)).find(d=>Array.isArray(d.roster));
 if(!alliance||alliance.id!=="uvV95d46d7j6G1eCBsTbPw"||!alliance.roster.length||alliance.roster.length>100)throw Error("Invalid roster");
 const payload={name:alliance.name,tag:alliance.tag,serverId:1858,leaderName:alliance.leaderName,curMember:alliance.curMember,maxMember:alliance.maxMember,power:alliance.power,armyKill:alliance.armyKill,updatedAt:new Date().toISOString(),roster:alliance.roster.map(p=>({uid:p.uid,name:p.name,rank:p.rank,power:p.power,kills:p.kills,hqLevel:p.hqLevel,avatarUrl:typeof p.avatarUrl==="string"&&/^\/api\/v1\/avatar\/[A-Za-z0-9_-]+(?:\?v=\d+)?$/.test(p.avatarUrl)?"https://mcp.lastintel.io"+p.avatarUrl:null}))};
 const {error}=await db.from("skws_alliance_snapshot").upsert({id:1,payload,updated_at:payload.updatedAt});if(error)throw error;
 return reply({ok:true,count:payload.roster.length,updatedAt:payload.updatedAt});
 }
 const [a,b]=await Promise.all([db.from("skws_alliance_snapshot").select("payload").eq("id",1).single(),db.from("skws_players").select("name,thp")]);if(a.error||b.error)throw Error("Data unavailable");
 const thp=new Map(b.data.map(p=>[p.name,p.thp==null?null:Number(p.thp)*1e6]));
 const payload=a.data.payload;
 return reply({...payload,roster:payload.roster.map(p=>({...p,metrics:{heroPower:thp.get(p.name)??null}}))});
 }catch(e){console.error(String(e));return reply({error:"Synchronization or data access failed"},502);}
});