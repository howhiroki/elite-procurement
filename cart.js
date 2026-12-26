(function(){
var KEY='elite_cart_v1';
var WA='2348063492165';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[];}catch(e){return[];}}
function save(c){try{localStorage.setItem(KEY,JSON.stringify(c));}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
var css=''
+'#cartFab{position:fixed;left:16px;bottom:16px;z-index:70;border:0;cursor:pointer;color:#fff;background:#0b2a4a;font-weight:800;padding:14px 22px;border-radius:99px;font-size:15.5px;box-shadow:0 10px 26px rgba(0,0,0,.28);font-family:inherit;display:none}'
+'#cartFab .n{background:#d9232e;border-radius:99px;padding:1px 9px;margin-left:6px}'
+'#cartOverlay{position:fixed;inset:0;background:rgba(5,22,42,.55);z-index:80;display:none}'
+'#cartDrawer{position:fixed;top:0;right:0;height:100%;width:min(400px,92vw);background:#fff;z-index:81;transform:translateX(105%);transition:transform .25s ease;display:flex;flex-direction:column;box-shadow:-12px 0 34px rgba(0,0,0,.25);font-family:Barlow,system-ui,sans-serif}'
+'#cartDrawer.open{transform:none}'
+'#cartDrawer .ch{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid #e3e9ef}'
+'#cartDrawer .ch h3{font-size:26px}'
+'#cartClose{border:0;background:#f5f7fa;width:40px;height:40px;border-radius:50%;font-size:22px;cursor:pointer;color:#0b2a4a}'
+'#cartItems{flex:1;overflow-y:auto;padding:16px 20px;display:grid;gap:14px;align-content:start}'
+'#cartItems .ci{display:grid;grid-template-columns:64px 1fr;gap:12px;border:1px solid #e3e9ef;border-radius:8px;padding:10px}'
+'#cartItems .ci img{width:64px;height:64px;object-fit:cover;border-radius:6px}'
+'#cartItems .ci b{color:#0b2a4a;display:block;line-height:1.25}'
+'#cartItems .ci .pr{color:#d9232e;font-weight:800;font-size:14.5px}'
+'#cartItems .row{display:flex;align-items:center;gap:10px;margin-top:8px}'
+'#cartItems .qbtn{width:32px;height:32px;border-radius:50%;border:2px solid #e3e9ef;background:#fff;font-size:17px;cursor:pointer;color:#0b2a4a;font-weight:800}'
+'#cartItems .rm{margin-left:auto;border:0;background:none;color:#d9232e;font-weight:700;cursor:pointer;font-size:14px;font-family:inherit}'
+'#cartDrawer .cf{padding:16px 20px;border-top:1px solid #e3e9ef;display:grid;gap:10px}'
+'#cartDrawer .cf .note{color:#5b6b7a;font-size:14px}'
+'#cartSend{width:100%}'
+'#cartClear{border:0;background:none;color:#5b6b7a;font-weight:700;cursor:pointer;font-family:inherit;font-size:14.5px}'
+'.addcart{width:100%;margin-bottom:10px;background:#fff;color:#0b2a4a;border:2px solid #0b2a4a}'
+'.addcart:hover{background:#0b2a4a;color:#fff}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var fab=document.createElement('button');fab.id='cartFab';fab.type='button';fab.innerHTML='Cart<span class="n"></span>';
var ov=document.createElement('div');ov.id='cartOverlay';
var dr=document.createElement('div');dr.id='cartDrawer';dr.setAttribute('role','dialog');dr.setAttribute('aria-label','Your cart');
dr.innerHTML='<div class="ch"><h3>Your cart</h3><button id="cartClose" type="button" aria-label="Close cart">&times;</button></div>'
+'<div id="cartItems"></div>'
+'<div class="cf"><p class="note">Send your cart to us on WhatsApp and we will confirm prices and availability for every item.</p>'
+'<a class="btn btn-wa" id="cartSend" target="_blank" rel="noopener" href="#">Send enquiry on WhatsApp</a>'
+'<button id="cartClear" type="button">Clear cart</button></div>';
document.body.appendChild(fab);document.body.appendChild(ov);document.body.appendChild(dr);
function count(c){return c.reduce(function(a,i){return a+i.qty;},0);}
function render(){
var c=load();var n=count(c);
fab.style.display=n?'block':'none';
fab.querySelector('.n').textContent=n;
var box=dr.querySelector('#cartItems');
if(!c.length){box.innerHTML='<p class="note">Your cart is empty. Add items from the Shop or Fashion King pages.</p>';}
else{box.innerHTML=c.map(function(i,idx){
return '<div class="ci">'+(i.img?'<img src="'+esc(i.img)+'" alt="">':'<div></div>')
+'<div><b>'+esc(i.name)+'</b>'+(i.price?'<span class="pr">'+esc(i.price)+'</span>':'')
+'<div class="row"><button class="qbtn" data-act="dec" data-i="'+idx+'" aria-label="Reduce quantity">-</button><b>'+i.qty+'</b>'
+'<button class="qbtn" data-act="inc" data-i="'+idx+'" aria-label="Increase quantity">+</button>'
+'<button class="rm" data-act="rm" data-i="'+idx+'">Remove</button></div></div></div>';}).join('');}
var lines=c.map(function(i){return '- '+i.name+' x'+i.qty+(i.price?' ('+i.price+')':'');});
var msg='Hello Elite Group Official, I am interested in these items:\n'+lines.join('\n')+'\nPlease send me prices and availability.';
dr.querySelector('#cartSend').href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
dr.querySelector('#cartSend').style.display=c.length?'inline-flex':'none';
dr.querySelector('#cartClear').style.display=c.length?'block':'none';
}
function open(){render();ov.style.display='block';dr.classList.add('open');}
function close(){ov.style.display='none';dr.classList.remove('open');}
fab.onclick=open;ov.onclick=close;dr.querySelector('#cartClose').onclick=close;
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
dr.querySelector('#cartItems').addEventListener('click',function(e){
var b=e.target.closest('button[data-act]');if(!b)return;
var c=load();var i=+b.getAttribute('data-i');if(!c[i])return;
if(b.getAttribute('data-act')==='inc')c[i].qty++;
if(b.getAttribute('data-act')==='dec'){c[i].qty--;if(c[i].qty<1)c.splice(i,1);}
if(b.getAttribute('data-act')==='rm')c.splice(i,1);
save(c);render();});
dr.querySelector('#cartClear').onclick=function(){save([]);render();};
window.EliteCart={
add:function(name,price,img){
var c=load();var found=null;
c.forEach(function(i){if(i.name===name)found=i;});
if(found)found.qty++;else c.push({name:name,price:price||'',img:img||'',qty:1});
save(c);open();},
open:open,close:close};
render();
})();
