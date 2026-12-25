document.getElementById('navBtn').onclick=()=>document.querySelector('nav').classList.toggle('open');
const MENU={starters:[["Suya Skewers",4500],["Pepper Soup",3800],["Garden Salad",3200]],mains:[["Smoky Jollof & Chicken",7500],["Grilled Tilapia",9800],["Goat Stew & Rice",8500]],drinks:[["Chapman",2500],["Fresh Pineapple Juice",2000],["Zobo Cooler",1800]]};
let cart=[];const grid=document.getElementById('menuGrid');
function renderMenu(k){grid.innerHTML=MENU[k].map(([n,p])=>`<article class="card"><h3>${n}</h3><p>₦${p.toLocaleString()}</p><button class="btn add" data-n="${n}" data-p="${p}">Add to order</button></article>`).join('');
document.querySelectorAll('.add').forEach(b=>b.onclick=()=>{cart.push([b.dataset.n,+b.dataset.p]);renderCart()});}
function renderCart(){document.getElementById('cartList').innerHTML=cart.map(c=>`<li>${c[0]} — ₦${c[1].toLocaleString()}</li>`).join('')||'<li>No items yet.</li>';
document.getElementById('cartTotal').textContent='₦'+cart.reduce((s,c)=>s+c[1],0).toLocaleString();}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));t.classList.add('active');renderMenu(t.dataset.tab)});
renderMenu('starters');renderCart();
document.getElementById('checkoutBtn').onclick=()=>{document.getElementById('orderMsg').textContent=cart.length?'Order received. We will call to confirm shortly.':'Add at least one item first.';if(cart.length){cart=[];renderCart()}};

const bf=document.getElementById('bookForm');
if(bf){bf.onsubmit=e=>{e.preventDefault();const msg=bf.querySelector('.msg');
if(!bf.checkValidity()){msg.textContent='Please complete the highlighted fields correctly.';bf.reportValidity();return;}
msg.textContent='Thank you. Your request has been received and we will confirm shortly.';bf.reset();};}