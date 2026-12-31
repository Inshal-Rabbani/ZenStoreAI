"use strict";
const $=id=>document.getElementById(id);
let group="All",products=[];
const cart=new Map(), price=v=>"PKR "+v.toLocaleString("en-US");
function change(index,delta){
  const amount=(cart.get(index)||0)+delta;
  if(amount>0)cart.set(index,amount); else cart.delete(index);
  renderCart();
}
function renderCart(){
  let qty=0, sum=0;
  $("contents").replaceChildren();
  for(const [i,n] of cart){
    const item=products[i],row=document.createElement("div");
    qty+=n;sum+=n*item.price;
    row.className="item";
    row.innerHTML='<strong>'+item.name+'</strong><div class="flex"><div><button aria-label="Remove one">−</button> &nbsp; '+n+' &nbsp; <button aria-label="Add one">+</button></div>'+price(item.price*n)+'</div>';
    row.querySelectorAll("button").forEach((b,j)=>b.onclick=()=>change(i,j?1:-1));
    $("contents").append(row);
  }
  $("cart").textContent="Bag ("+qty+")";
  $("total").textContent=price(sum);
  $("purchase").disabled=!qty;
  $("msg").textContent=qty?"Sample checkout only. No payment details are required.":"Your bag is empty.";
}
function render(){
  const term=$("search").value.toLowerCase().trim(),order=$("sort").value;
  const chosen=products.filter(p=>(group==="All"||group===p.group)&&
    (p.name+" "+p.category+" "+p.group).toLowerCase().includes(term));
  if(order!=="default")chosen.sort((a,b)=>(a.price-b.price)*(order==="asc"?1:-1));
  $("count").textContent=chosen.length?chosen.length+" styles":"No matching shoes. Try a different search or collection.";
  $("list").replaceChildren();
  chosen.forEach((p,i)=>{
    const node=document.createElement("article");
    node.innerHTML='<small>'+p.group.toUpperCase()+' / '+p.category.toUpperCase()+'</small><img alt=""><h3>'+p.name+'</h3><footer><b>'+price(p.price)+'</b><button>+ Add</button></footer>';
    const img=node.querySelector("img");
    if(i>7)img.loading="lazy";
    img.src=p.src;img.alt=p.name;
    node.querySelector("button").onclick=()=>{change(products.indexOf(p),1);$("drawer").showModal()};
    $("list").append(node);
  });
}
$("cart").onclick=()=>{renderCart();$("drawer").showModal()};
$("close").onclick=()=>$("drawer").close();
$("purchase").onclick=()=>{
  const total=$("total").textContent;
  cart.clear();renderCart();
  $("msg").textContent="Demo complete · "+total+". No order was sent or payment taken.";
};
for(const b of $("groups").children)b.onclick=()=>{
  group=b.textContent;
  for(const button of $("groups").children)button.setAttribute("aria-pressed",button===b);
  render();
};
$("search").oninput=$("sort").onchange=render;
fetch("products.json").then(r=>r.json()).then(list=>{
  products=list;$("hero").src=products[1].src;render();
}).catch(()=>{$("count").textContent="Unable to load the catalogue. Serve the project over HTTP."});
