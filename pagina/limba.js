const T={"ro": ["Română", "Zanga face aplicații pentru conversații private, criptate în telefon, și instrumente utile pentru sectorul auto.", "Mesagerie privată", "Contact", "Limba"], "en": ["English", "Zanga makes apps for private conversations, encrypted on your phone, and practical tools for the automotive industry.", "Private messaging", "Contact", "Language"], "fr-FR": ["Français (France)", "Zanga crée des applis pour des conversations privées, chiffrées sur votre téléphone, et des outils pratiques pour le secteur automobile.", "Messagerie privée", "Contact", "Langue"], "fr-CA": ["Français (Canada)", "Zanga crée des applis pour vos conversations privées, chiffrées sur votre cellulaire, et des outils pratiques pour le secteur automobile.", "Messagerie privée", "Contact", "Langue"], "de": ["Deutsch", "Zanga entwickelt Apps für private Chats, verschlüsselt auf deinem Handy, und praktische Tools für die Automobilbranche.", "Privater Messenger", "Kontakt", "Sprache"], "it": ["Italiano", "Zanga crea app per conversazioni private, crittografate sul tuo telefono, e strumenti pratici per il settore automobilistico.", "Messaggistica privata", "Contatti", "Lingua"], "pt-PT": ["Português (Portugal)", "A Zanga cria apps para conversas privadas, encriptadas no seu telemóvel, e ferramentas práticas para o setor automóvel.", "Mensagens privadas", "Contacto", "Idioma"], "es-ES": ["Español (España)", "Zanga crea aplicaciones para conversaciones privadas, cifradas en tu móvil, y herramientas prácticas para el sector del automóvil.", "Mensajería privada", "Contacto", "Idioma"], "es-US": ["Español (EE. UU.)", "Zanga crea aplicaciones para conversaciones privadas, encriptadas en tu celular, y herramientas prácticas para el sector automotriz.", "Mensajería privada", "Contacto", "Idioma"]};
const alege=document.getElementById('limba');
function pune(k){
  document.documentElement.lang=k;alege.value=k;
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[k][e.dataset.t]);
  document.querySelector('meta[name=description]').content=T[k][1];
}
function potriveste(l){
  l=l.toLowerCase();const b=l.split('-')[0];
  if(b==='es')return l==='es'||l==='es-es'?'es-ES':'es-US';
  if(b==='fr')return l==='fr-ca'?'fr-CA':'fr-FR';
  if(b==='pt')return 'pt-PT';
  return T[b]?b:null;
}
let k=null;
try{k=localStorage.getItem('limba')}catch(e){}
if(!T[k])k=(navigator.languages||[navigator.language||'ro']).map(potriveste).find(Boolean)||'en';
pune(k);
alege.addEventListener('change',()=>{pune(alege.value);try{localStorage.setItem('limba',alege.value)}catch(e){}});
// Adresa e imagine, ca să nu o adune programele de spam. O compunem abia la apăsare.
document.getElementById('scrie').addEventListener('click',()=>{location.href='mail'+'to:'+['contact','zanga.ro'].join('@')});
