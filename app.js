
const PARTS=[{"id": "parabrisas", "n": "Parabrisas", "p": "230.0,171.7 276.7,123.3 300.0,128.3 376.7,173.3 345.0,248.3 300.0,240.0 330.7,210.7 266.7,186.7"}, {"id": "frente", "n": "Frente / soporte radiador", "p": "120.0,273.3 166.7,290.0 233.3,286.7 280.0,253.3 345.0,258.3 353.3,276.7 266.7,316.7 270.0,346.7 226.7,370.0 206.7,361.7 150.0,346.7 121.7,320.0"}, {"id": "rueda_di", "n": "Rueda delantera izq.", "p": "266.7,346.7 290.0,310.0 323.3,300.0 345.0,315.0 350.0,333.3 300.0,370.0 280.0,380.0 266.7,363.3"}, {"id": "capo", "n": "Capó", "p": "91.7,221.7 96.7,208.3 191.7,151.7 213.3,171.7 330.7,210.0 276.7,253.3 220.0,283.3 170.0,287.3 100.0,248.3"}, {"id": "par_del", "n": "Paragolpes delantero", "p": "38.3,320.0 41.7,298.3 55.0,285.0 76.7,282.7 71.7,310.0 78.7,336.7 110.0,365.0 125.0,388.3 166.7,393.3 210.0,385.0 237.3,388.3 230.0,413.3 227.7,440.0 200.0,451.7 166.7,452.7 130.0,443.3 110.0,428.3 76.7,405.0 50.0,381.7 41.7,360.0 45.0,333.3"}, {"id": "parrilla", "n": "Parrilla frontal", "p": "45.0,333.3 55.0,331.7 110.0,368.3 110.7,426.7 76.7,403.3 50.0,376.7 43.3,351.7"}, {"id": "antiniebla", "n": "Faro antiniebla", "p": "128.3,426.0 176.7,431.7 186.0,447.3 156.7,446.0 130.0,437.3"}, {"id": "gb_di", "n": "Guardabarro delantero izq.", "p": "255.0,401.7 283.3,381.7 353.3,325.0 380.0,311.7 387.3,330.0 383.3,398.3 375.0,399.3 371.7,378.3 353.3,375.0 333.3,386.7 311.7,418.3 285.0,416.0 283.3,396.7"}, {"id": "pta_di", "n": "Puerta delantera izq.", "p": "430.0,305.0 453.3,286.7 521.7,241.7 526.0,250.0 515.0,320.0 438.3,378.3 425.0,371.7"}, {"id": "vid_di", "n": "Vidrio Lateral Del. Izq.", "p": "435.7,297.7 446.7,271.0 456.7,249.0 467.7,229.0 481.0,213.3 494.3,196.7 507.7,189.0 521.0,187.7 530.0,190.0 526.7,209.0 520.0,235.7 505.7,246.7 481.0,264.3 467.7,272.7 459.0,273.3 454.3,282.3 452.3,289.0"}, {"id": "espejo_i", "n": "Espejo izquierdo", "p": "453.3,275.0 461.7,271.7 483.3,278.3 482.7,288.3 457.3,288.3"}, {"id": "pta_ti", "n": "Puerta trasera izq.", "p": "536.7,221.7 590.0,180.0 600.7,191.7 571.7,266.7 536.7,296.7 526.0,290.0"}, {"id": "vid_ti", "n": "Vidrio Lateral Tras. Izq.", "p": "538.3,166.7 555.0,154.0 585.0,150.7 595.0,166.7 591.7,179.3 536.7,218.3"}, {"id": "par_izq", "n": "Parantes / lateral izq.", "p": "411.7,238.3 440.0,186.7 466.7,140.0 491.7,120.0 525.0,106.7 540.0,111.7 500.0,128.3 473.3,151.7 450.0,190.0 425.0,235.0"}, {"id": "baul", "n": "Tapa del baúl", "p": "466.7,29.0 490.0,28.3 546.7,38.3 595.0,61.7 583.3,63.3 533.3,46.7 515.0,39.3 480.0,33.3"}, {"id": "panel_tr", "n": "Panel trasero", "p": "481.7,50.0 511.7,49.3 511.7,36.7 566.7,56.7 566.0,65.0 593.3,81.7 588.3,95.7 525.0,75.0 483.3,65.0"}, {"id": "par_tr", "n": "Paragolpes trasero", "p": "461.7,87.3 480.0,65.0 506.7,73.3 510.0,81.7 595.0,106.7 576.7,110.0 540.0,106.0 506.7,111.7 466.7,96.7"}, {"id": "gb_ti", "n": "Guardabarro trasero izq.", "p": "540.0,108.3 586.7,108.3 593.3,113.3 600.0,95.0 613.3,106.7 610.7,140.0 601.7,165.0 595.0,140.0 563.3,155.0 557.3,146.7 557.3,120.0"}, {"id": "techo", "n": "Techo", "p": "276.7,63.3 325.0,36.7 375.0,28.3 400.0,31.7 483.3,56.7 446.7,65.0 416.7,81.7 391.7,104.0 310.0,77.3"}, {"id": "par_der", "n": "Parantes / lateral der.", "p": "200.0,66.7 240.0,43.3 296.7,33.3 321.7,38.3 293.3,50.0 276.7,68.3 300.0,76.7 283.3,81.7 273.3,100.0 270.0,123.3 263.3,124.0 266.7,100.0 281.7,66.7 293.3,40.0 266.7,37.3 233.3,48.3"}, {"id": "zoc_der", "n": "Zócalo derecho", "p": "193.3,153.3 263.3,125.0 276.7,124.0 233.3,160.0 206.7,171.7 191.7,151.7"}, {"id": "pta_dd", "n": "Puerta delantera der.", "p": "74.0,125.0 100.0,108.3 164.0,87.3 165.7,146.0 113.3,167.7 106.7,140.0 75.0,150.0"}, {"id": "vid_dd", "n": "Vidrio Lateral Del. Der.", "p": "100.0,101.7 124.0,76.7 150.0,58.3 180.0,49.3 164.0,85.0 100.0,108.3"}, {"id": "pta_td", "n": "Puerta trasera der.", "p": "192.0,77.3 203.3,65.0 255.0,50.0 256.0,61.7 245.0,86.7 236.7,116.7 200.0,129.3 194.0,128.3"}, {"id": "vid_td", "n": "Vidrio Lateral Tras. Der.", "p": "203.3,61.7 215.0,37.3 240.0,30.7 264.0,32.3 255.0,49.3"}, {"id": "gb_dd", "n": "Guardabarro delantero der.", "p": "25.0,183.3 50.0,166.7 75.0,153.3 110.0,138.3 115.0,191.7 105.0,196.0 100.0,180.0 81.7,175.0 66.7,170.0 53.3,176.7 40.7,193.3 25.7,192.7"}, {"id": "luneta", "n": "Luneta trasera", "p": "409.0,87.7 424.3,85.0 444.3,90.3 462.3,96.0 477.7,103.7 506.7,112.3 499.0,122.0 476.7,121.3 463.3,115.3 443.3,106.0 423.3,98.7 407.3,94.7"}];
const EXTRA=[["luneta","Luneta trasera"],["faro_di","Faro delantero izq."],["faro_dd","Faro delantero der."],["stop_i","Faro trasero izq."],["stop_d","Faro trasero der."],["espejo_d","Espejo derecho"],["otro","Otros trabajos"]];
/* accesorios y repuestos se cargan en su propia ventana, no dentro de cada pieza */
const ACC="acc";
const POS=["Delantero izquierdo","Delantero derecho","Trasero izquierdo","Trasero derecho"];
const pidePos=n=>/vidrio.*puerta/i.test(n);
/* trabajos que no corresponden a cada tipo de pieza; los trabajos que agregue el taller se muestran siempre */
const noAplica=id=>/^(parabrisas|luneta|vid_|vidrio_|faro_|stop_|luz_tras|antiniebla)/.test(id)?/chaper|masill|soldad|pintura/i:/^(espejo|parrilla)/.test(id)?/chaper|soldad/i:/^rueda/.test(id)?/chaper|masill|soldad/i:null;

const NAMES=Object.fromEntries([...PARTS.map(p=>[p.id,p.n]),...EXTRA,[ACC,"Accesorios y repuestos"]]);
const PV=window.PLANOS_VEHICULO||null;
if(PV)for(const k in PV.planos)for(const p of PV.planos[k].paneles)if(!(p.id in NAMES))NAMES[p.id]=p.nombre;
/* códigos de piezas del dibujo anterior -> códigos de los planos nuevos (los demás no cambian) */
const LEG={pta_di:"puerta_del_i",pta_dd:"puerta_del_d",pta_ti:"puerta_tras_i",pta_td:"puerta_tras_d",vid_di:"vidrio_del_i",vid_dd:"vidrio_del_d",vid_ti:"vidrio_tras_i",vid_td:"vidrio_tras_d",gb_di:"guard_del_i",gb_dd:"guard_del_d",gb_ti:"guard_tras_i",par_del:"pb_del",par_tr:"pb_tras",rueda_di:"rueda_del_i",zoc_der:"zocalo_d",faro_di:"faro_i",faro_dd:"faro_d",stop_i:"luz_tras_i",stop_d:"luz_tras_d"};
/* pasa a los códigos nuevos las piezas y los pagos de un presupuesto u orden ya guardado */
function migrar(x){if(!x||!x.items)return x;const hechos=new Set();
 for(const k of Object.keys(x.items)){const n=LEG[k];if(n&&!x.items[n]){x.items[n]=x.items[k];delete x.items[k];hechos.add(k)}}
 if(x.pagos&&hechos.size)for(const k of Object.keys(x.pagos)){const [id,...r]=k.split("|");if(hechos.has(id)){x.pagos[LEG[id]+"|"+r.join("|")]=x.pagos[k];delete x.pagos[k]}}
 return x}
const it=(n,p)=>({n,p});
const DEF={shop:{},staff:[],jobs:[it("Chapería (enderezado)",250000),it("Pintura completa del panel",450000),it("Pintura parcial / difuminado",250000),it("Masillado y preparación",150000),it("Desmontaje y montaje",100000),it("Pulido",80000),it("Soldadura",200000),it("Cambio de pieza (mano de obra)",150000)],
acc:[it("Faro",600000),it("Faro antiniebla",250000),it("Espejo retrovisor",400000),it("Parrilla frontal",500000),it("Parabrisas",900000),it("Vidrio de puerta",450000),it("Luneta",800000),it("Manija",100000),it("Moldura",120000),it("Paragolpes nuevo",1200000)]};
const DATA=[["cliente","Cliente"],["tel","Teléfono"],["ruc","CI / RUC"],["fecha","Fecha","date"],["marca","Marca"],["modelo","Modelo"],["anio","Año"],["chapa","Chapa"],["color","Color"],["codcolor","Código de color"],["chasis","N.º de chasis"],["km","Kilometraje"]];
const SHOP=[["nombre","Nombre del taller"],["tel","Teléfono / WhatsApp"],["dir","Dirección"],["ciudad","Ciudad"],["ruc","RUC"],["validez","Validez del presupuesto (días)"]];
const $=s=>document.querySelector(s), el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const num=s=>Number(String(s??"").replace(/\D/g,""))||0, fmt=n=>num(n).toLocaleString("es-PY"), gs=n=>(n<0?"-":"")+"Gs. "+Math.abs(n).toLocaleString("es-PY");
const nro=x=>x.numero?"P-"+String(x.numero).padStart(5,"0"):"";
const clone=o=>JSON.parse(JSON.stringify(o));
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const ls={del(k){try{localStorage.removeItem(k)}catch{}},get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const fresh=()=>({id:"p"+Date.now(),data:{fecha:today()},items:{},desc:0,obs:""});
const ADMIN="mecanicadakar@gmail.com";
const DEMO=new URLSearchParams(location.search).has("demo");
const freshOT=()=>({id:"o"+Date.now(),data:{fecha:today()},items:{},desc:0,obs:"",estado:"En taller",precios:true});
let ot=freshOT(), ordenes=[], vista="hoja";
/* documento que se está editando: la orden o el presupuesto */
const D=()=>vista==="ordenes"?ot:q, keep=()=>vista==="ordenes"?otDraft():draft(), paint=()=>vista==="ordenes"?otRender():render();
let cfg=clone(DEF), q=fresh(), saved=[], uid=null, who=null, admin=false, sb=null, vence=null, plan=null;

const seguroEliminar=que=>confirm("¿Está seguro de eliminar "+que+"?\nEsta acción no se puede deshacer.");
function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,3200)}
const sub=i=>i.reduce((a,x)=>a+x.p*x.c,0);
const gross=x=>Object.values(x.items).reduce((a,i)=>a+sub(i),0);
const total=x=>gross(x)-x.desc;
const draft=()=>{if(uid)ls.set("draft:"+uid,q)};

/* formularios */
function fields(box,list,obj,done){box.replaceChildren(...list.map(([k,t,type])=>{const l=el("label",null,t),i=el("input");i.id=box.id+"-"+k;i.type=type||"text";i.value=obj[k]||"";i.oninput=()=>{obj[k]=i.value;done()};l.append(i);return l}))}
function header(){const s=cfg.shop,own=String(cfg.logo||"").startsWith("data:image/"),has=own||admin||DEMO;$("#logo").src=own?cfg.logo:"logo.jpg";$("#logo").alt=s.nombre||"Car Crash";$(".brand").hidden=!has;$("#tName").hidden=false;$("#tName").textContent=s.nombre||"Presupuestos";$("#tSub").textContent=[s.dir,s.ciudad,s.tel,s.ruc&&"RUC "+s.ruc].filter(Boolean).join(" · ")||"Completá teléfono y dirección en la pestaña Taller."}
let cfgT,dirty=false;
function saveCfg(){header();if(DEMO)return;dirty=true;$("#sync").textContent="Guardando…";clearTimeout(cfgT);cfgT=setTimeout(flush,800)}
async function flush(){clearTimeout(cfgT);if(!dirty||!uid)return;dirty=false;const {error}=await sb.rpc("guardar_config",{c:cfg});if(error){dirty=true;$("#sync").textContent="Sin guardar";toast("No se pudo guardar. Revisá la conexión.")}else $("#sync").textContent="Cambios guardados"}
function prices(){for(const [k,box] of [["jobs","#pJobs"],["acc","#pAcc"]]){$(box).replaceChildren(...cfg[k].map((r,ix)=>{const d=el("div","price"),n=el("input"),p=el("input"),x=el("button","x","✕");n.value=r.n;n.id=k+"n"+ix;n.setAttribute("aria-label","Nombre");p.value=fmt(r.p);p.id=k+"p"+ix;p.inputMode="numeric";p.setAttribute("aria-label","Precio en guaraníes");x.setAttribute("aria-label","Eliminar "+r.n);n.oninput=()=>{r.n=n.value;saveCfg()};p.oninput=()=>{r.p=num(p.value);p.value=fmt(r.p);saveCfg()};x.onclick=()=>{if(!seguroEliminar("«"+r.n+"» de los precios fijos"))return;cfg[k].splice(ix,1);saveCfg();prices()};d.append(n,p,x);return d}))}}
document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{cfg[b.dataset.add].push(it("Nuevo ítem",0));saveCfg();prices()});

/* plan y vencimiento de la app: los fija el administrador, el taller solo los ve */
const CUPOS={A:"50 presupuestos y 50 órdenes por mes",B:"100 presupuestos y 100 órdenes por mes",C:"Presupuestos y órdenes ilimitados"};
/* valores de respaldo: los vigentes se guardan en la tabla precios y los cambia el administrador */
const PRECIOS={A:{precio:50000,promo:""},B:{precio:100000,promo:"Pagando semestral te regalamos un mes gratis: solo pagás Gs. 500.000"},C:{precio:200000,promo:"Pagando 12 meses pagás solo 10 (2 gratis): Gs. 2.000.000 el año"}};
const PLANES={};
function verPrecios(){for(const k in CUPOS){const {precio,promo}=PRECIOS[k],m="Gs. "+fmt(precio);PLANES[k]=CUPOS[k]+" · "+m+" por mes";$("#pr"+k).textContent=m;$("#promo"+k).textContent=promo;$("#promo"+k).hidden=!promo}}
verPrecios();
async function cargarPrecios(cli){const {data,error}=await cli.from("precios").select("plan,precio,promo");if(!error)for(const r of data)if(PRECIOS[r.plan])PRECIOS[r.plan]={precio:r.precio,promo:r.promo||""};verPrecios();return !error}
async function preciosAdmin(){const ok=await cargarPrecios(sb);$("#prFalta").hidden=ok;$("#prGuardar").disabled=!ok;
 $("#prCampos").replaceChildren(...Object.keys(CUPOS).map(k=>{const d=el("div","fields"),p=campo("pp-"+k,"Plan "+k+" · precio por mes (Gs.)",fmt(PRECIOS[k].precio)),m=campo("pm-"+k,"Plan "+k+" · texto de la promoción (opcional)",PRECIOS[k].promo),i=p.lastElementChild;i.inputMode="numeric";i.required=true;i.oninput=()=>i.value=i.value.replace(/\D/g,"")?fmt(i.value):"";d.append(p,m);return d}))}
$("#fPrecios").onsubmit=async e=>{e.preventDefault();const filas=Object.keys(CUPOS).map(k=>({plan:k,precio:num($("#pp-"+k).value),promo:$("#pm-"+k).value.trim()}));
 if(filas.some(f=>!f.precio))return toast("Cargá el precio de los tres planes.");const b=$("#prGuardar");b.disabled=true;const {error}=await sb.from("precios").upsert(filas);b.disabled=false;
 if(error)return toast("No se pudieron guardar los precios.");for(const f of filas)PRECIOS[f.plan]={precio:f.precio,promo:f.promo};verPrecios();const pl=$("#fShop-plan .mut:last-child");if(pl)pl.textContent=PLANES[plan];toast("Precios actualizados")};
/* texto fijo, sin casilla: el taller no puede escribir acá */
function dato(id,titulo,valor,nota){const d=el("div","dato"),v=el("strong",null,valor);d.id="fShop-"+id;d.append(el("span","mut",titulo),v);if(nota)d.append(nota);$("#fShop").lastElementChild.before(d)}
function planField(){if(DEMO||!PLANES[plan])return;dato("plan","Plan contratado","Plan "+plan,el("span","mut",PLANES[plan]))}
function venceField(){if(DEMO)return;let m;
 if(vence){const n=Math.round((Date.parse(vence)-Date.parse(today()))/864e5);m=el("span","mut",n>1?"Faltan "+n+" días":n===1?"Vence mañana":n===0?"Vence hoy":"Vencida");if(n<=5)m.style.color="var(--bad)"}
 $("#fShop").style.alignItems="start";dato("vence","Vencimiento de la app",vence?vence.split("-").reverse().join("/"):"Sin vencimiento",m)}

/* cuadro de cada pieza */
let cur, rows=[];
function open_(id){cur=id;const have=D().items[id]||[],esAcc=id===ACC,no=noAplica(id);rows=[];const body=$("#dBody");body.replaceChildren();$("#dTitle").textContent=NAMES[id];
 const add=(type,n,p,c,on,custom,pos)=>{const r={type,n,p,c,on,custom,pos:pos?.length?[...pos]:undefined};rows.push(r);const d=el("div",esAcc?"work cant":"work"),k=el("input"),pr=el("input");k.type="checkbox";k.checked=on;k.id="w"+rows.length;pr.value=fmt(p);pr.inputMode="numeric";pr.id=k.id+"p";pr.setAttribute("aria-label",esAcc?"Precio por unidad":"Precio");let name;
  if(custom){name=el("input");name.value=n;name.placeholder=esAcc?"Otro accesorio o repuesto":"Otro trabajo";name.id=k.id+"n";name.oninput=()=>{r.n=name.value;r.on=k.checked=!!name.value;sum()}}else{name=el("label",null,n);name.htmlFor=k.id}
  k.setAttribute("aria-label",n||"Otro");k.onchange=()=>{r.on=k.checked;sum()};pr.oninput=()=>{r.p=num(pr.value);pr.value=fmt(r.p);r.on=k.checked=true;sum()};d.append(k,name);
  if(esAcc){const q_=el("input");q_.inputMode="numeric";q_.value=c;q_.id=k.id+"c";q_.setAttribute("aria-label","Cantidad");q_.oninput=()=>{const v=num(q_.value);q_.value=v||"";r.c=v||1;r.on=k.checked=true;sum()};d.append(q_)}
  d.append(pr);
  /* de qué puerta es el vidrio: la cantidad sale de las puertas marcadas */
  if(esAcc&&(pidePos(n)||pos?.length)){const box=el("fieldset","puertas"),qi=d.querySelector('[aria-label="Cantidad"]');box.append(el("legend",null,"¿De qué puerta?"));
   for(const v of POS){const l=el("label","check"),c_=el("input");c_.type="checkbox";c_.value=v;c_.checked=!!r.pos?.includes(v);c_.onchange=()=>{const s=POS.filter(x=>[...box.querySelectorAll("input:checked")].some(y=>y.value===x));r.pos=s.length?s:undefined;r.c=s.length||1;qi.value=r.c;qi.readOnly=!!s.length;if(s.length)r.on=k.checked=true;sum()};l.append(c_,el("span",null,v));box.append(l)}
   qi.readOnly=!!r.pos;d.append(box)}
  body.append(d)};
 const list=esAcc?cfg.acc:cfg.jobs.filter(j=>!no||!no.test(j.n)),type=esAcc?"a":"t",used=new Set();
 body.append(el("h3",null,esAcc?"Elegí, poné la cantidad y el precio":"Trabajos a realizar"));
 for(const j of list){const x=have.findIndex((h,i)=>!used.has(i)&&h.type===type&&h.n===j.n),h=have[x];if(h)used.add(x);add(type,j.n,h?h.p:j.p,h?h.c:1,!!h,false,h?.pos)}
 body.append(el("h3",null,"Agregado a mano"));have.forEach((h,i)=>{if(!used.has(i))add(h.type,h.n,h.p,h.c,true,true,h.pos)});add(type,"",0,1,false,true);add(type,"",0,1,false,true);
 $("#dDel").hidden=!D().items[id];$("#dDel").textContent=esAcc?"Quitar todos":"Quitar pieza";$("#dOk").textContent=esAcc?"Guardar accesorios":"Guardar pieza";sum();$("#dlg").showModal();$("#dlg").scrollTop=0}
const picked=()=>rows.filter(r=>r.on&&r.n.trim()).map(({type,n,p,c,pos})=>({type,n:n.trim(),p,c,...(pos&&{pos})}));
function sum(){$("#dSum").textContent=gs(sub(picked()))}
$("#dOk").onclick=()=>{const p=picked();if(p.length)D().items[cur]=p;else delete D().items[cur];$("#dlg").close();keep();paint()};
$("#dDel").onclick=()=>{if(!seguroEliminar(cur===ACC?"todos los accesorios y repuestos cargados":"la pieza «"+NAMES[cur]+"» y sus trabajos"))return;delete D().items[cur];$("#dlg").close();keep();paint()};
$("#dClose").onclick=()=>$("#dlg").close();

/* dibujo */
const tipoDe=x=>PV&&PV.planos[x.tipo]?x.tipo:"sedan";
const CHIPS=[["antiniebla","Faro antiniebla"],["otro","Otros trabajos"]];
const chip=([id,n])=>{const b=el("button",null,n);b.type="button";b.dataset.id=id;b.onclick=()=>open_(id);return b};
$("#chips").append(...CHIPS.map(chip));
$("#accBtn").onclick=()=>open_(ACC);
/* plano por tipo de vehículo: al tocar una zona se abre el cuadro de trabajos de esa pieza */
let plano=null;
if(PV&&window.PlanoVehiculo)plano=PlanoVehiculo.crear($("#plano"),{tipo:"sedan",alTocar:p=>open_(p.id),
 alCambiarTipo:(tipo,fuera)=>{const d=D();d.tipo=tipo;keep();paint();if(fuera.length)toast("Estas piezas no están en este plano y siguen en el detalle: "+fuera.map(k=>NAMES[k]).join(", "))}});
$("#dlg").addEventListener("close",()=>plano&&plano.desactivar());

const mark=()=>{const d=D();if(plano)plano.cargar({tipo:tipoDe(d),marcadas:Object.keys(d.items)});document.querySelectorAll(".chips [data-id],#accBtn").forEach(e=>e.classList.toggle("has",!!d.items[e.dataset.id]))};
/* con la cantidad cuando es más de uno */
const nom=i=>i.n+(i.pos?.length?" ("+i.pos.join(", ")+")":"")+(i.c>1?" x"+i.c:"");
function detail(d,x){d.replaceChildren();const ids=Object.keys(x.items);
 if(!ids.length)d.append(el("div","mut","Todavía no hay piezas. Tocá una parte del auto para cargar el trabajo, o agregá accesorios y repuestos."));
 for(const id of ids){const box=el("div","part"),h=el("h3"),b=el("button",null,NAMES[id]);b.type="button";b.title="Editar";b.onclick=()=>open_(id);h.append(b,el("span","num",gs(sub(x.items[id]))));box.append(h);for(const i of x.items[id]){const r=el("div","row");r.append(el("span",null,nom(i)),el("span",null,gs(i.p*i.c)));box.append(r)}d.append(box)}}
function render(){$("#nro").textContent=nro(q)?"Presupuesto "+nro(q):"El número se asigna al guardar";mark();detail($("#detail"),q);$("#total").textContent=gs(total(q))}
/* autocompletar por chapa con los presupuestos guardados (km y fecha no: cambian en cada visita) */
const AUTO=["cliente","tel","ruc","marca","modelo","anio","color","codcolor","chasis"];
const plate=v=>String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
const lastFirst=()=>[...saved,...ordenes].sort((a,b)=>b.id.slice(1).localeCompare(a.id.slice(1)));
function autofill(doc=q,box="#fData",store=draft){const p=plate(doc.data.chapa),hit=p.length>=5&&lastFirst().find(s=>s.id!==doc.id&&plate(s.data.chapa)===p);
 const prev=doc.auto||{},next={};
 for(const k of AUTO){const mine=doc.data[k]&&doc.data[k]!==prev[k];if(mine)continue;/* el código de color sale de la última visita que lo tenga anotado */
  const src=k==="codcolor"&&hit?lastFirst().find(s=>s.id!==doc.id&&plate(s.data.chapa)===p&&s.data.codcolor):hit;const v=src&&src.data[k]||"";if(!v&&!prev[k])continue;doc.data[k]=v;if(v)next[k]=v;$(box+"-"+k).value=v}
 if(hit&&hit.tipo&&!doc.tipo&&!Object.keys(doc.items).length){doc.tipo=hit.tipo;paint()}doc.auto=next;store();if(hit&&Object.keys(next).length&&!Object.keys(prev).length)toast("Cliente encontrado: datos completados")}
function plates(){$("#plates").replaceChildren(...[...new Set(lastFirst().map(s=>plate(s.data.chapa)).filter(Boolean))].map(p=>{const o=el("option");o.value=p;return o}))}
function mayus(i,obj){i.autocapitalize="characters";const up=()=>{const a=i.selectionStart,b=i.selectionEnd,v=i.value.toUpperCase();if(v!==i.value){i.value=v;i.setSelectionRange(a,b)}obj.chapa=v};i.addEventListener("input",up);if(i.value)up()}
function loadForm(){fields($("#fData"),[...DATA.filter(d=>d[0]==="chapa"),...DATA.filter(d=>d[0]!=="chapa")],q.data,draft);const ch=$("#fData-chapa");ch.setAttribute("list","plates");ch.autocomplete="off";mayus(ch,q.data);ch.addEventListener("input",()=>autofill());plates();$("#desc").value=q.desc?fmt(q.desc):"";$("#obs").value=q.obs;$("#wa").value=q.wa||"";$("#fallback").hidden=true;render();fotos()}
$("#desc").oninput=e=>{q.desc=num(e.target.value);e.target.value=q.desc?fmt(q.desc):"";draft();render()};
$("#obs").oninput=e=>{q.obs=e.target.value;draft()};

/* guardados */
/* solo dígitos: busca por número exacto o por parte de la chapa */
function matches(s,f){if(!f)return true;const d=f.replace(/^(p\s*-?|n\.?º?)\s*/,"");if(/^\d+$/.test(d))return s.numero===Number(d)||plate(s.data.chapa).includes(d);
 return String(s.data.cliente||"").toLowerCase().includes(f)||!!plate(f)&&plate(s.data.chapa).includes(plate(f))}
$("#buscar").oninput=()=>list();
function list(){plates();const box=$("#saved");box.replaceChildren();if(!saved.length){box.append(el("div","mut","Los presupuestos que guardes aparecen acá."));return}
 const f=$("#buscar").value.trim().toLowerCase(),found=saved.filter(s=>matches(s,f));if(!found.length)box.append(el("div","mut","No se encontró ningún presupuesto."));
 for(const s of found.sort((a,b)=>(b.numero||0)-(a.numero||0))){const d=el("div","part"),h=el("h3");h.append(el("span",null,(nro(s)?nro(s)+" · ":"")+(s.data.cliente||"Sin nombre")+" · "+[s.data.marca,s.data.modelo,s.data.chapa].filter(Boolean).join(" ")),el("span","num",gs(total(s))));
  const a=el("div","acts"),o=el("button",null,"Abrir"),x=el("button","x","Eliminar");o.onclick=()=>{q=clone(s);draft();loadForm();tab("hoja")};
  x.onclick=async()=>{if(!seguroEliminar("el presupuesto "+nro(s)+" de "+(s.data.cliente||"Sin nombre")))return;const {error}=await sb.from("presupuestos").delete().eq("taller_id",uid).eq("id",s.id);if(error)return toast("No se pudo eliminar. Probá de nuevo.");if(s.fotos?.length)await sb.storage.from("fotos").remove(s.fotos);saved=saved.filter(y=>y.id!==s.id);if(q.id===s.id){q=fresh();draft();loadForm()}list();otOpciones()};
  const w=el("button",null,"Crear orden de trabajo"),ya=ordenes.filter(y=>y.presupuesto?.id===s.id);w.onclick=()=>{ot=freshOT();$("#otFrom").value="";tab("ordenes");cargarPresupuesto(s.id)};
  a.append(o,w,x);d.append(h,el("div","mut",[s.data.fecha,ya.length&&"Orden: "+ya.map(codigo).join(", ")].filter(Boolean).join(" · ")),a);box.append(d)}}
async function uso(){const {data}=await sb.rpc("mi_uso");const t=(n,que)=>data&&n!=null?"Plan "+data.plan+": "+n+(data.limite?" de "+data.limite:"")+" "+que+" este mes":"";$("#uso").textContent=t(data?.usados,"presupuestos");$("#usoOt").textContent=t(data?.ordenes,"órdenes")}
/* un presupuesto u orden ya guardado no pasa a otro vehículo: se guarda como nuevo y gasta cupo */
const otraChapa=(antes,x)=>!!antes&&!!plate(antes.data.chapa)&&plate(antes.data.chapa)!==plate(x.data.chapa);
const confirmarNuevo=que=>confirm("Cambiaste la chapa. Se va a guardar como "+que+", con otro número, y cuenta en tu cupo del mes. El anterior queda como estaba.\n¿Continuar?");
let limite=false,cancelado=false;
const noGuardo=()=>cancelado?"No se guardó.":limite?"Llegaste al límite mensual de tu plan. Escribí al +595 975 635770 para ampliarlo.":"No se pudo guardar. Revisá la conexión.";
/* mismo contenido con otro identificador; las fotos del original se quedan con él */
function comoNuevo(antes){q.id="p"+Date.now();delete q.numero;if(q.fotos)q.fotos=q.fotos.filter(f=>!antes?.fotos?.includes(f))}
async function persist(){const antes=saved.find(s=>s.id===q.id);cancelado=false;limite=false;
 if(otraChapa(antes,q)){if(!confirmarNuevo("un presupuesto nuevo")){cancelado=true;return false}comoNuevo(antes)}
 const c=clone(q);const {error}=await sb.from("presupuestos").upsert({taller_id:uid,id:c.id,datos:c,actualizado:new Date().toISOString()});limite=/LIMITE_PLAN/.test(error?.message||"");if(/ELIMINADO/.test(error?.message||"")){saved=saved.filter(s=>s.id!==c.id);comoNuevo(c);return persist()}if(error)return false;uso();
 const r=await sb.from("presupuestos").select("numero").eq("taller_id",uid).eq("id",c.id).maybeSingle();
 if(r.data?.numero){c.numero=r.data.numero;if(q.id===c.id){q.numero=c.numero;draft();render()}}saved=saved.filter(s=>s.id!==c.id).concat(c);list();otOpciones();return true}
$("#save").onclick=async()=>{if(!Object.keys(q.items).length)return toast("Cargá al menos una pieza antes de guardar.");toast(await persist()?"Presupuesto "+nro(q)+" guardado":noGuardo())};
let armed;$("#nuevo").onclick=e=>{const b=e.target;if(!armed&&Object.keys(q.items).length&&!saved.some(s=>s.id===q.id&&JSON.stringify(s)===JSON.stringify(q))){armed=1;b.textContent="Hay cambios sin guardar. Tocá otra vez";setTimeout(()=>{armed=0;b.textContent="Nuevo"},4000);return}armed=0;b.textContent="Nuevo";q=fresh();draft();loadForm()};

$("#aOrden").onclick=()=>{const g=saved.find(s=>s.id===q.id);if(!g||JSON.stringify(g)!==JSON.stringify(q))return toast("Guardá el presupuesto antes de crear la orden.");ot=freshOT();$("#otFrom").value="";tab("ordenes");cargarPresupuesto(q.id)};
function text(){const s=cfg.shop,d=q.data,o=["*"+(s.nombre||"Car Crash Chapa y Pintura")+"*",[s.tel,s.dir,s.ciudad].filter(Boolean).join(" · "),""];if(nro(q))o.push("*Presupuesto "+nro(q)+"*");
 for(const [k,t] of DATA)if(d[k])o.push(t+": "+d[k]);
 for(const id in q.items){o.push("","*"+NAMES[id]+"* — "+gs(sub(q.items[id])));for(const x of q.items[id])o.push("• "+nom(x)+": "+gs(x.p*x.c))}
 o.push("");if(q.desc)o.push("Descuento: "+gs(q.desc));o.push("*TOTAL: "+gs(total(q))+"*");if(q.obs)o.push("Obs.: "+q.obs);if(s.validez)o.push("Válido por "+s.validez+" días.");return o.join("\n")}
$("#copy").onclick=async()=>{const t=text();try{await navigator.clipboard.writeText(t);toast("Copiado. Pegalo en el chat de WhatsApp.")}catch{const f=$("#fallback");f.hidden=false;f.value=t;f.select();toast("Copiá el texto seleccionado.")}};

/* envío directo: 09xx -> 5959xx */
function phone(v){const plus=String(v).trim().startsWith("+");let n=String(v).replace(/\D/g,"");if(n.startsWith("00"))return n.slice(2);if(plus)return n;if(n.startsWith("0"))return"595"+n.slice(1);if(n.length===9&&n.startsWith("9"))return"595"+n;return n}
$("#wa").oninput=e=>{q.wa=e.target.value;draft()};
$("#send").onclick=e=>{const n=phone(q.wa||q.data.tel||"");
 if(!Object.keys(q.items).length){e.preventDefault();return toast("Cargá al menos una pieza antes de enviar.")}
 if(n.length<10){e.preventDefault();$("#wa").focus();return toast("Escribí el número completo del destinatario.")}
 e.currentTarget.href="https://wa.me/"+n+"?text="+encodeURIComponent(text())};

/* imagen del presupuesto */
const fileName=ext=>"presupuesto "+(q.numero?nro(q)+" ":"")+(q.data.chapa||q.data.fecha||"").replace(/[^\w -]/g,"")+"."+ext;
function download(blob,name){const a=el("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
async function draw(doc=q,txt=text()){const P=PV.planos[tipoDe(doc)],img=new Image();img.src=P.img;try{await img.decode()}catch{await new Promise(r=>{img.onload=img.onerror=r})}
 const lines=txt.split("\n"),W=1000,c=document.createElement("canvas"),g=c.getContext("2d"),out=[];g.font="22px Barlow, sans-serif";
 for(const l of lines){let cur="";const bold=l.startsWith("*"),clean=l.replace(/\*/g,"");for(const w of clean.split(" ")){if(g.measureText(cur+" "+w).width>W-100&&cur){out.push([cur,bold]);cur=w}else cur=cur?cur+" "+w:w}out.push([cur,bold])}
 const logo=$("#logo"),has=!$(".brand").hidden;if(has)await logo.decode();const lw=480,lh=has?Math.round(lw*logo.naturalHeight/logo.naturalWidth):0,top=lh+40,ih=760,dw=Math.round(ih*P.w/P.h);c.width=W;c.height=out.length*31+ih+top+80;g.fillStyle="#fff";g.fillRect(0,0,W,c.height);
 if(has)g.drawImage(logo,(W-lw)/2,20,lw,lh);const x0=Math.round((W-dw)/2);g.drawImage(img,x0,top,dw,ih);g.save();g.translate(x0,top);g.scale(dw/P.w,dw/P.w);g.fillStyle="rgba(211,47,47,.5)";for(const p of P.paneles)if(doc.items[p.id])g.fill(new Path2D(p.d),"evenodd");g.restore();
 g.fillStyle="#1b2027";out.forEach(([l,b],i)=>{g.font=(b?"600 24px":"22px")+" Barlow, sans-serif";g.fillText(l,50,top+ih+50+i*31)});
 c.firstLine=top+ih+26;return c}
const jpeg=c=>new Promise(r=>c.toBlob(r,"image/jpeg",.9));
$("#png").onclick=async()=>{const c=await draw();c.toBlob(b=>download(b,fileName("png")))};

/* PDF en hojas A4: si es apenas más largo que una hoja, se achica para que entre en una */
async function pdf(canvas){const c=canvas||await draw(),W=c.width,H=Math.round(W*842/595),pages=[];
 /* cada corte cae entre dos renglones */
 const cuts=[0];if(c.height>H*1.35)while(c.height-cuts.at(-1)>H-80){const lim=cuts.at(-1)+H-80;cuts.push(c.firstLine+Math.floor((lim-c.firstLine)/31)*31)}
 const n=cuts.length;
 for(let i=0;i<n;i++){const p=el("canvas");p.width=W;p.height=H;const g=p.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,W,H);
  if(n===1){const k=Math.min(1,H/c.height);g.drawImage(c,(W-W*k)/2,0,W*k,c.height*k)}else{const h=(cuts[i+1]??c.height)-cuts[i];g.drawImage(c,0,cuts[i],W,h,0,i?40:0,W,h)}
  pages.push(new Uint8Array(await(await jpeg(p)).arrayBuffer()))}
 const parts=[],off=[];let len=0;const put=x=>{const b=typeof x==="string"?new TextEncoder().encode(x):x;parts.push(b);len+=b.length};
 const obj=(id,head,stream)=>{off[id]=len;put(id+" 0 obj\n"+head+"\n");if(stream){put("stream\n");put(stream);put("\nendstream\n")}put("endobj\n")};
 put("%PDF-1.4\n");obj(1,"<</Type/Catalog/Pages 2 0 R>>");obj(2,"<</Type/Pages/Count "+n+"/Kids["+pages.map((_,i)=>(3+i*3)+" 0 R").join(" ")+"]>>");
 pages.forEach((data,i)=>{const id=3+i*3,cmd="q 595 0 0 842 0 0 cm /I Do Q";
  obj(id,"<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I "+(id+2)+" 0 R>>>>/Contents "+(id+1)+" 0 R>>");
  obj(id+1,"<</Length "+cmd.length+">>",cmd);
  obj(id+2,"<</Type/XObject/Subtype/Image/Width "+W+"/Height "+H+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+data.length+">>",data)});
 const xref=len,total=3+n*3;put("xref\n0 "+total+"\n0000000000 65535 f \n");for(let i=1;i<total;i++)put(String(off[i]).padStart(10,"0")+" 00000 n \n");
 put("trailer\n<</Size "+total+"/Root 1 0 R>>\nstartxref\n"+xref+"\n%%EOF");return new Blob(parts,{type:"application/pdf"})}
const empty=()=>!Object.keys(q.items).length&&(toast("Cargá al menos una pieza primero."),true);
$("#pdf").onclick=async()=>{if(empty())return;download(await pdf(),fileName("pdf"))};
/* en el celular abre "Compartir" (elegís WhatsApp y el contacto); en la PC lo descarga */
$("#pdfSend").onclick=async()=>{if(empty())return;const name=fileName("pdf"),file=new File([await pdf()],name,{type:"application/pdf"});
 if(matchMedia("(pointer:coarse)").matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==="AbortError")return}}
 download(file,name);toast("PDF descargado. Adjuntalo en el chat de WhatsApp.")};

/* ---------- órdenes de trabajo ---------- */
/* semáforo: en taller amarillo, terminado verde, entregado rojo */
const ESTADOS=["En taller","Terminado","Entregado"];
const COLOR={"En taller":"est-taller",Terminado:"est-term",Entregado:"est-entr"};
/* las órdenes guardadas con un estado que ya no existe pasan a "En taller" */
const conEstado=x=>COLOR[x.estado]?x:{...x,estado:"En taller"};
const pintar=s=>s.className=COLOR[s.value]||"";
const codigo=x=>x.numero?"OT-"+String(x.numero).padStart(5,"0"):"";
const OTDATA=DATA.map(([k,t,type])=>[k,k==="fecha"?"Fecha de ingreso":t,type]);
const otDraft=()=>{if(uid)ls.set("ot:"+uid,ot)};
function otRender(){$("#otNro").textContent=(codigo(ot)?"Orden "+codigo(ot):"El código se asigna al guardar")+(ot.presupuesto?.numero?" · del presupuesto "+nro(ot.presupuesto):"");mark();detail($("#otDetail"),ot);$("#otTotal").textContent=gs(total(ot));otPersonal()}
/* presupuestos de la chapa escrita, del más nuevo al más viejo (vacío si todavía no coincide ninguno) */
function deLaChapa(){const p=plate(ot.data.chapa);return p.length<5?[]:saved.filter(s=>plate(s.data.chapa)===p).sort((a,b)=>(b.numero||0)-(a.numero||0))}
/* busca mientras se escribe; si el buscador está vacío usa la chapa de la orden */
function otOpciones(){const f=$("#otFrom").value.trim().toLowerCase(),box=$("#otPlaca"),mios=deLaChapa();
 const found=f?saved.filter(s=>matches(s,f)).sort((a,b)=>(b.numero||0)-(a.numero||0)):mios;
 box.hidden=!f&&!found.length;box.replaceChildren();if(box.hidden)return;
 if(!found.length){box.append(el("div","mut","No se encontró ningún presupuesto. Podés cargar la orden a mano."));return}
 box.append(el("h3",null,(f?"Resultados":"Presupuestos de "+plate(ot.data.chapa))+" ("+found.length+"): elegí cuál cargar"));
 for(const p of found.slice(0,8)){const d=el("div","part"),h=el("h3"),b=el("button",null,ot.presupuesto?.id===p.id?"✓ Cargado":"Cargar"),ya=ordenes.filter(x=>x.presupuesto?.id===p.id);b.type="button";b.disabled=ot.presupuesto?.id===p.id;b.onclick=()=>elegirPresupuesto(p.id);
  h.append(el("span",null,[plate(p.data.chapa),p.data.cliente||"Sin nombre",[p.data.marca,p.data.modelo].filter(Boolean).join(" ")].filter(Boolean).join(" · ")),el("span","num",gs(total(p))));
  const r=el("div","row");r.append(el("span","mut",[nro(p),p.data.fecha&&p.data.fecha.split("-").reverse().join("/"),Object.keys(p.items).map(k=>NAMES[k]).join(", "),ya.length&&"ya tiene la orden "+ya.map(codigo).join(", ")].filter(Boolean).join(" · ")),b);d.append(h,r);box.append(d)}
 if(found.length>8)box.append(el("div","mut","Hay "+(found.length-8)+" más: escribí la chapa completa para acotar."))}
/* pide confirmación solo si se van a perder trabajos cargados o cambiados a mano */
function elegirPresupuesto(id){const antes=saved.find(s=>s.id===ot.presupuesto?.id);
 if(id!==ot.presupuesto?.id&&Object.keys(ot.items).length&&JSON.stringify(ot.items)!==JSON.stringify(antes?.items)&&!confirm("Los trabajos cargados en esta orden se van a reemplazar por los del presupuesto. ¿Continuar?"))return;$("#otFrom").value="";cargarPresupuesto(id)}
function otForm(){fields($("#oData"),[...OTDATA.filter(d=>d[0]==="chapa"),...OTDATA.filter(d=>d[0]!=="chapa")],ot.data,otDraft);const ch=$("#oData-chapa");ch.setAttribute("list","plates");ch.autocomplete="off";mayus(ch,ot.data);ch.addEventListener("input",()=>{autofill(ot,"#oData",otDraft);otOpciones()});
 $("#otEstado").value=ot.estado;pintar($("#otEstado"));$("#otEntrega").value=ot.entrega||"";$("#otDesc").value=ot.desc?fmt(ot.desc):"";$("#otObs").value=ot.obs;$("#otPrecios").checked=ot.precios!==false;otOpciones();otRender()}
/* copia datos y trabajos; la orden queda independiente del presupuesto */
function cargarPresupuesto(id){const p=saved.find(s=>s.id===id);if(!p)return;
 ot.data={...clone(p.data),fecha:ot.data.fecha||today()};ot.items=clone(p.items);ot.desc=p.desc||0;ot.obs=p.obs||"";ot.wa=p.wa||"";delete ot.auto;ot.pagos=Object.fromEntries(Object.entries(ot.pagos||{}).filter(([,p])=>p.pagado));if(p.tipo)ot.tipo=p.tipo;else delete ot.tipo;ot.presupuesto={id:p.id,numero:p.numero};otDraft();otForm();
 const ya=ordenes.find(x=>x.id!==ot.id&&x.presupuesto?.id===p.id);toast(ya?"Atención: este presupuesto ya tiene la orden "+codigo(ya):"Presupuesto "+nro(p)+" cargado")}
const otVacia=x=>!Object.keys(x.items).length&&!x.obs.trim();
const otCambios=()=>{const g=ordenes.find(x=>x.id===ot.id);return g?JSON.stringify(g)!==JSON.stringify(ot):!otVacia(ot)||OTDATA.some(([k])=>k!=="fecha"&&ot.data[k])};
/* botones que piden un segundo toque antes de descartar lo que no se guardó */
function seguro(b,texto){if(b.dataset.ok||!otCambios()){delete b.dataset.ok;b.textContent=texto;return true}b.dataset.ok=1;b.textContent="Hay cambios sin guardar. Tocá otra vez";setTimeout(()=>{delete b.dataset.ok;b.textContent=texto},4000);return false}
$("#otEstado").append(...ESTADOS.map(e=>el("option",null,e)));
$("#otFiltro").append(...["Todos",...ESTADOS].map(e=>el("option",null,e)));
$("#otFrom").oninput=()=>otOpciones();
$("#otEstado").onchange=e=>{ot.estado=e.target.value;pintar(e.target);otDraft()};
$("#otEntrega").oninput=e=>{ot.entrega=e.target.value;otDraft()};
$("#otResp").onchange=e=>{ot.responsable=e.target.value;otDraft();otPersonal()};
$("#otDesc").oninput=e=>{ot.desc=num(e.target.value);e.target.value=ot.desc?fmt(ot.desc):"";otDraft();otRender()};
$("#otObs").oninput=e=>{ot.obs=e.target.value;otDraft()};
$("#otPrecios").onchange=e=>{ot.precios=e.target.checked;otDraft()};

function otText(x){const s=cfg.shop,d=x.data,pr=x.precios!==false,o=["*"+(s.nombre||"Car Crash Chapa y Pintura")+"*",[s.tel,s.dir,s.ciudad].filter(Boolean).join(" · "),""];
 o.push("*Orden de trabajo "+codigo(x)+"*");if(x.presupuesto?.numero)o.push("Presupuesto "+nro(x.presupuesto));o.push("Estado: "+x.estado);
 for(const [k,t,type] of OTDATA)if(d[k])o.push(t+": "+(type==="date"?d[k].split("-").reverse().join("/"):d[k]));
 if(x.entrega)o.push("Entrega prometida: "+x.entrega.split("-").reverse().join("/"));if(x.responsable)o.push("Responsable: "+x.responsable);
 for(const id in x.items){o.push("","*"+NAMES[id]+"*"+(pr?" — "+gs(sub(x.items[id])):""));for(const i of x.items[id])o.push("• "+nom(i)+(pr?": "+gs(i.p*i.c):""))}
 o.push("");if(pr){if(x.desc)o.push("Descuento: "+gs(x.desc));o.push("*TOTAL: "+gs(total(x))+"*")}if(x.obs)o.push("Instrucciones: "+x.obs);return o.join("\n")}
async function otPdf(x){const txt=otText(x)+"\n\n\nFirma del cliente: ______________________\n\n\nFirma del taller: ______________________";
 download(await pdf(await draw(x,txt)),"orden "+codigo(x)+" "+(x.data.chapa||"").replace(/[^\w -]/g,"")+".pdf")}
const sinCodigo=()=>!ot.numero&&(toast("Primero guardá la orden para que tenga su código."),true);
$("#otPdf").onclick=()=>{if(!sinCodigo())otPdf(ot)};
$("#otSend").onclick=e=>{const n=phone(ot.wa||ot.data.tel||"");
 if(sinCodigo())return e.preventDefault();
 if(n.length<10){e.preventDefault();return toast("Cargá el teléfono completo del cliente.")}
 e.currentTarget.href="https://wa.me/"+n+"?text="+encodeURIComponent(otText(ot))};

let otFallo="";
async function otPersist(){const c=clone(ot);delete c.numero;marcar(c);otFallo="No se pudo guardar la orden. Revisá la conexión.";
 /* orden para otro vehículo, o que ya fue eliminada: se guarda como nueva, sin los pagos de la anterior */
 const nueva=()=>{c.id="o"+Date.now();delete c.pagos;if(plate(saved.find(s=>s.id===c.presupuesto?.id)?.data.chapa)!==plate(c.data.chapa))delete c.presupuesto};
 if(otraChapa(ordenes.find(x=>x.id===c.id),c)){if(!confirmarNuevo("una orden nueva")){otFallo="No se guardó.";return null}nueva()}
 /* descartar pagos de trabajos que ya no están en la orden */
 const vivos=new Set(lineas(c).map(l=>l.k));for(const k in c.pagos)if(!vivos.has(k)&&!c.pagos[k].pagado)delete c.pagos[k];
 const antes=ordenes.find(x=>x.id===c.id)?.pagos||{};for(const k in antes)if(antes[k].pagado)(c.pagos=c.pagos||{})[k]=antes[k];
 const subir=()=>sb.from("ordenes").upsert({taller_id:uid,id:c.id,datos:c,actualizado:new Date().toISOString()});
 let {error}=await subir();
 if(/ELIMINADO/.test(error?.message||"")){ordenes=ordenes.filter(x=>x.id!==c.id);nueva();({error}=await subir())}
 if(error){if(/LIMITE_PLAN/.test(error.message))otFallo="Llegaste al límite mensual de órdenes de tu plan. Escribí al +595 975 635770 para ampliarlo.";return null}
 uso();
 const r=await sb.from("ordenes").select("numero").eq("taller_id",uid).eq("id",c.id).maybeSingle();if(r.data?.numero)c.numero=r.data.numero;
 ordenes=ordenes.filter(x=>x.id!==c.id).concat(c);return c}
$("#otSave").onclick=async e=>{const b=e.target;if(!ot.data.cliente&&!ot.data.chapa)return toast("Cargá al menos el cliente o la chapa.");if(otVacia(ot))return toast("Marcá una pieza o escribí las instrucciones del trabajo.");
 b.disabled=true;const c=await otPersist();b.disabled=false;if(!c)return toast(otFallo);
 ot=freshOT();otDraft();$("#otFrom").value="";otForm();otList();list();plates();
 toast("Orden "+codigo(c)+" guardada")};
$("#otNuevo").onclick=e=>{if(!seguro(e.target,"Nueva orden"))return;ot=freshOT();otDraft();$("#otFrom").value="";otForm()};
function otAbrir(x){ot=clone(x);otDraft();$("#otFrom").value="";otForm();$("#v-ordenes").scrollIntoView()}
$("#otBuscar").oninput=$("#otFiltro").onchange=()=>otList();
function otList(){const box=$("#otSaved");box.replaceChildren();if(!ordenes.length){box.append(el("div","mut","Las órdenes que guardes aparecen acá."));return}
 const f=$("#otBuscar").value.trim().toLowerCase(),est=$("#otFiltro").value,d=f.replace(/^ot-?\s*/,"");
 const found=ordenes.filter(s=>(est==="Todos"||s.estado===est)&&(!f||(/^\d+$/.test(d)?s.numero===Number(d)||plate(s.data.chapa).includes(d):String(s.data.cliente||"").toLowerCase().includes(f)||!!plate(f)&&plate(s.data.chapa).includes(plate(f)))));
 if(!found.length)box.append(el("div","mut","No se encontró ninguna orden."));
 for(const s of found.sort((a,b)=>(b.numero||0)-(a.numero||0))){const p=el("div","part orden "+COLOR[s.estado]),h=el("h3"),a=el("div","acts"),ab=el("button",null,"Abrir"),pd=el("button",null,"PDF"),x=el("button","x","Eliminar"),es=el("select");
  h.append(el("span",null,[codigo(s),s.data.cliente||"Sin nombre",[s.data.marca,s.data.modelo,s.data.chapa].filter(Boolean).join(" ")].filter(Boolean).join(" · ")),el("span","num",gs(total(s))));
  es.append(...ESTADOS.map(e=>el("option",null,e)));es.value=s.estado;pintar(es);es.style.width="auto";es.setAttribute("aria-label","Estado de "+codigo(s));
  es.onchange=async()=>{const n={...s,estado:es.value};marcar(n);const c=clone(n);delete c.numero;const {error}=await sb.from("ordenes").upsert({taller_id:uid,id:s.id,datos:c,actualizado:new Date().toISOString()});if(error){es.value=s.estado;return toast("No se pudo cambiar el estado.")}ordenes=ordenes.map(y=>y.id===s.id?n:y);if(ot.id===s.id){ot.estado=n.estado;ot.terminado=n.terminado;$("#otEstado").value=n.estado;pintar($("#otEstado"));otDraft()}toast(codigo(s)+": "+n.estado);otList()};
  ab.onclick=()=>{if(ot.id===s.id||seguro(ab,"Abrir"))otAbrir(s)};pd.onclick=()=>otPdf(s);
  x.onclick=async()=>{if(!seguroEliminar("la orden "+codigo(s)+" de "+(s.data.cliente||"Sin nombre")+(Object.values(s.pagos||{}).some(p=>p.pagado)?" (también se borran sus pagos registrados)":"")))return;const {error}=await sb.from("ordenes").delete().eq("taller_id",uid).eq("id",s.id);if(error)return toast("No se pudo eliminar. Probá de nuevo.");ordenes=ordenes.filter(y=>y.id!==s.id);if(ot.id===s.id){ot=freshOT();otDraft();otForm()}otList();list()};
  a.append(es,ab,pd,x);p.append(h,el("div","mut",[s.entrega&&"Entrega: "+s.entrega.split("-").reverse().join("/"),s.responsable,s.presupuesto?.numero&&"Presupuesto "+nro(s.presupuesto)].filter(Boolean).join(" · ")),a);box.append(p)}}

/* ---------- personal y pagos ---------- */
function staffList(){$("#pStaff").replaceChildren(...cfg.staff.map((s,ix)=>{const d=el("div","staff"),x=el("button","x","✕");x.type="button";x.setAttribute("aria-label","Quitar "+(s.n||"persona"));
 for(const [k,t,type] of [["n","Nombre","text"],["tel","Teléfono","tel"],["pct","% mano de obra","text"]]){const l=el("label",null,t),i=el("input");i.id="st-"+k+ix;i.type=type;i.value=s[k]||"";if(k==="pct")i.inputMode="numeric";i.oninput=()=>{if(k==="pct"){s.pct=Math.min(100,num(i.value));i.value=s.pct||""}else s[k]=i.value;saveCfg()};l.append(i);d.append(l)}
 x.onclick=()=>{if(!seguroEliminar("a "+(s.n||"esta persona")+" del personal"))return;cfg.staff.splice(ix,1);saveCfg();staffList();pagos()};d.append(x);return d}))}
$("#staffAdd").onclick=()=>{cfg.staff.push({id:"t"+Date.now(),n:"",tel:"",pct:0});saveCfg();staffList();$("#st-n"+(cfg.staff.length-1)).focus()};
/* cada trabajo de la orden, con una clave que no cambia al editar la pieza */
function lineas(x){const out=[],visto={};for(const id in x.items)for(const i of x.items[id]){let k=id+"|"+i.type+"|"+i.n;visto[k]=(visto[k]||0)+1;if(visto[k]>1)k+="|"+visto[k];out.push({k,id,i})}return out}
const sugerido=(s,i)=>s&&s.pct&&i.type==="t"?Math.round(i.p*i.c*s.pct/100):0;
/* se guarda también el nombre: la orden no cambia si después se quita a la persona */
function asignar(k,tec,i){const s=cfg.staff.find(y=>y.id===tec);ot.pagos=ot.pagos||{};if(!s)delete ot.pagos[k];else ot.pagos[k]={tec,nom:s.n,monto:sugerido(s,i)}}
const sumaPagos=x=>lineas(x).reduce((a,l)=>a+(x.pagos?.[l.k]?.monto||0),0);
function otPersonal(){const r=$("#otResp"),nombres=[...new Set(cfg.staff.map(s=>s.n.trim()).filter(Boolean))];if(ot.responsable&&!nombres.includes(ot.responsable))nombres.push(ot.responsable);
 r.replaceChildren(...["",...nombres].map(n=>{const o=el("option",null,n||"Sin asignar");o.value=n;return o}));r.value=ot.responsable||"";
 const box=$("#otPagos"),ls_=lineas(ot);box.replaceChildren();if(!ls_.length)return;
 box.append(el("h3",null,"Quién hace cada trabajo"));
 if(!cfg.staff.some(s=>s.n.trim())){box.append(el("div","mut","Cargá a tu personal en la pestaña Taller para asignar los trabajos."));if(!Object.keys(ot.pagos||{}).length)return}
 box.append(el("div","mut","Solo para el taller: no sale en el PDF ni en WhatsApp."));
 const total_=el("strong","num"),sumar=()=>total_.textContent="A pagar al personal: "+gs(sumaPagos(ot));
 const jefe=cfg.staff.find(s=>s.n.trim()===ot.responsable);
 if(jefe&&ls_.some(l=>!ot.pagos?.[l.k])){const b=el("button",null,"Asignar a "+jefe.n+" los trabajos sin técnico");b.type="button";b.onclick=()=>{for(const l of ls_)if(!ot.pagos?.[l.k])asignar(l.k,jefe.id,l.i);otDraft();otPersonal()};box.append(b)}
 ls_.forEach((l,ix)=>{const p=ot.pagos?.[l.k],d=el("div","pago"),s=el("select"),m=el("input"),quienes=cfg.staff.filter(y=>y.n.trim()).map(y=>[y.id,y.n]);if(p&&!quienes.some(y=>y[0]===p.tec))quienes.push([p.tec,p.nom]);
  d.append(el("span",null,NAMES[l.id]+" · "+l.i.n+" ("+gs(l.i.p*l.i.c)+")"));
  s.id="pgt"+ix;s.setAttribute("aria-label","Técnico para "+l.i.n);s.append(...[["","Sin asignar"],...quienes].map(([v,n])=>{const o=el("option",null,n);o.value=v;return o}));s.value=p?.tec||"";s.disabled=!!p?.pagado;s.onchange=()=>{asignar(l.k,s.value,l.i);otDraft();otPersonal()};
  m.id="pgm"+ix;m.inputMode="numeric";m.placeholder="Pago Gs.";m.setAttribute("aria-label","Pago por "+l.i.n);m.disabled=!p||!!p.pagado;m.value=p?.monto?fmt(p.monto):"";m.oninput=()=>{p.monto=num(m.value);m.value=p.monto?fmt(p.monto):"";otDraft();sumar()};
  d.append(s,m);if(p?.pagado)d.append(el("span","mut","✓ Pagado el "+dmy(p.pagado)+" (se cambia desde Taller)"));box.append(d)});
 sumar();box.append(total_)}
/* fecha en que se terminó: decide en qué período se paga */
const marcar=x=>{if(x.estado==="En taller")delete x.terminado;else x.terminado=x.terminado||today()};
const dmy=v=>v.split("-").reverse().join("/");
/* guarda solo la orden; el número lo mantiene la base */
async function guardarOrden(x){const c=clone(x);delete c.numero;const {error}=await sb.from("ordenes").upsert({taller_id:uid,id:x.id,datos:c,actualizado:new Date().toISOString()});if(error)return false;ordenes=ordenes.map(y=>y.id===x.id?x:y);return true}
/* marca o desmarca trabajos pagados (filas: [{id de orden, clave, texto}]) */
async function liquidar(filas,pagado){let fallo=false;
 for(const id of new Set(filas.map(f=>f.orden))){const x=clone(ordenes.find(y=>y.id===id)),mias=filas.filter(f=>f.orden===id);
  for(const f of mias){const p=x.pagos[f.k];if(pagado){p.pagado=today();p.texto=f.texto}else{delete p.pagado;delete p.texto}}
  if(!await guardarOrden(x)){fallo=true;continue}
  /* si esa orden está abierta en el editor, que no quede con el dato viejo */
  if(ot.id===id){for(const f of mias)if(ot.pagos?.[f.k]){const {pagado,texto}=x.pagos[f.k];Object.assign(ot.pagos[f.k],{pagado,texto});if(!pagado){delete ot.pagos[f.k].pagado;delete ot.pagos[f.k].texto}}otDraft()}}
 toast(fallo?"No se pudo guardar. Revisá la conexión.":pagado?"Marcado como pagado":"Vuelve a pendientes");otList();pagos()}
/* borra el pago de ese trabajo; la orden y el trabajo quedan como estaban */
async function quitarPago(f){const x=clone(ordenes.find(y=>y.id===f.orden));delete x.pagos[f.k];
 if(!await guardarOrden(x)){toast("No se pudo eliminar. Revisá la conexión.");return pagos()}
 if(ot.id===f.orden&&ot.pagos){delete ot.pagos[f.k];otDraft()}toast("Pago eliminado");otList();pagos()}
function pagos(){const box=$("#pgLista"),de=$("#pgDesde"),a=$("#pgHasta"),ver=$("#pgVer").value==="pag";de.value=de.value||today().slice(0,8)+"01";a.value=a.value||today();box.replaceChildren();
 $("#pgL1").hidden=$("#pgL2").hidden=!ver;$("#pgAyuda").textContent=ver?"Trabajos ya liquidados, según el día en que los marcaste como pagados.":"Todo lo que falta pagar de órdenes terminadas o entregadas. Marcá cada trabajo cuando lo liquides.";
 const por=new Map();for(const x of [...ordenes].sort((m,n)=>(m.numero||0)-(n.numero||0))){const ls_=lineas(x);
  for(const [k,p] of Object.entries(x.pagos||{})){if(ver?!(p.pagado&&p.pagado>=de.value&&p.pagado<=a.value):(p.pagado||x.estado==="En taller"))continue;
   const l=ls_.find(y=>y.k===k);if(!l&&!p.pagado)continue;
   const texto=p.pagado&&p.texto||codigo(x)+" · "+[x.data.chapa,NAMES[l.id],l.i.n].filter(Boolean).join(" · ");
   const t=por.get(p.tec)||{nom:cfg.staff.find(s=>s.id===p.tec)?.n||p.nom,total:0,filas:[]};t.total+=p.monto;t.filas.push({orden:x.id,k,texto,monto:p.monto,pagado:p.pagado});por.set(p.tec,t)}}
 if(!por.size)return box.append(el("div","mut",ver?"No hay pagos marcados en estas fechas.":"No hay pagos pendientes."));
 for(const [id,t] of por){const d=el("div","part"),h=el("h3"),acts=el("div","acts"),w=el("a","btn wa","Enviar detalle por WhatsApp"),tel=phone(cfg.staff.find(s=>s.id===id)?.tel||"");h.append(el("span",null,t.nom),el("span","num",gs(t.total)));d.append(h);
  for(const f of t.filas){const r=el("label","check"),c=el("input");c.type="checkbox";c.checked=!!f.pagado;c.setAttribute("aria-label","Pagado: "+f.texto);c.onchange=()=>{c.disabled=true;liquidar([f],c.checked)};r.append(c,el("span",null,f.texto+(f.pagado?" · pagado el "+dmy(f.pagado):"")),el("span","num",gs(f.monto)));
   const fila=el("div","pgFila"),x=el("button","x","Eliminar");x.type="button";x.setAttribute("aria-label","Eliminar "+f.texto);x.onclick=async()=>{if(!seguroEliminar("el pago de "+gs(f.monto)+" a "+t.nom+" ("+f.texto+")"))return;x.disabled=true;await quitarPago(f)};fila.append(r,x);d.append(fila)}
  if(!ver){const b=el("button","pri","Marcar todo como pagado");b.type="button";b.onclick=()=>{if(!b.dataset.ok){b.dataset.ok=1;b.textContent="Tocá otra vez para confirmar "+gs(t.total);return}b.disabled=true;liquidar(t.filas,true)};acts.append(b)}
  w.target="_blank";w.rel="noopener";w.href="https://wa.me/"+(tel.length>=10?tel:"")+"?text="+encodeURIComponent(["*"+(cfg.shop.nombre||"Taller")+"*",(ver?"Pagos a "+t.nom+" del "+dmy(de.value)+" al "+dmy(a.value):"Pendiente de pago a "+t.nom),"",...t.filas.map(f=>"• "+f.texto+": "+gs(f.monto)),"","*TOTAL: "+gs(t.total)+"*"].join("\n"));
  acts.append(w);d.append(acts);box.append(d)}}
$("#pgDesde").onchange=$("#pgHasta").onchange=$("#pgVer").onchange=()=>pagos();

/* pestañas */
const TABS=[["hoja","Presupuesto"],["lista","Guardados"],["ordenes","Órdenes"],["precios","Precios fijos"],["taller","Taller"],["planes","Planes y precios"],["admin","Administrador"]];
function tab(id){for(const [k] of TABS){$("#v-"+k).hidden=k!==id;$("#t-"+k).setAttribute("aria-selected",k===id)}
 /* el dibujo del auto es uno solo: se muda a la pestaña que lo usa */
 vista=id;if(id==="ordenes"){$("#otCols").prepend($("#carCard"));otRender()}else if(id==="taller")pagos();else if(id==="hoja"){$("#v-hoja .cols").prepend($("#carCard"));render()}}
$("#nav").append(...TABS.map(([k,n])=>{const b=el("button",null,n);b.id="t-"+k;b.role="tab";b.hidden=k==="planes";b.onclick=()=>tab(k);return b}));
function all(){header();fields($("#fShop"),SHOP,cfg.shop,saveCfg);planField();venceField();prices();staffList();list();loadForm();otForm();otList()}
tab("hoja");

/* ---------- fotos y logo ---------- */
async function shrink(file,max,quality){const img=await createImageBitmap(file);const k=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement("canvas");c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);return{canvas:c,blob:()=>new Promise(r=>c.toBlob(r,"image/jpeg",quality))}}
async function fotos(){const box=$("#fotos"),paths=q.fotos||[],id=q.id;box.replaceChildren();if(!paths.length||!uid)return;
 const {data,error}=await sb.storage.from("fotos").createSignedUrls(paths,3600);if(error||q.id!==id)return;
 box.replaceChildren(...data.map((f,i)=>{const fig=el("figure"),a=el("a"),im=el("img"),x=el("button","x","Quitar");a.href=f.signedUrl;a.target="_blank";a.rel="noopener";im.src=f.signedUrl;im.alt="Foto "+(i+1);a.append(im);
  x.onclick=async()=>{if(!seguroEliminar("esta foto"))return;const p=paths[i];const era=q.id;q.fotos=q.fotos.filter(y=>y!==p);draft();if(await persist()&&q.id===era){await sb.storage.from("fotos").remove([p])}fotos()};fig.append(a,x);return fig}))}
$("#camBtn").onclick=()=>$("#cam").click();
$("#cam").onchange=$("#foto").onchange=async e=>{const files=[...e.target.files],target=q,owner=uid;e.target.value="";if(!files.length)return;toast("Subiendo fotos…");let fail=0;
 for(const [i,f] of files.entries()){try{const b=await(await shrink(f,1280,.82)).blob();const path=owner+"/"+target.id+"/"+Date.now()+"-"+i+".jpg";const {error}=await sb.storage.from("fotos").upload(path,b,{contentType:"image/jpeg"});if(error)throw error;target.fotos=(target.fotos||[]).concat(path)}catch{fail++}}
 if(q===target){draft();if(!await persist())fail++;fotos()}toast(limite?noGuardo():fail?"Alguna foto no se pudo subir.":"Fotos guardadas")};
$("#logoFile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;try{cfg.logo=(await shrink(f,600,.9)).canvas.toDataURL("image/jpeg",.9);saveCfg()}catch{toast("No se pudo leer esa imagen.")}};
$("#logoDel").onclick=()=>{if(cfg.logo&&!seguroEliminar("el logo de tu taller"))return;delete cfg.logo;saveCfg()};

/* ---------- administrador ---------- */
const CONTACTO=[["contacto","Nombre de contacto"],["telefono","Teléfono","tel"],["direccion","Dirección"],["ruc_factura","RUC de facturación"]];
function campo(id,titulo,valor,tipo){const l=el("label",null,titulo),i=el("input");i.id=id;i.type=tipo||"text";i.value=valor||"";l.append(i);return l}
$("#fNew").lastElementChild.before(...CONTACTO.map(([k,t,tipo])=>campo("n-"+k,t,"",tipo)));
const sinColumnas=e=>e.code==="PGRST204"||e.code==="42703";
const FALTA="Falta un paso en Supabase: ejecutá agregar_datos_talleres.sql y volvé a probar.";
/* formulario para corregir los datos de un taller ya habilitado */
function editar(d,t){const f=el("form","fields"),propia=t.id===uid,acts=el("div","acts"),ok=el("button","pri","Guardar datos"),no=el("button",null,"Cancelar"),err=el("div","err");err.setAttribute("role","alert");no.type="button";no.onclick=()=>talleres();
 const campos=[["nombre","Nombre del taller"],["email","Gmail del taller","email"],...CONTACTO];
 f.append(...campos.map(([k,titulo,tipo])=>{const l=campo("e-"+k+"-"+t.id,titulo,t[k],tipo),i=l.lastElementChild;i.name=k;i.required=k==="nombre"||k==="email";if(k==="email")i.readOnly=propia;return l}));
 acts.style.gridColumn="1/-1";acts.append(ok,no);f.append(acts);
 f.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(campos.map(([k])=>[k,f.elements[k].value.trim()]));v.email=v.email.toLowerCase();if(propia)delete v.email;ok.disabled=true;err.textContent="";
  const {error}=await sb.from("talleres").update(v).eq("id",t.id);ok.disabled=false;
  if(error)return err.textContent=error.code==="23505"?"Ese correo ya está en la lista.":sinColumnas(error)?FALTA:"No se pudo guardar. Probá de nuevo.";
  toast("Datos guardados");talleres()};
 d.replaceChildren(d.firstElementChild,f,err);f.elements.nombre.focus()}
async function talleres(){const box=$("#talleres");const {data,error}=await sb.from("talleres").select("*").order("creado");
 if(error){box.replaceChildren(el("div","err","No se pudo cargar la lista."));return}
 box.replaceChildren(...data.map(t=>{const d=el("div","part"),h=el("h3"),a=el("div","acts");const late=t.vence&&t.vence<today();
  h.append(el("span",null,t.nombre),el("span",null,!t.activo?"Suspendido":late?"Vencido":"Activo"));d.append(h,el("div","mut",t.email));
  for(const [k,titulo] of CONTACTO)if(t[k])d.append(el("div",null,titulo+": "+t[k]));
  const ed=el("button",null,"Editar datos");ed.onclick=()=>editar(d,t);
  if(t.id===uid){a.append(ed);d.append(el("div","mut","Tu cuenta"),a);return d}
  const upd=async v=>{const {error}=await sb.from("talleres").update(v).eq("id",t.id);toast(error?"No se pudo guardar.":"Guardado");talleres()};
  const on=el("button",null,t.activo?"Suspender":"Activar");on.onclick=()=>upd({activo:!t.activo});
  const v=el("input");v.type="date";v.value=t.vence||"";v.id="v"+t.id;v.style.width="auto";v.setAttribute("aria-label","Vencimiento de "+t.nombre);v.onchange=()=>upd({vence:v.value||null});
  const pl=el("select");pl.id="p"+t.id;pl.style.width="auto";pl.setAttribute("aria-label","Plan de "+t.nombre);pl.append(...["A","B","C"].map(k=>{const o=el("option",null,"Plan "+k);o.value=k;return o}));pl.value=t.plan;pl.onchange=()=>upd({plan:pl.value});
  a.append(ed,on,pl,v);d.append(a);return d}))}
$("#fNew").onsubmit=async e=>{e.preventDefault();const msg=$("#nMsg"),btn=e.submitter,form=e.target,email=$("#nEmail").value.trim().toLowerCase(),nombre=$("#nNombre").value.trim();btn.disabled=true;msg.textContent="Autorizando…";
 const extra={};for(const [k] of CONTACTO){const x=$("#n-"+k).value.trim();if(x)extra[k]=x}
 const {error}=await sb.from("talleres").insert({email,nombre,plan:$("#nPlan").value,vence:$("#nVence").value||null,...extra});btn.disabled=false;
 if(error){msg.textContent=error.code==="23505"?"Ese correo ya está en la lista.":sinColumnas(error)?FALTA:"No se pudo autorizar. Probá de nuevo.";return}
 msg.textContent="Taller autorizado. Ya puede entrar con Google usando "+email+".";form.reset();talleres()};

/* ---------- sesión ---------- */
const show=id=>{for(const k of ["login","blocked","mfa","app"])$("#"+k).hidden=k!==id};
function reset(){clearTimeout(cfgT);dirty=false;uid=null;who=null;admin=false;factor=null;vence=null;plan=null;cfg=clone(DEF);q=fresh();saved=[];ot=freshOT();ordenes=[];$("#otFalta").hidden=true;$("#otBuscar").value=$("#otFrom").value=$("#pgDesde").value=$("#pgHasta").value="";$("#pgVer").value="pend";$("#talleres").replaceChildren();$("#nMsg").textContent="";if($("#dlg").open)$("#dlg").close()}
function blocked(m){$("#bMsg").textContent=m;show("blocked")}
/* segundo paso del administrador: código de una app de autenticación (TOTP) */
let factor=null;
async function segundoPaso(){
 const l=await sb.auth.mfa.listFactors();if(l.error)return blocked("No se pudo conectar. Recargá la página.");
 $("#mErr").textContent="";$("#mCode").value="";$("#mQr").hidden=true;
 const listo=l.data.totp[0];
 if(listo)factor=listo.id;
 else{/* primera vez: borrar intentos sin terminar y mostrar un código QR nuevo */
  for(const f of l.data.all)if(f.status!=="verified")await sb.auth.mfa.unenroll({factorId:f.id});
  const e=await sb.auth.mfa.enroll({factorType:"totp",friendlyName:"Administrador Car Crash"});
  if(e.error)return blocked("No se pudo activar la verificación en dos pasos. Revisá en Supabase que esté habilitada (Authentication > Multi-Factor) y recargá.");
  factor=e.data.id;$("#mImg").src=e.data.totp.qr_code;$("#mKey").textContent=e.data.totp.secret;$("#mQr").hidden=false}
 show("mfa");$("#mCode").focus()}
$("#fMfa").onsubmit=async e=>{e.preventDefault();const b=e.submitter,code=$("#mCode").value.replace(/\D/g,"");if(code.length!==6)return $("#mErr").textContent="El código tiene 6 números.";b.disabled=true;
 const {error}=await sb.auth.mfa.challengeAndVerify({factorId:factor,code});b.disabled=false;
 if(error){$("#mErr").textContent="Código incorrecto o vencido. Probá con el que muestra ahora la app.";$("#mCode").select();return}
 location.reload()};
async function start(session){
 if(!session){reset();show("login");return}
 if(session.user.id===who&&uid)return;
 if(session.user.id===who&&factor)return;
 reset();who=session.user.id;const email=String(session.user.email||"").toLowerCase();
 if(email===ADMIN){const n=await sb.auth.mfa.getAuthenticatorAssuranceLevel();if(n.error)return blocked("No se pudo conectar. Recargá la página.");if(n.data.currentLevel!=="aal2")return segundoPaso()}
 const [a,t]=await Promise.all([sb.rpc("es_admin"),sb.from("talleres").select("*").eq("email",email).maybeSingle()]);
 if(a.error||t.error)return blocked("No se pudo conectar. Recargá la página.");
 const row=t.data;
 if(!row)return blocked("La cuenta "+email+" no está autorizada. Comunicate con el administrador.");
 if(!row.activo||(row.vence&&row.vence<today()))return blocked("Tu acceso está suspendido o vencido. Comunicate con el administrador.");
 const id=row.id;
 const p=await sb.from("presupuestos").select("datos,numero").eq("taller_id",id);
 if(p.error)return blocked("No se pudieron cargar tus datos. Recargá la página.");
 const w=await sb.from("ordenes").select("datos,numero").eq("taller_id",id);
 uid=id;admin=a.data===true;vence=row.vence||null;plan=row.plan||null;
 cfg=Object.assign(clone(DEF),row.config||{});if(!cfg.shop.nombre)cfg.shop.nombre=row.nombre;
 saved=p.data.map(x=>migrar({...x.datos,numero:x.numero}));q=migrar(ls.get("draft:"+uid))||fresh();
 /* si todavía no se creó la tabla de órdenes, el resto de la app sigue funcionando */
 ordenes=w.error?[]:w.data.map(x=>migrar(conEstado({...x.datos,numero:x.numero})));ot=migrar(conEstado(ls.get("ot:"+uid)||freshOT()));$("#otFalta").hidden=!w.error;
 $("#t-admin").hidden=!admin;tab("hoja");all();$("#sync").textContent="";show("app");uso();if(admin){talleres();preciosAdmin()}}
async function logout(){await flush();if(uid){ls.del("draft:"+uid);ls.del("ot:"+uid)}await sb.auth.signOut({scope:"local"})}
$("#out").onclick=$("#bOut").onclick=$("#mOut").onclick=logout;
window.addEventListener("beforeunload",e=>{if(dirty){flush();e.preventDefault()}});

function demo(){
 if(window.supabase&&/\.supabase\.co\/?$/.test(CONFIG.url))cargarPrecios(supabase.createClient(CONFIG.url,CONFIG.key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}}));
 cfg.shop={nombre:"Taller de ejemplo",tel:"0981 000 000",dir:"Encarnación"};
 q={id:"demo",numero:1,data:{fecha:today(),cliente:"Cliente de ejemplo",tel:"0981 000 000",marca:"Toyota",modelo:"Corolla",anio:"2018",chapa:"ABC 123",color:"Rojo"},items:{capo:[{type:"t",n:"Chapería (enderezado)",p:250000,c:1},{type:"t",n:"Pintura completa del panel",p:450000,c:1}],acc:[{type:"a",n:"Paragolpes nuevo",p:1200000,c:1}]},desc:0,obs:""};
 admin=false;all();
 $("#t-admin").hidden=$("#t-lista").hidden=true;$("#t-planes").hidden=$("#demoBar").hidden=false;
 document.querySelectorAll("#fData input,#wa,#v-precios input,#v-precios button,#v-taller input,#v-taller button,#save,#aOrden,#copy,#png,#pdf,#pdfSend,#nuevo,#foto,#camBtn,#oData input,#otSave,#otPdf,#otNuevo,#otFrom,#staffAdd,#pgVer,#pgDesde,#pgHasta").forEach(e=>e.disabled=true);
 $("#otSend").removeAttribute("href");$("#otSend").onclick=()=>toast("En la demostración no se envían órdenes.");
 const s=$("#send");s.removeAttribute("href");s.style.opacity=".6";s.onclick=()=>toast("En la demostración no se envían presupuestos.");
 $("#verPlanes").onclick=()=>{tab("planes");$("#nav").scrollIntoView()};
 $("#out").textContent="Salir de la demo";$("#out").onclick=()=>location.href=location.pathname;
 show("app")}
if(DEMO)demo();
else if(!window.supabase||!/\.supabase\.co\/?$/.test(CONFIG.url)||/PEGAR/.test(CONFIG.key)){show("login");$("#lErr").textContent="Falta configurar la conexión en config.js (ver LEEME)."}
else{
 sb=supabase.createClient(CONFIG.url,CONFIG.key);
 cargarPrecios(sb);
 $("#google").onclick=async()=>{$("#lErr").textContent="";const {error}=await sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+"/",queryParams:{prompt:"select_account"}}});if(error)$("#lErr").textContent="No se pudo ingresar. Probá de nuevo."};
 if(/error_description=/.test(location.hash+location.search))$("#lErr").textContent="No se pudo ingresar con Google. Probá de nuevo.";
 /* setTimeout: no llamar a Supabase dentro del propio aviso de sesión */
 sb.auth.onAuthStateChange((_,s)=>setTimeout(()=>start(s),0));
}
