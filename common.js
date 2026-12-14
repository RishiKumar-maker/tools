const $=id=>document.getElementById(id);
const CATS=[...new Set(TOOLS.map(t=>t.cat))];
document.body.insertAdjacentHTML('afterbegin',`<header class="glass"><a class="logo" href="index.html">Toolglass</a><nav>${CATS.map(c=>`<a href="index.html#${c}">${c}</a>`).join('')}<a href="index.html#tools">All tools</a></nav></header>`);
function action(fn){
 const btn=$('go');
 btn.insertAdjacentHTML('afterend','<div id="out" hidden aria-live="polite"><p id="msg"></p><a id="dl" class="btn">Download</a></div>');
 btn.onclick=async()=>{
  $('out').hidden=false;$('dl').hidden=true;$('msg').textContent='Working…';btn.disabled=true;
  try{
   const[blob,name,info]=await fn();
   URL.revokeObjectURL($('dl').href);
   $('dl').href=URL.createObjectURL(blob);$('dl').download=name;$('dl').hidden=false;
   $('msg').textContent=`Ready: ${(blob.size/1024).toFixed(1)} KB, ${info}`;
  }catch(e){$('msg').textContent=e.message}
  btn.disabled=false;
 };
}
function draw(img,w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(img,0,0,w,h);return c;
}
const jpg=(c,q)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
