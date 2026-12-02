/* eZBai — Vanilla JavaScript PWA. No React or build step. */
(() => {
"use strict";
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const STORE = "ezbai_vanilla_v1";
const LANGS = {
 en:{shop:"Shop",rides:"Book a Ride",help:"Help & Bills",orders:"My Orders",account:"Account",bag:"Bag",welcome:"Welcome to eZBai",sub:"Online Order",signin:"Sign in",register:"Register / Get ID",buyer:"Buyer",supplier:"Supplier",admin:"Admin",name:"Full name",contact:"Cellphone or Messenger",pin:"Secret PIN / Password",city:"City",subdivision:"Subdivision",search:"Search products and services…",all:"All Items",consumables:"Food & Home",services:"Services",add:"Choose",coming:"Coming Soon",out:"Out of Stock",sold:"Supplier",empty:"Your bag is empty",checkout:"Proceed to Checkout",total:"Total",delivery:"Delivery fee",submit:"Submit Order",cash:"Cash",exact:"Cash — Exact Amount",change:"Cash — Need Change",gcash:"GCash",amount:"Cash given",reference:"GCash reference number",phase:"Phase",block:"Block",lot:"Lot",landmark:"Landmark / instructions",newOrder:"New Order",approve:"Approve",available:"Available",unavailable:"Not Available",soon:"Coming Soon",stock:"Out of Stock",save:"Save",cancel:"Cancel",quantity:"Quantity",variation:"Choose size, weight, part or pack",history:"Order History",status:"Status",ride:"Ride Booking",vehicle:"Vehicle type",pickup:"Pickup location",destination:"Destination",date:"Pickup time",passengers:"Passengers",cargo:"Cargo / notes",request:"Send Request",bill:"Bill Payment Assistance",billAmount:"Bill amount",due:"Due date",fee:"Convenience fee",message:"Message",subject:"Subject",send:"Send",listings:"My Listings",newProduct:"Add Product",ordersToPack:"Orders to Pack",catalog:"Catalog Approval",directory:"Directory",alerts:"Alerts",logout:"Log out",role:"Account type",price:"Price",stockQty:"Stock",category:"Category",unit:"Unit",description:"Description",productName:"Product name",options:"Options / variations",deliveryNote:"Admin coordinates collection and delivery. Suppliers prepare approved orders.",success:"Request submitted to eZBai Admin.",pending:"Waiting Approval",completed:"Completed",language:"Language",continue:"Continue Shopping",remove:"Remove",subtotal:"Subtotal",loginError:"Incorrect sign-in details.",demo:"Demo accounts",noRecords:"No records yet.",confirm:"Confirm",newInquiry:"New Inquiry",notifications:"Admin Alerts"},
 tl:{shop:"Mamili",rides:"Mag-book ng Sakay",help:"Tulong at Bayarin",orders:"Aking Order",account:"Account",bag:"Bag",welcome:"Maligayang pagdating sa eZBai",sub:"Online Order",signin:"Mag-sign in",register:"Magparehistro / Kumuha ng ID",buyer:"Mamimili",supplier:"Supplier",admin:"Admin",name:"Buong pangalan",contact:"Cellphone o Messenger",pin:"Secret PIN / Password",city:"Lungsod",subdivision:"Subdivision",search:"Maghanap ng produkto at serbisyo…",all:"Lahat",consumables:"Pagkain at Bahay",services:"Serbisyo",add:"Piliin",coming:"Paparating",out:"Ubos na",sold:"Supplier",empty:"Walang laman ang bag",checkout:"Magpatuloy sa Checkout",total:"Kabuuan",delivery:"Delivery fee",submit:"Isumite ang Order",cash:"Cash",exact:"Cash — Sakto",change:"Cash — May Sukli",gcash:"GCash",amount:"Ibinayad na cash",reference:"GCash reference number",phase:"Phase",block:"Block",lot:"Lot",landmark:"Palatandaan / tagubilin",newOrder:"Bagong Order",approve:"Aprubahan",available:"Available",unavailable:"Hindi Available",soon:"Paparating",stock:"Ubos na",save:"I-save",cancel:"Kanselahin",quantity:"Dami",variation:"Pumili ng laki, timbang, parte o pack",history:"Kasaysayan ng Order",status:"Status",ride:"Booking ng Sakay",vehicle:"Uri ng sasakyan",pickup:"Sasakyan sa",destination:"Pupuntahan",date:"Oras ng sakay",passengers:"Pasahero",cargo:"Karga / tala",request:"Ipadala",bill:"Tulong sa Pagbayad ng Bill",billAmount:"Halaga ng bill",due:"Due date",fee:"Convenience fee",message:"Mensahe",subject:"Paksa",send:"Ipadala",listings:"Aking Listings",newProduct:"Magdagdag ng Produkto",ordersToPack:"Order na Ihahanda",catalog:"Pag-apruba ng Catalog",directory:"Directory",alerts:"Alerts",logout:"Mag-log out",role:"Uri ng account",price:"Presyo",stockQty:"Stock",category:"Kategorya",unit:"Unit",description:"Paglalarawan",productName:"Pangalan ng produkto",options:"Mga variation",deliveryNote:"Ang Admin ang mag-aayos ng koleksyon at delivery. Ihanda ng supplier ang order.",success:"Naipadala ang request sa eZBai Admin.",pending:"Naghihintay ng Approval",completed:"Tapos na",language:"Wika",continue:"Magpatuloy Mamili",remove:"Alisin",subtotal:"Subtotal",loginError:"Mali ang sign-in details.",demo:"Demo accounts",noRecords:"Wala pang record.",confirm:"Kumpirmahin",newInquiry:"Bagong Tanong",notifications:"Admin Alerts"},
 ceb:{shop:"Palit",rides:"Book og Sakay",help:"Tabang ug Bills",orders:"Akong Orders",account:"Account",bag:"Bag",welcome:"Maayong pag-abot sa eZBai",sub:"Online Order",signin:"Sign in",register:"Register / Kuhaa ang ID",buyer:"Mamamalit",supplier:"Supplier",admin:"Admin",name:"Tibuok nga ngalan",contact:"Cellphone o Messenger",pin:"Secret PIN / Password",city:"Dakbayan",subdivision:"Subdivision",search:"Pangita og produkto ug serbisyo…",all:"Tanan",consumables:"Pagkaon ug Balay",services:"Serbisyo",add:"Pilia",coming:"Moabot Pa",out:"Walay Stock",sold:"Supplier",empty:"Walay sulod ang bag",checkout:"Padayon sa Checkout",total:"Kinatibuk-an",delivery:"Delivery fee",submit:"Ipadala ang Order",cash:"Cash",exact:"Cash — Sakto",change:"Cash — Naay Sukli",gcash:"GCash",amount:"Gihatag nga cash",reference:"GCash reference number",phase:"Phase",block:"Block",lot:"Lot",landmark:"Landmark / pahimangno",newOrder:"Bag-ong Order",approve:"Aprubahan",available:"Available",unavailable:"Dili Available",soon:"Moabot Pa",stock:"Walay Stock",save:"I-save",cancel:"Kanselahon",quantity:"Kadaghanon",variation:"Pilia ang size, timbang, parte o pack",history:"Kasaysayan sa Order",status:"Status",ride:"Booking og Sakay",vehicle:"Klase sa sakyanan",pickup:"Sundoon sa",destination:"Adtoan",date:"Oras sa pagsundo",passengers:"Pasahero",cargo:"Karga / pahimangno",request:"Ipadala ang Request",bill:"Tabang sa Bayranan",billAmount:"Kantidad sa bill",due:"Due date",fee:"Convenience fee",message:"Mensahe",subject:"Subject",send:"Ipadala",listings:"Akong Listings",newProduct:"Dugang Produkto",ordersToPack:"Mga Order nga Andamon",catalog:"Catalog Approval",directory:"Directory",alerts:"Alerts",logout:"Log out",role:"Klase sa account",price:"Presyo",stockQty:"Stock",category:"Kategorya",unit:"Unit",description:"Deskripsyon",productName:"Ngalan sa produkto",options:"Mga variation",deliveryNote:"Ang Admin maoy mo-coordinate sa collection ug delivery. Andamon sa supplier ang order.",success:"Naipadala ang request sa eZBai Admin.",pending:"Naghulat sa Approval",completed:"Nahuman",language:"Pinulongan",continue:"Padayon Pam palit",remove:"Tangtanga",subtotal:"Subtotal",confirm:"Kumpirmaha",noRecords:"Wala pay record.",notifications:"Admin Alerts"}
};
const seedUsers = [
 {id:"EZC-000001",role:"Buyer",name:"Maria Clara Santos",contact:"0917-452-8810",pin:"1234",city:"Butuan City",subdivision:"Lumina – Taguibo",phase:"2",block:"14",lot:"8"},
 {id:"EZC-000002",role:"Buyer",name:"Juanito Reyes",contact:"m.me/juanito.reyes",pin:"1234",city:"Butuan City",subdivision:"Lumina – Taguibo",phase:"1",block:"5",lot:"19"},
 {id:"EZS-000001",role:"Supplier",name:"Taguibo Fresh Farm & Mart",contact:"0918-774-1120",pin:"1234",city:"Butuan City",subdivision:"Lumina – Taguibo"},
 {id:"EZS-000002",role:"Supplier",name:"Butuan Bay Catch & Meats",contact:"m.me/butuanbay.meats",pin:"1234",city:"Butuan City",subdivision:"Lumina – Taguibo"},
 {id:"EZA-000001",role:"Admin",name:"eZBai Community Admin",contact:"0917-888-2026",pin:"admin2026",city:"Butuan City",subdivision:"Lumina – Taguibo"}
];
const seedProducts = [
 ["PROD-01","EZS-000001","Taguibo Fresh Farm & Mart","🥚","Fresh Farm Eggs","Sariwang Itlog","Lab-as nga Itlog","Food & Home","Tray",false,[["Medium – Half Tray (15 pcs)",115,24],["Medium – Full Tray (30 pcs)",220,18],["Large – Full Tray (30 pcs)",245,12],["XL – Full Tray (30 pcs)",270,0]]],
 ["PROD-02","EZS-000001","Taguibo Fresh Farm & Mart","🌾","Dinorado Rice","Bigas na Dinorado","Bug-as nga Dinorado","Food & Home","Pack",false,[["2 kg Pack",116,40],["5 kg Sack",285,25],["10 kg Sack",560,15],["25 kg Sack",1375,8]]],
 ["PROD-03","EZS-000002","Butuan Bay Catch & Meats","🐟","Fresh Yellowfin Tuna","Sariwang Tambakol","Lab-as nga Bariles","Food & Home","Kg",true,[["Body Steak Cut (~1 kg est.)",340,10],["Head & Belly Sinigang Cut",260,8],["Tulingan Whole (~1 kg est.)",210,14]]],
 ["PROD-04","EZS-000002","Butuan Bay Catch & Meats","🥩","Fresh Pork Cuts","Sariwang Karne ng Baboy","Lab-as nga Karne sa Baboy","Food & Home","Kg",true,[["Pork Belly / Liempo (~1 kg)",365,12],["Pork Chops (~1 kg)",340,9],["Ground Pork (~500g)",175,15]]],
 ["PROD-05","EZS-000002","Butuan Bay Catch & Meats","🍗","Dressed Chicken","Sariwang Manok","Lab-as nga Manok","Food & Home","Kg / Whole",true,[["Whole Dressed (~1.3 kg)",255,11],["Chicken Breast Fillet (~1 kg)",240,7],["Drumsticks & Thighs (~1 kg)",225,10]]],
 ["PROD-06","EZS-000001","Taguibo Fresh Farm & Mart","💧","Purified Drinking Water","Purified na Inuming Tubig","Purified nga Tubig","Food & Home","5-Gallon Jug",false,[["5-Gallon Refill (Swap Jug)",35,50],["New Slim Jug + Water",185,12]]],
 ["PROD-07","EZS-000001","Taguibo Fresh Farm & Mart","🍯","Wild Forest Honey","Pulot-Pukyutan","Dugos","Food & Home","Bottle",false,[["350 ml Bottle",180,16],["700 ml Bottle",330,8]]],
 ["PROD-08","EZS-000001","Taguibo Fresh Farm & Mart","🧼","Liquid Detergent Refill","Sabon Panlaba","Liquid Detergent","Food & Home","Liter",false,[["1 Liter",75,30],["2 Liters",145,20]]],
 ["PROD-09","EZS-000001","Taguibo Fresh Farm & Mart","🧴","Dishwashing Liquid","Dishwashing Liquid","Sabon Panghugas","Food & Home","Liter",false,[["500 ml",45,30],["1 Liter",85,20]]]
].map(([id,supplierId,supplierName,emoji,en,tl,ceb,category,unit,isVariableWeight,vars])=>({id,supplierId,supplierName,city:"Butuan City",subdivision:"Lumina – Taguibo",emoji,name:{en,tl,ceb},category,unit,isVariableWeight,approvalStatus:"Approved",description:{en:"Locally supplied community product.",tl:"Produktong galing sa lokal na supplier.",ceb:"Produkto gikan sa lokal nga supplier."},variations:vars.map((v,i)=>({id:id+"-V"+i,label:v[0],price:v[1],stock:v[2],status:v[2]?"Available":"Out of Stock",isVariableWeight}))}));
const initial = () => {
 try { const s=JSON.parse(localStorage.getItem(STORE)||"null"); if(s) return {...s}; } catch(e){}
 return {lang:"en",users:seedUsers,products:seedProducts,orders:[],bookings:[],requests:[],notifications:[],currentUserId:null,bag:[],city:"Butuan City",subdivision:"Lumina – Taguibo"};
};
let db=initial(), view="shop", selectedProduct=null, selectedVariation=null, modal=null, toastTimer;
const save=()=>localStorage.setItem(STORE,JSON.stringify(db));
const user=()=>db.users.find(u=>u.id===db.currentUserId)||null;
const t=(key)=>LANGS[db.lang]?.[key]||LANGS.en[key]||key;
const money=n=>"₱"+Number(n||0).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2});
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const localized=(obj)=>typeof obj==="object"?(obj[db.lang]||obj.en||""):obj;
const toast=msg=>{let el=$("#toast");if(!el){el=document.createElement("div");el.id="toast";el.className="toast";document.body.append(el)}el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2600)};
const id=(prefix)=>prefix+"-"+Date.now().toString(36).toUpperCase();
const notify=(event,detail,target)=>{db.notifications.unshift({id:id("NTF"),event,detail,time:new Date().toLocaleString(),read:false,target});save()};
const products=()=>db.products.filter(p=>p.city===db.city&&p.subdivision===db.subdivision&&["Approved","Coming Soon"].includes(p.approvalStatus));
const bagTotal=()=>db.bag.reduce((s,x)=>s+x.price*x.qty,0);
const bagCount=()=>db.bag.reduce((s,x)=>s+x.qty,0);
const productName=p=>localized(p.name);
function render(){
 if(!user()){renderLogin();return}
 const u=user();
 $("#app").innerHTML=`<main class="shell">
  <header class="topbar"><div class="brand"><div class="brand-mark">e</div><div><strong>eZBai</strong><small>Lumina – Taguibo</small></div></div>
  <div class="top-actions"><button class="icon-btn" data-action="language">🌐 ${db.lang.toUpperCase()}</button><button class="icon-btn" data-action="bag">🛍 ${bagCount()}</button></div></header>
  <div class="content">${renderLocation()}${renderPage()}</div>${renderNav()}
 </main>${modal?renderModal():''}`;
}
function renderLogin(){
 $("#app").innerHTML=`<main class="login-wrap"><section class="login-card"><div class="brand"><div class="brand-mark">e</div><div><strong>eZBai</strong><small>ONLINE ORDER · LUMINA – TAGUIBO</small></div></div>
 <h1>${t("welcome")}</h1><p class="muted">${t("sub")} · Community marketplace and services</p>
 <div class="tabs"><button class="tab active" data-action="login-tab">${t("signin")}</button><button class="tab" data-action="register-tab">${t("register")}</button></div>
 <form id="loginForm"><div class="field"><label>${t("contact")} / Unique ID</label><input name="identifier" required placeholder="EZC-000001 or cellphone"></div><div class="field"><label>${t("pin")}</label><input name="pin" type="password" required></div><button class="btn full">${t("signin")}</button></form>
 <div class="divider"></div><div class="field"><label>${t("language")}</label><select id="loginLang"><option value="en">English</option><option value="tl">Tagalog</option><option value="ceb">Bisaya</option></select></div>
 <div class="demo"><b>${t("demo")}</b><br>Buyer: EZC-000001 / 1234<br>Supplier: EZS-000001 / 1234<br>Admin: EZA-000001 / admin2026<br><small>Demo only — do not use these PINs in production.</small></div>
 <button class="btn secondary full" style="margin-top:12px" data-action="show-register">${t("register")}</button></section></main>`;
 $("#loginLang").value=db.lang;
}

function renderLocation() {
  const cities = {
    "Butuan City": [
      "Lumina – Taguibo",
      "Camella Homes – Villa Kananga",
      "Polys – Libertad"
    ],
    "Cabadbaran City": [
      "Poblacion 1",
      "Tolosa Highlands"
    ]
  };

  const city = cities[db.city] ? db.city : "Butuan City";
  const subdivisions = cities[city];

  // Make sure the selected subdivision belongs to the selected city.
  if (!subdivisions.includes(db.subdivision)) {
    db.subdivision = subdivisions[0];
  }

  return `
    <div class="location-grid">
      <div class="field">
        <label>${t("city")}</label>
        <select id="city">
          ${Object.keys(cities).map(c => `
            <option value="${esc(c)}" ${c === city ? "selected" : ""}>
              ${esc(c)}
            </option>
          `).join("")}
        </select>
      </div>

      <div class="field">
        <label>${t("subdivision")}</label>
        <select id="subdivision">
          ${subdivisions.map(x => `
            <option value="${esc(x)}" ${x === db.subdivision ? "selected" : ""}>
              ${esc(x)}
            </option>
          `).join("")}
        </select>
      </div>
    </div>
  `;
}

function renderNav(){let items=user().role==="Admin"?[["orders","📦",t("orders")],["catalog","🛍",t("catalog")],["services","🛺",t("help")],["users","👥",t("directory")],["alerts","🔔",t("alerts")]]:user().role==="Supplier"?[["dashboard","⌂","Home"],["listings","📦",t("listings")],["assigned","📋",t("ordersToPack")]]:[["shop","⌕",t("shop")],["rides","🛺",t("rides")],["help","☷",t("help")],["orders","▤",t("orders")],["account","♙",t("account")]];return `<nav class="bottom-nav">${items.map(([v,ic,l])=>`<button class="nav-item ${view===v?"active":""}" data-view="${v}"><span>${ic}</span>${l}</button>`).join("")}</nav>`}
function renderPage(){if(user().role==="Admin")return renderAdmin();if(user().role==="Supplier")return renderSupplier();switch(view){case"rides":return renderRides();case"help":return renderHelp();case"orders":return renderOrders();case"account":return renderAccount();default:return renderShop()}}
function renderShop(){let q=(window.shopQuery||"").toLowerCase(),cat=window.shopCat||"All";let list=products().filter(p=>(cat==="All"||p.category===cat)&&[productName(p),p.supplierName,p.description.en].join(" ").toLowerCase().includes(q));return `<section class="hero"><h2>Order from your community.</h2><p>One combined shopping bag from suppliers in your selected subdivision. eZBai Admin coordinates collection, delivery and COD payment.</p></section>
 <div class="field"><input id="search" placeholder="${t("search")}" value="${esc(window.shopQuery||"")}"></div><div class="tabs">${["All","Food & Home","Services"].map(c=>`<button class="tab ${(cat===c)?"active":""}" data-cat="${c}">${c==="All"?t("all"):c==="Food & Home"?t("consumables"):t("services")}</button>`).join("")}</div>
 <div class="section-head"><h3>${t("shop")}</h3><span class="muted tiny">${list.length} items</span></div><div class="products">${list.map(p=>`<article class="product"><div class="product-art">${p.mainPhotoUrl?`<img src="${esc(p.mainPhotoUrl)}">`:p.emoji}</div><div class="product-body"><h4>${esc(productName(p))}</h4><p>${esc(p.supplierName)}</p><div class="price">${t("price")} ${money(Math.min(...p.variations.map(v=>v.price)))}</div><div class="product-actions"><span class="pill">${p.variations.some(v=>v.stock>0)?t("available"):t("out")}</span><button class="btn small" data-product="${p.id}" ${p.approvalStatus==="Coming Soon"?"disabled":""}>${p.approvalStatus==="Coming Soon"?t("coming"):t("add")}</button></div></div></article>`).join("")||`<div class="empty"><b>No products listed here yet.</b>Choose another subdivision or check again later.</div>`}</div>`}
function renderRides(){return `<div class="section-head"><h3>${t("ride")}</h3></div><div class="hero"><p>Book a bao-bao or tricycle. Your request will be sent to eZBai Admin for coordination.</p></div><form id="rideForm"><div class="field"><label>${t("vehicle")}</label><select name="vehicle"><option>Bao-Bao (Electric / Bajaj)</option><option>Tricycle</option></select></div><div class="field"><label>${t("pickup")}</label><input name="pickup" required value="${esc(user().subdivision)}"></div><div class="field"><label>${t("destination")}</label><input name="destination" required></div><div class="grid2"><div class="field"><label>${t("date")}</label><input name="date" type="datetime-local" required></div><div class="field"><label>${t("passengers")}</label><input name="passengers" type="number" min="1" max="8" value="1"></div></div><div class="field"><label>${t("cargo")}</label><textarea name="cargo"></textarea></div><button class="btn full">${t("request")}</button></form>`}
function renderHelp(){return `<div class="section-head"><h3>${t("help")}</h3></div><div class="tabs"><button class="tab active">Water / Utility Bill</button><button class="tab">Inquiry</button></div><div class="hero"><p>Send a bill-payment or community service request. Admin will confirm the amount and ₱50 convenience fee before processing.</p></div><form id="helpForm"><div class="field"><label>Request type</label><select name="type"><option>Water Bill Payment Assistance</option><option>Electricity Bill Payment Assistance</option><option>Water Refill Pickup & Delivery</option><option>Other Community Errand</option></select></div><div class="grid2"><div class="field"><label>${t("phase")}</label><input name="phase" required value="${esc(user().phase||"")}"></div><div class="field"><label>${t("block")}</label><input name="block" required value="${esc(user().block||"")}"></div></div><div class="field"><label>${t("lot")}</label><input name="lot" required value="${esc(user().lot||"")}"></div><div class="grid2"><div class="field"><label>${t("billAmount")}</label><input name="amount" type="number" min="0" step=".01"></div><div class="field"><label>${t("due")}</label><input name="due" type="date"></div></div><div class="field"><label>${t("message")}</label><textarea name="notes"></textarea></div><button class="btn full">${t("request")}</button></form>`}
function renderOrders(){let list=db.orders.filter(o=>o.customerId===user().id);return `<div class="section-head"><h3>${t("history")}</h3></div>${list.map(o=>`<div class="card"><div class="row"><b>${o.id}</b><span class="pill">${esc(o.status)}</span></div><p class="muted tiny">${new Date(o.createdAt).toLocaleString()}</p>${o.items.map(i=>`<div class="summary-line"><span>${i.qty} × ${esc(i.name)} · ${esc(i.variant)}</span><b>${money(i.price*i.qty)}</b></div>`).join("")}<div class="divider"></div><div class="row"><b>${t("total")}</b><b class="total">${money(o.total)}</b></div></div>`).join("")||`<div class="empty"><b>${t("noRecords")}</b>${t("history")}</div>`}`}
function renderAccount(){return `<div class="section-head"><h3>${t("account")}</h3></div><div class="card"><b>${esc(user().name)}</b><p class="muted">${esc(user().id)} · ${esc(user().role)}</p><p>${esc(user().contact)}</p><p>${esc(user().phase||"")} ${esc(user().block||"")} ${esc(user().lot||"")}</p><button class="btn danger full" data-action="logout">${t("logout")}</button></div><div class="field"><label>${t("language")}</label><select id="language"><option value="en">English</option><option value="tl">Tagalog</option><option value="ceb">Bisaya</option></select></div>`}
function renderSupplier(){
 const s=user();
 if(view==="assigned"){
  const list=db.orders.filter(o=>o.items.some(i=>i.supplierId===s.id));
  return `<h3>${t("ordersToPack")}</h3><div class="hero"><p>${t("deliveryNote")}</p></div>${list.map(o=>`<div class="card"><b>${esc(o.id)}</b><p>${esc(o.customerName)} · ${esc(o.address)}</p>${o.items.filter(i=>i.supplierId===s.id).map(i=>`<p>${i.qty} × ${esc(i.name)} (${esc(i.variant)})</p>`).join("")}<span class="pill">${esc(o.status)}</span></div>`).join("")||`<div class="empty">${t("noRecords")}</div>`}`;
 }
 if(view==="listings"){
  return `<div class="section-head"><h3>${t("listings")}</h3><button class="btn small" data-action="new-product">＋ ${t("newProduct")}</button></div>${db.products.filter(p=>p.supplierId===s.id).map(p=>`<div class="card row"><div><b>${esc(productName(p))}</b><p class="muted tiny">${p.variations.length} options · ${esc(p.approvalStatus)}</p></div><span class="pill">${esc(p.variations[0]?.status||"")}</span></div>`).join("")}`;
 }
 return `<div class="hero"><h2>Supplier Home</h2><p>${esc(s.name)} · ${esc(s.id)}<br>${t("deliveryNote")}</p></div><div class="grid2"><div class="card"><b>${db.products.filter(p=>p.supplierId===s.id).length}</b><p class="muted tiny">${t("listings")}</p></div><div class="card"><b>${db.orders.filter(o=>o.items.some(i=>i.supplierId===s.id)).length}</b><p class="muted tiny">${t("ordersToPack")}</p></div></div><button class="btn full" data-view="listings">${t("listings")}</button>`;
}
function renderAdmin(){
 if(view==="catalog"){
  return `<h3>${t("catalog")}</h3>${db.products.map(p=>`<div class="card"><div class="row"><b>${esc(productName(p))}</b><span class="pill ${p.approvalStatus==="Pending Approval"?"amber":""}">${esc(p.approvalStatus)}</span></div><p class="muted tiny">${esc(p.supplierName)} · ${esc(p.subdivision)}</p><div class="row"><button class="btn small" data-product-status="${p.id}|Approved">${t("approve")}</button><button class="btn secondary small" data-product-status="${p.id}|Coming Soon">${t("soon")}</button><button class="btn danger small" data-product-status="${p.id}|Not Available">${t("unavailable")}</button></div></div>`).join("")}`;
 }
 if(view==="services"){
  const list=db.bookings.concat(db.requests);
  return `<h3>${t("help")} / Bookings</h3>${list.map(x=>`<div class="card"><b>${esc(x.type||"Ride Booking")}</b><p>${esc(x.customerName)} · ${esc(x.detail||x.destination||"")}</p><small class="muted">${esc(x.id)} · ${esc(x.status||"New")}</small></div>`).join("")||`<div class="empty">${t("noRecords")}</div>`}`;
 }
 if(view==="users")return `<h3>${t("directory")}</h3>${db.users.map(u=>`<div class="card row"><div><b>${esc(u.name)}</b><p class="muted tiny">${u.id} · ${u.role}</p></div><small>${esc(u.contact)}</small></div>`).join("")}`;
 if(view==="alerts")return `<h3>${t("notifications")}</h3>${db.notifications.map(n=>`<div class="card"><b>${esc(n.event)}</b><p>${esc(n.detail)}</p><small class="muted">${esc(n.time)}</small></div>`).join("")||`<div class="empty">${t("noRecords")}</div>`}`;
 return `<h3>${t("orders")}</h3>${db.orders.map(o=>`<div class="card"><div class="row"><b>${esc(o.id)}</b><b class="total">${money(o.total)}</b></div><p>${esc(o.customerName)} · ${esc(o.address)}</p><div class="row"><small>${esc(o.paymentMethod)}</small><select class="status-select" data-order-status="${o.id}">${["New","Confirmed","Preparing","Ready for Collection","Out for Delivery","Delivered","Payment Collected","Completed"].map(st=>`<option ${st===o.status?"selected":""}>${st}</option>`).join("")}</select></div><p class="muted tiny">${o.items.length} items · ${new Date(o.createdAt).toLocaleString()}</p></div>`).join("")||`<div class="empty">${t("noRecords")}</div>`}`;
}
function renderModal(){if(modal==="bag")return `<div class="modal-backdrop" data-close><section class="modal"><div class="row"><h3>${t("bag")}</h3><button class="icon-btn" data-action="close">✕</button></div>${db.bag.map((i,n)=>`<div class="card"><div class="row"><b>${esc(i.name)}</b><button class="btn danger small" data-remove="${n}">×</button></div><p class="muted tiny">${esc(i.variant)} · ${money(i.price)}</p><div class="row"><div class="quantity"><button data-qty="${n}|-1">−</button><b>${i.qty}</b><button data-qty="${n}|1">＋</button></div><b>${money(i.price*i.qty)}</b></div></div>`).join("")||`<div class="empty"><b>${t("empty")}</b></div>`}<div class="summary-line"><span>${t("subtotal")}</span><b>${money(bagTotal())}</b></div><div class="summary-line"><span>${t("delivery")}</span><b>${money(30)}</b></div><div class="summary-line total"><span>${t("total")}</span><span>${money(bagTotal()+30)}</span></div><button class="btn full" data-action="checkout" ${db.bag.length?"":"disabled"}>${t("checkout")}</button></section></div>`;
 if(modal==="variation"){let p=db.products.find(x=>x.id===selectedProduct);return `<div class="modal-backdrop" data-close><section class="modal"><div class="row"><h3>${esc(productName(p))}</h3><button class="icon-btn" data-action="close">✕</button></div><p class="muted tiny">${t("variation")}</p>${p.variations.map((v,i)=>`<label class="variation ${i===0?"selected":""}"><span><input type="radio" name="variation" value="${i}" ${i===0?"checked":""} ${v.stock<=0?"disabled":""}> ${esc(v.label)}<br><small>${money(v.price)} · ${v.stock} stock</small></span><span class="pill">${v.stock>0?v.status:t("out")}</span></label>`).join("")}<div class="field"><label>${t("quantity")}</label><input id="varQty" type="number" min="1" value="1"></div><button class="btn full" data-action="add-selected">${t("add")}</button></section></div>`}
 if(modal==="checkout")return `<div class="modal-backdrop"><section class="modal"><div class="row"><h3>${t("checkout")}</h3><button class="icon-btn" data-action="close">✕</button></div><form id="checkoutForm"><div class="field"><label>${t("name")}</label><input name="name" required value="${esc(user().name)}"></div><div class="field"><label>${t("contact")}</label><input name="contact" required value="${esc(user().contact)}"></div><div class="grid2"><div class="field"><label>${t("phase")}</label><input name="phase" required value="${esc(user().phase||"2")}"></div><div class="field"><label>${t("block")}</label><input name="block" required value="${esc(user().block||"14")}"></div></div><div class="field"><label>${t("lot")}</label><input name="lot" required value="${esc(user().lot||"8")}"></div><div class="field"><label>${t("landmark")}</label><input name="landmark"></div><div class="field"><label>Payment method</label><select name="payment"><option>${t("exact")}</option><option>${t("change")}</option><option>${t("gcash")}</option></select></div><div class="field" id="cashField"><label>${t("amount")}</label><input name="cash" type="number" min="${bagTotal()+30}" step=".01"></div><div class="field" id="gcashField" hidden><label>${t("reference")}</label><input name="reference"></div><div class="card"><div class="summary-line"><span>${t("subtotal")}</span><b>${money(bagTotal())}</b></div><div class="summary-line"><span>${t("delivery")}</span><b>${money(30)}</b></div><div class="summary-line total"><span>${t("total")}</span><span>${money(bagTotal()+30)}</span></div></div><button class="btn full">${t("submit")}</button></form></section></div>`;
 if(modal==="new-product")return `<div class="modal-backdrop"><section class="modal"><div class="row"><h3>${t("newProduct")}</h3><button class="icon-btn" data-action="close">✕</button></div><form id="productForm"><div class="field"><label>${t("productName")} (English)</label><input name="name" required></div><div class="field"><label>${t("description")}</label><textarea name="description"></textarea></div><div class="grid2"><div class="field"><label>${t("category")}</label><select name="category"><option>Food & Home</option><option>Services</option></select></div><div class="field"><label>${t("unit")}</label><input name="unit" placeholder="kg, pack, bottle"></div></div><div class="field"><label>Variation label (size / weight / part / pack)</label><input name="variation" required placeholder="e.g. 1 kg pack"></div><div class="grid2"><div class="field"><label>${t("price")}</label><input name="price" type="number" min="0" step=".01" required></div><div class="field"><label>${t("stockQty")}</label><input name="stock" type="number" min="0" required></div></div><button class="btn full">${t("save")}</button></form></section></div>`;
 return ""}
function openBag(){modal="bag";render()}
function addToBag(p,v,qty){let found=db.bag.find(x=>x.productId===p.id&&x.variantId===v.id);if(found)found.qty+=qty;else db.bag.push({productId:p.id,variantId:v.id,supplierId:p.supplierId,name:productName(p),variant:v.label,price:v.price,qty});save();modal=null;render();toast("Added to your shopping bag!")}
function formData(form){return Object.fromEntries(new FormData(form).entries())}
document.addEventListener("click",e=>{
 const action=e.target.closest("[data-action]")?.dataset.action;
 const viewBtn=e.target.closest("[data-view]");const prodBtn=e.target.closest("[data-product]");const cat=e.target.closest("[data-cat]");
 if(viewBtn){view=viewBtn.dataset.view;modal=null;render();return}
 if(cat){window.shopCat=cat.dataset.cat;render();return}
 if(prodBtn){selectedProduct=prodBtn.dataset.product;modal="variation";render();return}
 const remove=e.target.closest("[data-remove]");if(remove){db.bag.splice(+remove.dataset.remove,1);save();render();return}
 const qty=e.target.closest("[data-qty]");if(qty){let [n,d]=qty.dataset.qty.split("|").map(Number);db.bag[n].qty=Math.max(1,db.bag[n].qty+d);save();render();return}
 const ps=e.target.closest("[data-product-status]");if(ps){let [pid,status]=ps.dataset.productStatus.split("|");let p=db.products.find(x=>x.id===pid);p.approvalStatus=status;save();render();toast("Product status updated");return}
 if(e.target.closest("[data-close]")&&e.target===e.target.closest("[data-close]")){modal=null;render();return}
 if(!action)return;
 if(action==="bag"){openBag();return}if(action==="close"){modal=null;render();return}
 if(action==="logout"){db.currentUserId=null;save();render();return}
 if(action==="language"){db.lang=({en:"tl",tl:"ceb",ceb:"en"})[db.lang];save();render();return}
 if(action==="new-product"){modal="new-product";render();return}
 if(action==="checkout"){modal="checkout";render();return}
 if(action==="add-selected"){let p=db.products.find(x=>x.id===selectedProduct),i=+$('input[name="variation"]:checked')?.value||0,v=p.variations[i],qty=Math.max(1,+$("#varQty").value||1);if(qty>v.stock){toast("Quantity exceeds available stock.");return}addToBag(p,v,qty);return}
 if(action==="show-register"||action==="register-tab"){renderRegister();return}if(action==="login-tab"||action==="back-login"){render();return}
});
function renderRegister(){const card=$(".login-card");card.innerHTML=`<div class="brand"><div class="brand-mark">e</div><div><strong>eZBai</strong><small>ONLINE ORDER · LUMINA – TAGUIBO</small></div></div><h1>${t("register")}</h1><form id="registerForm"><div class="field"><label>${t("role")}</label><select name="role"><option>Buyer</option><option>Supplier</option></select></div><div class="field"><label>${t("name")}</label><input name="name" required></div><div class="field"><label>${t("contact")}</label><input name="contact" required></div><div class="field"><label>${t("pin")}</label><input name="pin" type="password" minlength="4" required></div><div class="grid2"><div class="field"><label>${t("phase")}</label><input name="phase"></div><div class="field"><label>${t("block")}</label><input name="block"></div></div><div class="field"><label>${t("lot")}</label><input name="lot"></div><button class="btn full">${t("register")}</button></form><button class="btn secondary full" data-action="back-login" style="margin-top:10px">${t("signin")}</button>`}
document.addEventListener("submit",e=>{
 e.preventDefault();const d=formData(e.target);
 if(e.target.id==="loginForm"){let found=db.users.find(u=>(u.id.toLowerCase()===d.identifier.toLowerCase()||u.contact.toLowerCase()===d.identifier.toLowerCase())&&u.pin===d.pin);if(!found){toast(t("loginError"));return}db.currentUserId=found.id;view=found.role==="Admin"?"orders":found.role==="Supplier"?"dashboard":"shop";save();render();return}
 if(e.target.id==="registerForm"){let role=d.role,idPrefix=role==="Supplier"?"EZS":"EZC",num=db.users.filter(u=>u.role===role).length+1,newUser={id:idPrefix+"-"+String(num).padStart(6,"0"),role,name:d.name,contact:d.contact,pin:d.pin,city:db.city,subdivision:db.subdivision,phase:d.phase,block:d.block,lot:d.lot};db.users.push(newUser);db.currentUserId=newUser.id;save();render();toast("Account created: "+newUser.id);return}
 if(e.target.id==="checkoutForm"){let total=bagTotal()+30,payment=d.payment;if(payment===t("change")&&(+d.cash||0)<total){toast("Cash given must cover the total.");return}if(payment===t("gcash")&&!d.reference.trim()){toast("Enter the GCash reference number.");return}let order={id:id("EZO"),customerId:user().id,customerName:d.name,contact:d.contact,address:`Phase ${d.phase}, Block ${d.block}, Lot ${d.lot}${d.landmark?", "+d.landmark:""}`,items:db.bag,total,paymentMethod:payment,cashGiven:d.cash||"",change:payment===t("change")?+d.cash-total:0,gcashReference:d.reference||"",deliveryFee:30,status:"New",createdAt:new Date().toISOString()};db.orders.unshift(order);db.bag=[];notify("New Order",`${order.customerName} · ${order.items.length} items · ${money(total)} · ${payment}`,"orders");save();modal=null;view="orders";render();toast("Order sent to eZBai Admin: "+order.id);return}
 if(e.target.id==="rideForm"){let b={id:id("EZR"),customerId:user().id,customerName:user().name,type:d.vehicle,destination:d.destination,pickup:d.pickup,detail:`${d.passengers} passenger(s) · ${d.date} · ${d.cargo}`,status:"New"};db.bookings.unshift(b);notify("New Ride Booking",b.customerName+" · "+b.destination,"services");save();render();toast(t("success"));return}
 if(e.target.id==="helpForm"){let r={id:id("EZH"),customerId:user().id,customerName:user().name,type:d.type,detail:`Phase ${d.phase}, Block ${d.block}, Lot ${d.lot} · Bill ${d.amount||"N/A"} · Due ${d.due||"N/A"} · Fee ₱50 · ${d.notes}`,status:"New"};db.requests.unshift(r);notify("New Service Request",r.detail,"services");save();render();toast(t("success"));return}
 if(e.target.id==="productForm"){let p={id:id("PROD"),supplierId:user().id,supplierName:user().name,city:db.city,subdivision:db.subdivision,emoji:"📦",name:{en:d.name,tl:d.name,ceb:d.name},description:{en:d.description,tl:d.description,ceb:d.description},category:d.category,unit:d.unit||"unit",approvalStatus:"Pending Approval",variations:[{id:id("VAR"),label:d.variation,price:+d.price,stock:+d.stock,status:+d.stock>0?"Available":"Out of Stock"}]};db.products.unshift(p);notify("New Product Submitted",p.name.en+" — waiting for approval","catalog");save();modal=null;view="listings";render();toast("Product submitted for Admin approval");return}
});

document.addEventListener("change", e => {
  if (e.target.id === "city") {
    const cities = {
      "Butuan City": [
        "Lumina – Taguibo",
        "Camella Homes – Villa Kananga",
        "Polys – Libertad"
      ],
      "Cabadbaran City": [
        "Poblacion 1",
        "Tolosa Highlands"
      ]
    };

    const newCity = e.target.value;
    const newSubdivisions = cities[newCity] || [];

    if (db.bag.length && !confirm("Switch city and clear your bag?")) {
      render();
      return;
    }

    db.city = newCity;

    if (!newSubdivisions.includes(db.subdivision)) {
      db.subdivision = newSubdivisions[0] || "";
    }

    db.bag = [];
    save();
    render();
    return;
  }

  if (e.target.id === "subdivision") {
    if (db.bag.length && !confirm("Switch subdivision and clear your bag?")) {
      render();
      return;
    }

    db.subdivision = e.target.value;
    db.bag = [];
    save();
    render();
    return;
  }

  if (e.target.id === "language" || e.target.id === "loginLang") {
    db.lang = e.target.value;
    save();
    render();
    return;
  }

  if (e.target.name === "payment") {
    let gc = e.target.value === t("gcash");
    let change = e.target.value === t("change");

    $("#gcashField").hidden = !gc;
    $("#cashField").hidden = !change;

    let input = $("#cashField input");
    if (input) input.required = change;

    let ref = $("#gcashField input");
    if (ref) ref.required = gc;
  }

  if (e.target.dataset.orderStatus) {
    let o = db.orders.find(x => x.id === e.target.dataset.orderStatus);
    if (o) {
      o.status = e.target.value;
      save();
      toast("Order status updated");
    }
  }
});

document.addEventListener("input",e=>{if(e.target.id==="search"){window.shopQuery=e.target.value;let pos=e.target.selectionStart;render();let n=$("#search");n.focus();n.setSelectionRange(pos,pos)}});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(err=>console.warn("PWA worker:",err)))}
render();
})();
