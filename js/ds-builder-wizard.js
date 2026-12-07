(function(){
"use strict";
const $=id=>document.getElementById(id);
const copy={
 es:{step:"Paso",back:"← Atrás",next:"Siguiente →",finish:"Revisar estrategia →",steps:[
  ["✦","Bienvenida al Strategy Wizard","Te acompañaré paso a paso. Solo tendrás que completar la zona iluminada y pulsar Siguiente.","Puedes cambiar al editor avanzado cuando quieras."],
  ["◷","Configura la batalla","Elige viernes, Team A o B, idioma, nombre de la operación, palabra clave y responsables.","Los nombres y la palabra clave también se pueden escribir manualmente."],
  ["＋","Pega los participantes","Pega la lista con un jugador por línea, indica titular o suplente y pulsa “Comprobar texto”.","Revisa la vista previa antes de confirmar los participantes."],
  ["♟","Revisa titulares y suplentes","Confirma quién ocupa una de las 20 plazas y quién queda como suplente.","El contador debe mostrar como máximo 20 titulares."],
  ["Ⅰ","Construye la Fase 1","Distribuye los titulares entre hospitales y Science Hub. Puedes crear una propuesta automática.","Toca un edificio del mapa para modificar su equipo."],
  ["◆","Misiones y suplentes","Asigna Info Center y refinerías, y el destino de cada suplente para la Fase 1.","Las misiones especiales no consumen una plaza adicional."],
  ["Ⅱ","Construye la Fase 2","Reparte el equipo desde el minuto 10. Puedes generar otra propuesta automática y editarla.","Comprueba especialmente Nuclear Silo, Arsenal e Info Center."],
  ["✓","Revisión inteligente","Los avisos te dirán exactamente qué falta. Toca o corrige cada error antes de publicar.","Guarda un borrador si quieres continuar más tarde."],
  ["🚀","Listo para publicar","Revisa el correo, el anuncio y los carteles. Cuando todo esté correcto, publica la estrategia.","La estrategia publicada aparecerá en la página DS de SKWS."]],auto1:"⚖ Crear propuesta para Fase 1",auto2:"⚖ Crear propuesta para Fase 2"},
 en:{step:"Step",back:"← Back",next:"Next →",finish:"Review strategy →",steps:[
  ["✦","Welcome to the Strategy Wizard","I will guide you one step at a time. Complete the highlighted area and press Next.","You can switch to the Advanced Editor at any time."],
  ["◷","Set up the battle","Choose the Friday, Team A or B, language, operation name, keyword and callers.","Operation names and keywords remain editable."],
  ["＋","Paste participants","Paste one player per line, mark each as starter or substitute, then press “Check text”.","Review the preview before confirming the participants."],
  ["♟","Review starters and substitutes","Confirm who takes one of the 20 places and who remains a substitute.","The counter should show no more than 20 starters."],
  ["Ⅰ","Build Phase 1","Distribute starters across hospitals and Science Hub, or create an automatic proposal.","Tap a map building to edit its team."],
  ["◆","Missions and substitutes","Assign Info Center, refineries and every substitute's Phase 1 destination.","Special missions do not consume an extra place."],
  ["Ⅱ","Build Phase 2","Redistribute the team after minute 10, automatically or manually.","Pay special attention to Nuclear Silo, Arsenal and Info Center."],
  ["✓","Smart review","Warnings show exactly what is missing. Resolve each error before publishing.","Save a draft if you want to continue later."],
  ["🚀","Ready to publish","Review the mail, announcement and posters, then publish the strategy.","The published strategy will appear on the SKWS DS page."]],auto1:"⚖ Create Phase 1 proposal",auto2:"⚖ Create Phase 2 proposal"},
 de:{step:"Schritt",back:"← Zurück",next:"Weiter →",finish:"Strategie prüfen →",steps:[
  ["✦","Willkommen beim Strategy Wizard","Ich begleite dich Schritt für Schritt. Fülle den markierten Bereich aus und klicke Weiter.","Du kannst jederzeit zum erweiterten Editor wechseln."],
  ["◷","Kampf einrichten","Wähle Freitag, Team A oder B, Sprache, Operationsname, Codewort und Verantwortliche.","Operationsname und Codewort bleiben frei editierbar."],
  ["＋","Teilnehmer einfügen","Füge einen Spieler pro Zeile ein, markiere Stamm- oder Ersatzspieler und prüfe den Text.","Prüfe die Vorschau, bevor du die Teilnehmer bestätigst."],
  ["♟","Stamm- und Ersatzspieler prüfen","Bestätige die 20 Plätze und die Ersatzspieler.","Der Zähler darf höchstens 20 Stammspieler anzeigen."],
  ["Ⅰ","Phase 1 erstellen","Verteile Spieler auf Hospitale und Wissenschaftszentrum oder erstelle einen Vorschlag.","Tippe auf ein Gebäude, um das Team zu bearbeiten."],
  ["◆","Missionen und Ersatzspieler","Weise Info Center, Raffinerien und Phase-1-Ziele der Ersatzspieler zu.","Sondermissionen belegen keinen zusätzlichen Platz."],
  ["Ⅱ","Phase 2 erstellen","Verteile das Team ab Minute 10 neu, automatisch oder manuell.","Prüfe besonders Nuklearsilo, Arsenal und Info Center."],
  ["✓","Intelligente Prüfung","Die Hinweise zeigen genau, was fehlt. Behebe alle Fehler vor der Veröffentlichung.","Speichere einen Entwurf, um später fortzufahren."],
  ["🚀","Bereit zur Veröffentlichung","Prüfe Nachricht, Ankündigung und Karten und veröffentliche danach die Strategie.","Die veröffentlichte Strategie erscheint auf der SKWS-DS-Seite."]],auto1:"⚖ Vorschlag für Phase 1",auto2:"⚖ Vorschlag für Phase 2"}
};
const targets=[null,"tab-setup","tab-roster","rosterList","tab-plan","specialSection","tab-plan","validation","tab-publish"];
let index=Math.max(0,Math.min(8,Number(localStorage.getItem("skws-wizard-step")||0))),active=true;
function locale(){return copy[$("language")?.value]||copy.es;}
function clearFocus(){document.querySelectorAll(".wizard-focus").forEach(e=>e.classList.remove("wizard-focus"));}
function tab(name){document.querySelector('[data-tab="'+name+'"]')?.click();}
function phase(name){document.querySelector('[data-phase="'+name+'"]')?.click();}
function prepare(){if(index===1)tab("setup");if(index===2||index===3)tab("roster");if(index>=4&&index<=6){tab("plan");phase(index===6?"phase2":"phase1");}if(index>=7)tab("publish");}
function render(scroll=true){if(!active)return;const t=locale(),s=t.steps[index],pct=Math.round((index+1)/t.steps.length*100);prepare();clearFocus();$("wizardIcon").textContent=s[0];$("wizardTitle").textContent=s[1];$("wizardText").textContent=s[2];$("wizardTip").textContent=s[3];$("wizardStepLabel").textContent=t.step+" "+(index+1)+" / "+t.steps.length;$("wizardPercent").textContent=pct+"%";$("wizardTrackFill").style.width=pct+"%";$("wizardBack").textContent=t.back;$("wizardBack").disabled=index===0;$("wizardNext").textContent=index===8?t.finish:t.next;$("wizardAuto").hidden=!(index===4||index===6);$("wizardAuto").textContent=index===4?t.auto1:t.auto2;const target=targets[index]&&$(targets[index]);if(target){target.classList.add("wizard-focus");if(scroll)setTimeout(()=>target.scrollIntoView({behavior:"smooth",block:"start"}),80);}localStorage.setItem("skws-wizard-step",String(index));}
function setMode(guided){active=guided;document.body.classList.toggle("wizard-active",guided);$("strategyWizard").hidden=!guided;$("guidedMode").classList.toggle("active",guided);$("advancedMode").classList.toggle("active",!guided);clearFocus();localStorage.setItem("skws-builder-mode",guided?"guided":"advanced");if(guided)render();}
function init(){if(!$("strategyWizard"))return;$("wizardBack").onclick=()=>{if(index){index--;render();}};$("wizardNext").onclick=()=>{if(index<8){index++;render();}else{tab("publish");$("validation")?.scrollIntoView({behavior:"smooth",block:"center"});}};$("wizardAuto").onclick=()=>{$("autoAssign")?.click();};$("guidedMode").onclick=()=>setMode(true);$("advancedMode").onclick=()=>setMode(false);$("language")?.addEventListener("change",()=>render(false));const chosen=localStorage.getItem("skws-builder-mode");setMode(chosen!=="advanced");const observer=new MutationObserver(()=>{if(!$("app").hidden&&active)render(index!==0);});observer.observe($("app"),{attributes:true,attributeFilter:["hidden"]});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
