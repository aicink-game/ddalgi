(function(){
var $=function(q){return document.querySelector(q)},all=function(q){return [].slice.call(document.querySelectorAll(q))};
var stage=$('.stage');
function fit(){var d=document.documentElement,w=window.innerWidth;stage.style.zoom=w>760?Math.max(.6,Math.min(1.35,d.clientWidth/1402,d.clientHeight/1080)):1}
addEventListener('resize',fit);fit();
function route(){var id=location.hash.slice(1);if(!document.getElementById(id))id='home';$('.edge').hidden=id!=='home';all('.page').forEach(function(p){p.classList.toggle('on',p.id===id);p.scrollTop=0});all('.nav a').forEach(function(a){if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
addEventListener('hashchange',function(){route();scrollTo(0,0)});route();
var t;function toast(m){var e=$('.toast');e.textContent=m;e.classList.add('on');clearTimeout(t);t=setTimeout(function(){e.classList.remove('on')},2000)}
var dlg=$('dialog');
document.addEventListener('click',function(e){
 var s=e.target.closest('[data-soon]');if(s){toast('준비 중이에요 🍓');return}
 var p=e.target.closest('[data-photo]');if(p){dlg.querySelector('img').src=p.querySelector('img').src;dlg.showModal();return}
 if(e.target.closest('dialog'))dlg.close();
 if(e.target.closest('.post'))location.hash='guest';
 var w=e.target.closest('.words button');if(w){var list=load();list.unshift({w:$('input[name=who]:checked').value,m:w.textContent,d:new Date().toLocaleDateString('ko-KR')});save(list.slice(0,20));draw();toast('방명록에 남겼어요 💌')}
});
var mem=[];
function load(){try{return JSON.parse(localStorage.getItem('ddalgi-notes'))||mem}catch(e){return mem}}
function save(v){mem=v;try{localStorage.setItem('ddalgi-notes',JSON.stringify(v))}catch(e){}}
function draw(){var u=$('.notes');u.textContent='';load().forEach(function(n){var li=document.createElement('li'),a=document.createElement('span'),b=document.createElement('small');a.textContent=(n.w?n.w+' : ':'')+n.m;b.textContent=n.d;li.appendChild(a);li.appendChild(b);u.appendChild(li)})}
draw();
var list=$('.list'),view=$('.view'),body=$('.posts tbody');
function render(){var posts=window.POSTS||[],home=$('#home .box ul');body.textContent='';if(posts.length){home.textContent='';posts.slice(0,3).forEach(function(p){var li=document.createElement('li');li.textContent=p.title;home.appendChild(li)})}
posts.forEach(function(p,i){var tr=document.createElement('tr'),n=document.createElement('td'),t=document.createElement('td'),d=document.createElement('td'),b=document.createElement('button');n.textContent=posts.length-i;b.type='button';b.textContent=p.title;d.textContent=p.date;t.appendChild(b);tr.appendChild(n);tr.appendChild(t);tr.appendChild(d);body.appendChild(tr);
 b.addEventListener('click',function(){view.querySelector('h3').textContent=p.title;view.querySelector('small').textContent=p.date;view.querySelector('p').textContent=p.body;list.hidden=true;view.hidden=false})})}
if(window.POSTS)render();else{var sc=document.createElement('script');sc.src='posts.js?t='+Date.now();sc.onload=render;document.body.appendChild(sc)}
function back(){list.hidden=false;view.hidden=true}
$('.back').addEventListener('click',back);addEventListener('hashchange',back);
})();
