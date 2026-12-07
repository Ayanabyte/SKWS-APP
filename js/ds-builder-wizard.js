(function(){
"use strict";
const $=id=>document.getElementById(id);
const copy={
 es:{step:"Paso",back:"← Atrás",next:"Siguiente →",finish:"Revisar estrategia →",steps:[
  ["✦","Bienvenida al Strategy Wizard","Te acompañaré paso a paso. Solo tendrás que completar la zona iluminada y pulsar Siguiente.","Puedes cambiar al editor avanzado cuando quieras."],
  ["◷","Configura la batalla","Elige viernes, Team A o B, idioma, nombre de la operación, palabra clave y responsables.","Los nombres y la palabra clave también se pueden escribir manualmente."],
  ["＋","Pega los participantes","Pega la lista con un jugador por línea, indica Starter o Sub y pulsa “Comprobar texto”.","Revisa la vista previa antes de confirmar los participantes."],
  ["♟","Revisa Starter y Sub","Confirma quién ocupa una de las 20 plazas Starter y quién queda como Sub.","El contador debe mostrar como máximo 20 Starter."],
  ["Ⅰ","Construye la Fase 1","Distribuye los Starter entre hospitales y Science Hub. Puedes crear una propuesta automática.","Toca un edificio del mapa para modificar su equipo."],
  ["◆","Misiones y destinos Sub","Asigna Info Center y refinerías, y el destino de cada Sub para la Fase 1.","Las misiones especiales no consumen una plaza Starter adicional."],
  ["Ⅱ","Construye la Fase 2","Reparte el equipo desde el minuto 10. Puedes generar otra propuesta automática y editarla.","Comprueba especialmente Nuclear Silo, Arsenal e Info Center."],
  ["✓","Revisión inteligente","Los avisos te dirán exactamente qué falta. Toca o corrige cada error antes de publicar.","Guarda un borrador si quieres continuar más tarde."],
  ["🚀","Listo para publicar","Revisa el correo, el anuncio y los carteles. Cuando todo esté correcto, publica la estrategia.","La estrategia publicada aparecerá en la página DS de SKWS."]],auto1:"⚖ Crear propuesta para Fase 1",auto2:"⚖ Crear propuesta para Fase 2"},
 en:{step:"Step",back:"← Back",next:"Next →",finish:"Review strategy →",steps:[
  ["✦","Welcome to the Strategy Wizard","I will guide you one step at a time. Complete the highlighted area and press Next.","You can switch to the Advanced Editor at any time."],
  ["◷","Set up the battle","Choose the Friday, Team A or B, language, operation name, keyword and callers.","Operation names and keywords remain editable."],
  ["＋","Paste participants","Paste one player per line, mark each as Starter or Sub, then press “Check text”.","Review the preview before confirming the participants."],
  ["♟","Review Starter and Sub","Confirm who takes one of the 20 Starter places and who remains a Sub.","The counter should show no more than 20 Starter."],
  ["Ⅰ","Build Phase 1","Distribute Starter across hospitals and Science Hub, or create an automatic proposal.","Tap a map building to edit its team."],
  ["◆","Missions and Sub destinations","Assign Info Center, refineries and every Sub's Phase 1 destination.","Special missions do not consume an extra Starter place."],
  ["Ⅱ","Build Phase 2","Redistribute the team after minute 10, automatically or manually.","Pay special attention to Nuclear Silo, Arsenal and Info Center."],
  ["✓","Smart review","Warnings show exactly what is missing. Resolve each error before publishing.","Save a draft if you want to continue later."],
  ["🚀","Ready to publish","Review the mail, announcement and posters, then publish the strategy.","The published strategy will appear on the SKWS DS page."]],auto1:"⚖ Create Phase 1 proposal",auto2:"⚖ Create Phase 2 proposal"},
 de:{step:"Schritt",back:"← Zurück",next:"Weiter →",finish:"Strategie prüfen →",steps:[
  ["✦","Willkommen beim Strategy Wizard","Ich begleite dich Schritt für Schritt. Fülle den markierten Bereich aus und klicke Weiter.","Du kannst jederzeit zum erweiterten Editor wechseln."],
  ["◷","Kampf einrichten","Wähle Freitag, Team A oder B, Sprache, Operationsname, Codewort und Verantwortliche.","Operationsname und Codewort bleiben frei editierbar."],
  ["＋","Teilnehmer einfügen","Füge einen Spieler pro Zeile ein, markiere Starter oder Sub und prüfe den Text.","Prüfe die Vorschau, bevor du die Teilnehmer bestätigst."],
  ["♟","Starter und Sub prüfen","Bestätige die 20 Starter-Plätze und die Sub.","Der Zähler darf höchstens 20 Starter anzeigen."],
  ["Ⅰ","Phase 1 erstellen","Verteile Starter auf Hospitale und Wissenschaftszentrum oder erstelle einen Vorschlag.","Tippe auf ein Gebäude, um das Team zu bearbeiten."],
  ["◆","Missionen und Sub-Ziele","Weise Info Center, Raffinerien und Phase-1-Ziele der Sub zu.","Sondermissionen belegen keinen zusätzlichen Starter-Platz."],
  ["Ⅱ","Phase 2 erstellen","Verteile das Team ab Minute 10 neu, automatisch oder manuell.","Prüfe besonders Nuklearsilo, Arsenal und Info Center."],
  ["✓","Intelligente Prüfung","Die Hinweise zeigen genau, was fehlt. Behebe alle Fehler vor der Veröffentlichung.","Speichere einen Entwurf, um später fortzufahren."],
  ["🚀","Bereit zur Veröffentlichung","Prüfe Nachricht, Ankündigung und Karten und veröffentliche danach die Strategie.","Die veröffentlichte Strategie erscheint auf der SKWS-DS-Seite."]],auto1:"⚖ Vorschlag für Phase 1",auto2:"⚖ Vorschlag für Phase 2"}
};
const explanations={
es:[
"Prepara la convocatoria, el mapa y las instrucciones. Necesitarás la lista de jugadores y sus THP. Podrás guardar un borrador y volver al editor avanzado.",
"Fecha y Team identifican la jornada. El nombre identifica la operación. El responsable da la orden del último asalto; el alternativo lo sustituye. En el último minuto, la palabra clave ordena a todos acudir al Nuclear Silo. Podrás elegir los responsables después de importar jugadores.",
"Pega un jugador por línea: Nombre - 102,20 - Starter. Usa Sub para reservas. El THP almacenado solo aumenta si el nuevo valor es superior. Comprueba y confirma el texto.",
"Starter son los jugadores iniciales (máximo 20); Sub son reservas (máximo 10). Comprueba nombres, THP y plazas. Elige ahora los responsables entre los Starter.",
"Los hospitales y Science Hub son los objetivos iniciales. Reparte los Starter en el mapa y revisa la propuesta automática antes de aceptarla.",
"Info Center y refinerías son misiones adicionales. Asigna destinos a los Sub, que solo entran cuando hay plaza libre.",
"Desde el minuto 10, redistribuye los jugadores entre los objetivos abiertos. En el último minuto, todos acuden al Nuclear Silo al recibir la palabra clave.",
"Comprueba los avisos y corrige asignaciones o datos pendientes. Puedes guardar un borrador sin publicar.",
"Revisa el correo, anuncio y carteles antes de publicar. Publicar hace visible la estrategia en SKWS; los mensajes del juego se copian manualmente."
],
en:["Prepare the roster, map and instructions. Have player names and THP ready.","Date and Team identify the battle. The caller gives the final assault order; the alternate replaces them. In the last minute the keyword orders everyone to Nuclear Silo. Select callers after importing players.","Paste Name - 102.20 - Starter, or Sub. Higher THP updates stored data after confirmation.","Starter: up to 20; Sub: up to 10. Review the roster and choose callers.","Assign Starter to hospitals and Science Hub; review automatic suggestions.","Assign special missions and Sub destinations. Sub enter only when a slot is free.","Redistribute after minute 10. In the last minute everyone goes to Nuclear Silo on the keyword.","Resolve warnings and save a draft if needed.","Review mail, announcement and posters before publishing."],
de:["Bereite Teilnehmer, Karte und Anweisungen vor.","Datum und Team bestimmen den Kampf. Der Verantwortliche oder sein Vertreter gibt das Codewort. In der letzten Minute gehen alle zum Nuklearsilo. Wähle Verantwortliche nach dem Import.","Name - 102,20 - Starter oder Sub. Höhere THP werden nach Bestätigung gespeichert.","Maximal 20 Starter und 10 Sub. Prüfe die Liste und wähle Verantwortliche.","Verteile Starter auf Hospitale und Science Hub.","Weise Sondermissionen und Sub-Ziele zu. Sub treten nur bei freien Plätzen ein.","Verteile ab Minute 10 neu. Beim Codewort in der letzten Minute gehen alle zum Nuklearsilo.","Prüfe Warnungen und speichere bei Bedarf einen Entwurf.","Prüfe Nachricht, Ankündigung und Karten vor der Veröffentlichung."]};
for(const lang of ["es","en","de"]){
 const t=copy[lang],e=explanations[lang];
 const extra=lang==="es"?[["◆","Misiones especiales y Sub · Fase 2","Edita los destinos de Sub y revisa el apoyo entre edificios.","Cada fase tiene sus propias asignaciones."],["⚑","Último Asalto","Elige los dos responsables de la palabra clave.","En el último minuto todos van al Nuclear Silo."]]:lang==="en"?[["◆","Special missions and Sub · Phase 2","Edit Sub destinations and review mutual support.","Each phase has separate assignments."],["⚑","Final assault","Choose the caller and backup.","In the last minute everyone goes to Nuclear Silo."]]:[["◆","Sondermissionen und Sub · Phase 2","Bearbeite Sub-Ziele und prüfe gegenseitige Unterstützung.","Jede Phase hat eigene Zuweisungen."],["⚑","Letzter Angriff","Wähle Verantwortlichen und Vertreter.","In der letzten Minute gehen alle zum Nuklearsilo."]];
 t.steps.splice(7,0,...extra);e.splice(7,0,...extra.map(x=>x[2]+" "+x[3]));
 for(let i=0;i<t.steps.length;i++)t.steps[i]=t.steps[i].map(x=>x.replace(/Guarda un borrador[^.]*\.|Save a draft[^.]*\.|Speichere einen Entwurf[^.]*\./gi,""));
 e[0]=lang==="es"?"Prepara la convocatoria, el mapa y las instrucciones. Necesitarás los nombres y THP de los jugadores.":lang==="en"?"Prepare the roster, map and instructions. Have names and THP ready.":"Bereite Teilnehmer, Karte und Anweisungen vor.";
 e[1]=lang==="es"?"Elige fecha, equipo, operación, palabra clave e idioma. Los responsables se eligen al final.":lang==="en"?"Choose date, team, operation, keyword and language. Callers are chosen at the end.":"Wähle Datum, Team, Operation, Codewort und Sprache. Verantwortliche werden am Ende gewählt.";
 e[3]=lang==="es"?"Revisa los nombres, THP y plazas: máximo 20 Starter y 10 Sub.":lang==="en"?"Review names, THP and slots: up to 20 Starter and 10 Sub.":"Prüfe Namen, THP und Plätze: maximal 20 Starter und 10 Sub.";
 e[9]=lang==="es"?"Corrige los avisos antes de publicar.":lang==="en"?"Resolve warnings before publishing.":"Behebe Warnungen vor der Veröffentlichung.";
}
let index=0, intro=true, active=true;
const $lang=()=>window.SKWSBuilderI18n?.language()||"es";
function locale(){return copy[$lang()];}
function tab(name){document.querySelector('[data-tab="'+name+'"]')?.click();}
function phase(name){document.querySelector('[data-phase="'+name+'"]')?.click();}
function prepare(){if(index===1)tab("setup");if(index===2||index===3)tab("roster");if(index>=4&&index<=8){tab("plan");phase(index===8?"final":index>=6?"phase2":"phase1");}if(index>=9)tab("publish");}
function render(){if(!active)return;const t=locale(),s=t.steps[index],pct=Math.round((index+1)/11*100);$("guidedMode").textContent=({es:"✦ Asistente guiado",en:"✦ Guided Wizard",de:"✦ Geführter Assistent"})[$lang()];$("advancedMode").textContent=({es:"Editor avanzado",en:"Advanced Editor",de:"Erweiterter Editor"})[$lang()];document.body.dataset.wizardStep=String(index);document.body.classList.toggle("wizard-intro",intro);if(!intro)prepare();$("wizardIcon").textContent=s[0];$("wizardTitle").textContent=s[1];$("wizardText").textContent=intro?explanations[$lang()][index]:s[2];$("wizardTip").textContent=intro?"":s[3];$("wizardStepLabel").textContent=t.step+" "+(index+1)+" / 11";$("wizardPercent").textContent=pct+"%";$("wizardTrackFill").style.width=pct+"%";$("wizardBack").textContent=t.back;$("wizardBack").disabled=index===0;$("wizardNext").textContent=intro?($lang()==="es"?"Entendido, continuar →":$lang()==="de"?"Verstanden, weiter →":"Understood, continue →"):index===10?($lang()==="es"?"Finalizar →":$lang()==="de"?"Fertig →":"Finish →"):t.next;$("wizardAuto").hidden=intro||!(index===4||index===6);$("wizardAuto").textContent=index===4?t.auto1:t.auto2;window.scrollTo(0,0);}
function setMode(guided){active=guided;document.body.classList.toggle("wizard-active",guided);document.body.classList.toggle("wizard-intro",guided&&intro);$("strategyWizard").hidden=!guided;$("guidedMode").classList.toggle("active",guided);$("advancedMode").classList.toggle("active",!guided);localStorage.setItem("skws-builder-mode",guided?"guided":"advanced");if(guided)render();}
function init(){if(!$("strategyWizard"))return;const callers=document.createElement("div");callers.id="finalCallers";callers.className="form-grid";const destination=$("lastAssault")||$("tab-publish");if(destination){for(const id of ["leader","alternate"]){const field=$(id)?.closest(".field, label");if(field)callers.append(field);}destination.prepend(callers);}const actions=document.querySelector(".wizard-actions");$("app").append(actions);actions.id="wizardFooter";$("wizardBack").onclick=()=>{if(!intro){intro=true;}else if(index>0){index--;intro=index===0;}render();};$("wizardNext").onclick=()=>{if(index===0){index=1;intro=true;}else if(intro){intro=false;}else if(index<10){index++;intro=true;}else{setMode(false);return;}render();};$("wizardAuto").onclick=()=>{$("autoAssign")?.click();};$("guidedMode").onclick=()=>setMode(true);$("advancedMode").onclick=()=>setMode(false);$("language")?.addEventListener("change",()=>{if(active)render();});document.addEventListener("skws:languagechange",()=>{if(active)render();});setMode(localStorage.getItem("skws-builder-mode")!=="advanced");}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();