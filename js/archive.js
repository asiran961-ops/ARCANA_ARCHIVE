"use strict";
const $=id=>document.getElementById(id);
const pages=new Set(["home","world","arcana","hunter","gate","bestiary","guide"]);
let cards=[],monsters=[],selected=0,activeCard=null,preview=false;
function route(){
  const [raw,sub]=location.hash.slice(1).split("/");
  const page=pages.has(raw)?raw:"home";
  document.querySelectorAll(".page").forEach(el=>{el.hidden=el.id!==page;el.classList.toggle("active",el.id===page)});
  document.querySelectorAll("[data-tab]").forEach(a=>{if(a.dataset.tab===page){a.setAttribute("aria-current","page");const item=a.getBoundingClientRect(),nav=a.parentElement.getBoundingClientRect();if(item.left<nav.left)a.parentElement.scrollLeft+=item.left-nav.left;else if(item.right>nav.right)a.parentElement.scrollLeft+=item.right-nav.right;}else a.removeAttribute("aria-current")});
  if(page==="bestiary"&&sub&&monsters.length){const index=monsters.findIndex(m=>m.id===sub);if(index>=0)showMonster(index,false)}
  if(page==="world"&&sub){const target=$(sub);if(target&&$("world").contains(target)){requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));return}}
  window.scrollTo({top:0,behavior:"instant"});
}
window.addEventListener("hashchange",route);
function node(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt!=null)el.textContent=txt;return el}
function setImage(img,src,alt,fallback){img.onerror=()=>{img.onerror=null;if(fallback&&src!==fallback)img.src=fallback;else img.removeAttribute("src")};img.src=src;img.alt=alt}
function buildCards(){
  const query=$("cardSearch").value.trim().toLocaleLowerCase(),rank=$("rankFilter").value;
  const list=cards.filter(c=>(!rank||c.rank===rank)&&[c.name,c.tarot,c.affiliation,c.roman,c.role].join(" ").toLocaleLowerCase().includes(query));
  $("cardGrid").replaceChildren();
  for(const c of list){
    const b=node("button","arcana-card"),art=node("div","arcana-art"),im=node("img");b.type="button";im.loading="lazy";setImage(im,c.back,c.tarot+" 카드 후면");
    art.append(im,node("span","arcana-number",c.roman));b.append(art,node("span","arcana-name",c.name),node("span","arcana-type",c.tarot+" · "+c.rank));
    b.addEventListener("click",()=>openCard(c));$("cardGrid").append(b);
  }
  $("cardCount").textContent=list.length+" / "+cards.length;$("cardEmpty").hidden=list.length>0;
}
function openCard(c){
  activeCard=c;preview=false;setImage($("modalImage"),c.back,c.tarot+" 카드 후면");
  $("modalArcana").textContent=c.roman+" · "+c.tarot.toUpperCase();$("modalName").textContent=c.name;$("modalRank").textContent=c.rank+"급 헌터";
  $("modalData").replaceChildren();for(const [key,val] of [["소속",c.affiliation],["활동",c.role],["카드",c.roman+" "+c.tarot]]){const d=node("div");d.append(node("dt",null,key),node("dd",null,val));$("modalData").append(d)}
  $("previewToggle").hidden=!c.front;$("previewToggle").textContent="임시 전면 이미지 보기";$("previewToggle").setAttribute("aria-pressed","false");
  $("characterModal").showModal();document.body.style.overflow="hidden";
}
$("previewToggle").addEventListener("click",()=>{if(!activeCard)return;preview=!preview;setImage($("modalImage"),preview?activeCard.front:activeCard.back,activeCard.tarot+(preview?" 임시 전면":" 카드 후면"),activeCard.back);$("previewToggle").textContent=preview?"카드 후면 보기":"임시 전면 이미지 보기";$("previewToggle").setAttribute("aria-pressed",String(preview))});
const dialog=$("characterModal");dialog.querySelector(".close").addEventListener("click",()=>dialog.close());dialog.addEventListener("close",()=>{document.body.style.overflow="";activeCard=null});dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
$("cardSearch").addEventListener("input",buildCards);$("rankFilter").addEventListener("change",buildCards);
function showMonster(index,updateHash=true){
  if(!monsters.length)return;selected=(index+monsters.length)%monsters.length;const m=monsters[selected];
  setImage($("specimenImage"),m.image,m.name);$("specimenId").textContent=m.id;$("specimenEnglish").textContent=m.english;$("specimenName").textContent=m.name;$("specimenCategory").textContent=m.category;$("specimenHabitat").textContent=m.habitat;$("monsterPosition").textContent=(selected+1)+" / "+monsters.length;
  $("monsterGrid").querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-pressed",String(i===selected)));
  if(updateHash&&location.hash.startsWith("#bestiary"))history.replaceState(null,"","#bestiary/"+m.id);
}
function buildMonsters(){
  $("monsterGrid").replaceChildren();monsters.forEach((m,i)=>{const b=node("button","monster-thumb"),im=node("img");b.type="button";b.setAttribute("aria-label",m.name+" 열람");im.loading="lazy";setImage(im,m.image,"");b.append(im,node("span",null,m.name));b.addEventListener("click",()=>showMonster(i));$("monsterGrid").append(b)});const sub=location.hash.split("/")[1];const index=monsters.findIndex(m=>m.id===sub);showMonster(index<0?0:index,false);
}
$("prevMonster").addEventListener("click",()=>showMonster(selected-1));$("nextMonster").addEventListener("click",()=>showMonster(selected+1));
async function readData(path){const res=await fetch(path);if(!res.ok)throw new Error(path);return res.json()}
async function init(){
  route();
  const jobs=[["data/arcana.json",data=>{cards=data;buildCards()}],["data/monsters.json",data=>{monsters=data.filter(m=>m.published);buildMonsters()}],["data/guilds.json",data=>{for(const [name,description] of data){const el=node("article","guild-item");el.append(node("h2",null,name),node("p",null,description));$("guildGrid").append(el)}}]];
  const results=await Promise.allSettled(jobs.map(async ([path,render])=>render(await readData(path))));
  if(results.some(r=>r.status==="rejected")){$("loadError").hidden=false;console.error(results)}
}
init();
