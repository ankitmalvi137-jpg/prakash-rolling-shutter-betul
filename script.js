const BUSINESS_PHONE = "919244689479"; // Add WhatsApp number with country code, e.g. 919876543210
const defaults = {businessName:"Prakash Rolling Shutter", heading:"हर तरह का Iron Work,", tagline:"Rolling Shutter से लेकर Gate, Grill, Jali, Doors और Windows तक — हर काम हमारी अपनी manufacturing में, सही कीमत पर।", phone:BUSINESS_PHONE, color:"orange"};
const $ = (id)=>document.getElementById(id);
function loadSettings(){try{return {...defaults,...JSON.parse(localStorage.getItem("prakashSiteSettings")||"{}")}}catch{return {...defaults}}}
let settings=loadSettings();
function applySettings(){
  document.querySelectorAll('[data-edit="businessName"]').forEach(el=>el.textContent=settings.businessName);
  const heroTitle=document.querySelector('.hero h1');
  if(settings.heading) heroTitle.innerHTML=settings.heading.replace(/</g,"&lt;").replace(/>/g,"&gt;")+"<br><em>मजबूती के साथ।</em>";
  document.querySelector('.hero-lead').textContent=settings.tagline;
  $('phoneText').textContent=settings.phone||"अपना मोबाइल नंबर जोड़ें";
  const color=settings.color==="blue"?"#2878d0":settings.color==="red"?"#d84b3e":"#f36b32";
  document.documentElement.style.setProperty('--orange',color);
  localStorage.setItem("prakashSiteSettings",JSON.stringify(settings));
}
applySettings();
$('year').textContent=new Date().getFullYear();
$('adminOpen').onclick=()=>$('adminOverlay').classList.add('open');
$('adminClose').onclick=()=>$('adminOverlay').classList.remove('open');
$('adminOverlay').addEventListener('click',e=>{if(e.target===$('adminOverlay'))$('adminOverlay').classList.remove('open')});
function runCommand(){
  const raw=$('commandInput').value.trim(); const status=$('commandStatus');
  if(!raw){status.textContent="पहले कोई command लिखें।";return}
  const [key,...rest]=raw.split(':');const value=rest.join(':').trim();const k=key.trim().toLowerCase();
  if(k==="reset"){settings={...defaults};localStorage.removeItem("prakashSiteSettings");applySettings();status.textContent="Website settings reset हो गईं।";return}
  if(!value){status.textContent="Command format ऐसा रखें: name: आपका नाम";return}
  if(["name","business name"].includes(k))settings.businessName=value;
  else if(["heading","headline"].includes(k))settings.heading=value;
  else if(["tagline","description"].includes(k))settings.tagline=value;
  else if(["phone","mobile","whatsapp"].includes(k)){settings.phone=value.replace(/\D/g,"");}
  else if(k==="color"&&["orange","blue","red"].includes(value.toLowerCase()))settings.color=value.toLowerCase();
  else {status.textContent="यह command समझ नहीं आया। नीचे दिए examples देखें।";return}
  applySettings();status.textContent="✓ बदलाव save हो गया (इस browser में)।";
}
$('runCommand').onclick=runCommand;
$('commandInput').addEventListener('keydown',e=>{if(e.key==="Enter")runCommand()});
$('resetSite').onclick=()=>{settings={...defaults};localStorage.removeItem("prakashSiteSettings");applySettings();$('commandStatus').textContent="Settings reset हो गईं।"};
$('quoteForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(!settings.phone){alert("पहले Edit Website → phone: 91XXXXXXXXXX command से WhatsApp number set करें।");return}
  const name=$('customerName').value.trim(), phone=$('customerPhone').value.trim(), work=$('workType').value, details=$('workDetails').value.trim();
  const msg=`Namaste Prakash Rolling Shutter, Betul.%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0AWork: ${encodeURIComponent(work)}%0ADetails: ${encodeURIComponent(details)}`;
  window.open(`https://wa.me/${settings.phone}?text=${msg}`,'_blank','noopener');
});

$('orderForm').addEventListener('submit',e=>{
  e.preventDefault();
  if(!settings.phone){alert("पहले Edit Website → phone: 919244689479 command से WhatsApp number set करें।");return}
  const val=id=>$(id).value.trim();
  const message=[
    "Namaste Prakash Rolling Shutter, Betul. Mujhe order place karna hai.",
    "Name: "+val('orderName'),
    "Mobile: "+val('orderPhone'),
    "Product: "+val('orderProduct'),
    "Approx. Size: "+(val('orderSize')||"Not specified"),
    "Quantity: "+val('orderQty'),
    "Location: "+(val('orderLocation')||"Not specified"),
    "Details: "+(val('orderDetails')||"Not specified")
  ].join("\\n");
  window.open("https://wa.me/"+settings.phone+"?text="+encodeURIComponent(message),"_blank","noopener");
});
