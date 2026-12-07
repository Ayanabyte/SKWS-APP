import {sb,requireConfigured,requireAdmin} from "./client.js";
const status=document.getElementById("status");
document.getElementById("login").onsubmit=async e=>{e.preventDefault();const button=document.getElementById("submit");button.disabled=true;try{requireConfigured();const {error}=await sb.auth.signInWithPassword({email:document.getElementById("email").value.trim(),password:document.getElementById("password").value});if(error)throw error;if(await requireAdmin())location.assign("ds-builder.html");}catch(e){status.textContent=e.message;}finally{button.disabled=false;}};
document.getElementById("logout").onclick=async()=>{try{requireConfigured();const {error}=await sb.auth.signOut();if(error)throw error;status.textContent="Sesión cerrada.";}catch(e){status.textContent=e.message;}};
