/* ScamDrill HK v1.1.0 — local-only, no account, no tracking, no ads. */
(function(){
"use strict";
var VERSION="1.1.0";
var LS_KEY="scamdrill-hk-v1";
var state={lang:"zh-Hant",mode:"simple",font:"normal",contrast:false,motion:true,done:{},filter:"all"};
try{var saved=JSON.parse(localStorage.getItem(LS_KEY)||"null");if(saved)state=Object.assign(state,saved);}catch(e){}
var view="home", play=null;
function save(){try{localStorage.setItem(LS_KEY,JSON.stringify(state));}catch(e){}}
function t(k){var d=window.I18N[state.lang]||window.I18N["zh-Hant"];return d[k]||window.I18N["zh-Hant"][k]||k;}
function fmt(s,map){return s.replace(/\{(\w+)\}/g,function(m,k){return map[k]!=null?map[k]:m;});}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function $(s,r){return (r||document).querySelector(s);}
function $all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function scenarios(){return window.SCENARIOS;}
function scText(sc){return sc.t[state.lang]||sc.t["zh-Hant"];}
function doneCount(){return scenarios().filter(function(s){return state.done[s.id];}).length;}
function announce(msg){$("#live").textContent=msg;}

function applySettings(){
  document.documentElement.lang=state.lang==="en"?"en":(state.lang==="zh-Hans"?"zh-Hans":"zh-Hant-HK");
  document.title=t("appName")+" ScamDrill HK";
  document.body.classList.toggle("font-lg",state.font==="lg");
  document.body.classList.toggle("font-xl",state.font==="xl");
  document.body.classList.toggle("contrast",!!state.contrast);
  document.body.classList.toggle("reduce-motion",!!state.motion);
  document.body.classList.toggle("advanced",state.mode==="advanced");
  $all("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"));});
  $all("[data-lang]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-lang")===state.lang?"true":"false");});
  $all("[data-mode]").forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-mode")===state.mode?"true":"false");});
  $all(".tabbar button").forEach(function(b){
    if(b.getAttribute("data-view")===view)b.setAttribute("aria-current","page");
    else b.removeAttribute("aria-current");
  });
}

function drillCard(sc){
  var x=scText(sc), done=!!state.done[sc.id];
  return '<button type="button" class="drill-card" data-drill="'+sc.id+'">'
    +'<span class="cat">'+esc(t(sc.cat))+' · '+esc(t(sc.channel))+'</span>'
    +'<strong>'+esc(x.title)+'</strong>'
    +'<span class="meta"><span class="badge level">'+esc(t("level"+sc.level))+'</span> '
    +'<span class="badge'+(done?" done":"")+'">'+esc(done?t("doneBadge"):t("notDoneBadge"))+'</span> '
    +esc(fmt(t("mins"),{n:sc.mins}))+'</span></button>';
}

function viewHome(){
  var total=scenarios().length, done=doneCount();
  var pct=total?Math.round(done/total*100):0;
  var rec=scenarios().filter(function(s){return s.rec;});
  var h='<section class="hero"><p class="kicker">'+esc(t("heroKicker"))+'</p>'
    +'<h1>'+esc(t("heroTitle"))+'</h1><p class="lead">'+esc(t("heroLead"))+'</p>'
    +'<div class="btn-row"><button type="button" class="btn orange" id="startBtn">'
    +esc(done>0&&done<total?t("continueBtn"):t("startBtn"))+'</button>'
    +'<button type="button" class="btn secondary" data-goto="drills">'+esc(t("allDrillsBtn"))+'</button></div></section>'
    +'<div class="three-steps" aria-label="'+esc(t("step1T"))+'">'
    +'<div class="step-chip"><span class="big" aria-hidden="true">✋</span><div><strong>'+esc(t("step1T"))+'</strong><span>'+esc(t("step1D"))+'</span></div></div>'
    +'<div class="step-chip"><span class="big" aria-hidden="true">🤔</span><div><strong>'+esc(t("step2T"))+'</strong><span>'+esc(t("step2D"))+'</span></div></div>'
    +'<div class="step-chip"><span class="big" aria-hidden="true">☎️</span><div><strong>'+esc(t("step3T"))+'</strong><span>'+esc(t("step3D"))+'</span></div></div></div>'
    +'<section class="card"><h2>'+esc(t("progressTitle"))+'</h2>'
    +'<div class="progress-line"><div class="progress-bar" role="progressbar" aria-valuenow="'+done+'" aria-valuemin="0" aria-valuemax="'+total+'" aria-label="'+esc(t("progressTitle"))+'"><i style="width:'+pct+'%"></i></div>'
    +'<strong>'+esc(fmt(t("progressOf"),{done:done,total:total}))+'</strong></div>'
    +'<p class="muted">'+esc(done===0?t("progressNone"):done===total?t("progressAll"):"")+'</p></section>'
    +'<section class="card"><h2>'+esc(t("homeSafeTitle"))+'</h2><ul class="flags">'
    +'<li>'+esc(t("homeSafe1"))+'</li><li>'+esc(t("homeSafe2"))+'</li><li>'+esc(t("homeSafe3"))+'</li></ul>'
    +'<p class="muted">'+esc(t("homePrivacy"))+'</p></section>'
    +'<h2>'+esc(t("recommended"))+'</h2><div class="cat-grid">'
    +rec.map(drillCard).join("")+'</div>';
  if(state.mode==="advanced")h+=advancedBlock();
  return h;
}

function advancedBlock(){
  var cats={};
  scenarios().forEach(function(s){
    cats[s.cat]=cats[s.cat]||{done:0,total:0};
    cats[s.cat].total++; if(state.done[s.id])cats[s.cat].done++;
  });
  var rows=Object.keys(cats).map(function(c){
    return '<tr><td>'+esc(t(c))+'</td><td>'+cats[c].done+'</td><td>'+cats[c].total+'</td></tr>';
  }).join("");
  var h='<section class="card" id="advBlock"><h2>'+esc(t("advTitle"))+'</h2><p class="muted">'+esc(t("advLead"))+'</p>'
    +'<h3>'+esc(t("statsTitle"))+'</h3>';
  if(doneCount()===0)h+='<p>'+esc(t("statsNone"))+'</p>';
  h+='<table class="stats"><thead><tr><th>'+esc(t("statsCat"))+'</th><th>'+esc(t("statsDone"))+'</th><th>'+esc(t("statsTotal"))+'</th></tr></thead><tbody>'+rows+'</tbody></table>'
    +'<div class="discuss-card"><h3>'+esc(t("discussTitle"))+'</h3><p class="muted">'+esc(t("discussLead"))+'</p><ul class="flags">'
    +'<li>'+esc(t("discuss1"))+'</li><li>'+esc(t("discuss2"))+'</li><li>'+esc(t("discuss3"))+'</li><li>'+esc(t("discuss4"))+'</li></ul></div>'
    +'<div class="discuss-card" id="familyCard"><h3>'+esc(t("familyCardTitle"))+'</h3><p class="muted">'+esc(t("familyCardLead"))+'</p><ul class="flags">'
    +'<li>'+esc(t("familyRule1"))+'</li><li>'+esc(t("familyRule2"))+'</li><li>'+esc(t("familyRule3"))+'</li><li>'+esc(t("familyRule4"))+'</li></ul>'
    +'<p>'+esc(t("familyCheckLabel"))+'</p>'
    +'<div class="btn-row no-print"><button type="button" class="btn secondary" id="copyFamily">'+esc(t("familyCopyBtn"))+'</button>'
    +'<button type="button" class="btn secondary" id="printFamily">'+esc(t("familyPrintBtn"))+'</button></div>'
    +'<p class="muted" id="copyFamilyMsg" role="status"></p></div>'
    +'<div class="card" id="checklistCard"><h3>'+esc(t("checklistTitle"))+'</h3><ul class="flags">'
    +[1,2,3,4,5,6].map(function(i){return '<li>'+esc(t("check"+i))+'</li>';}).join("")+'</ul></div>'
    +'<div class="btn-row no-print"><button type="button" class="btn secondary" id="printChecklist">'+esc(t("printChecklist"))+'</button>'
    +'<button type="button" class="btn secondary" id="printDiscuss">'+esc(t("printDiscuss"))+'</button></div></section>';
  return h;
}

function viewDrills(){
  var cats=[];
  scenarios().forEach(function(s){if(cats.indexOf(s.cat)<0)cats.push(s.cat);});
  var list=scenarios().filter(function(s){return state.filter==="all"||s.cat===state.filter;});
  var h='<h1>'+esc(t("drillsTitle"))+'</h1><p class="muted">'+esc(t("drillsLead"))+'</p>';
  if(state.mode==="advanced"){
    h+='<div class="toolbar" role="group" aria-label="'+esc(t("allCats"))+'">'
      +'<button type="button" class="btn small '+(state.filter==="all"?"":"secondary")+'" data-filter="all">'+esc(t("filterAll"))+'</button>'
      +cats.map(function(c){return '<button type="button" class="btn small '+(state.filter===c?"":"secondary")+'" data-filter="'+c+'">'+esc(t(c))+'</button>';}).join("")
      +'</div>';
  }else{
    h+='<h2>'+esc(t("recommended"))+'</h2><div class="cat-grid">'
      +scenarios().filter(function(s){return s.rec;}).map(drillCard).join("")+'</div><h2>'+esc(t("allCats"))+'</h2>';
  }
  h+='<div class="cat-grid">'+list.map(drillCard).join("")+'</div>';
  return h;
}

function viewPlay(){
  var sc=play.sc, x=scText(sc), step=x.steps[play.step];
  var h='<p><span class="badge level">'+esc(t("drillTag"))+'</span> <span class="badge">'+esc(t(sc.cat))+'</span> '
    +'<span class="badge">'+esc(fmt(t("questionOf"),{a:play.step+1,b:x.steps.length}))+'</span></p>'
    +'<h1>'+esc(x.title)+'</h1>'
    +'<div class="msg-wrap"><div class="msg-card"><div class="from"><span aria-hidden="true">💬</span> '+esc(t("fromLabel"))+'：'+esc(x.from)+'</div>'
    +'<div class="body">'+esc(x.msg)+'</div><div class="watermark" aria-hidden="true">'+esc(state.lang==="en"?"PRACTICE":"演練")+'</div></div></div>'
    +'<div class="toolbar no-print"><button type="button" class="btn secondary small" id="listenBtn">'+esc(t("listenBtn"))+'</button>'
    +'<span class="muted">'+esc(t("listenNote"))+'</span></div>'
    +'<h2>'+esc(step.q)+'</h2><p class="muted">'+esc(t("whatDo"))+'</p><div class="choices" role="group" aria-label="'+esc(step.q)+'">';
  step.opts.forEach(function(o,i){
    var cls="choice";
    if(play.picked!=null){
      if(i===play.picked)cls+= i===step.ans?" picked-good":" picked-bad";
      else if(i===step.ans)cls+=" show-good";
    }
    h+='<button type="button" class="'+cls+'" data-choice="'+i+'"'+(play.picked!=null?" disabled":"")+'>'+esc(o)+'</button>';
  });
  h+='</div>';
  if(play.picked!=null){
    var good=play.picked===step.ans;
    h+='<div class="feedback '+(good?"good":"gentle")+'" role="status"><strong class="head">'+esc(good?t("goodHead"):t("gentleHead"))+'</strong>'
      +(good?"":"<p>"+esc(t("gentleLead"))+"</p>")+'<p>'+esc(step.why)+'</p></div>';
    if(play.step<x.steps.length-1){
      h+='<button type="button" class="btn block" id="nextStepBtn">'+esc(t("nextStep"))+' →</button>';
    }else{
      h+='<section class="card"><h2>'+esc(t("flagsTitle"))+'</h2><ul class="flags">'
        +x.flags.map(function(f){return '<li>'+esc(f)+'</li>';}).join("")+'</ul>'
        +'<div class="safe-box"><strong>'+esc(t("safeTitle"))+'</strong><p>'+esc(x.safe)+'</p></div></section>'
        +'<button type="button" class="btn block orange" id="finishBtn">'+esc(t("finishDrill"))+' ✓</button>';
    }
  }
  h+='<div class="btn-row no-print"><button type="button" class="btn secondary" id="restBtn">'+esc(t("restBtn"))+'</button>'
    +'<button type="button" class="btn secondary" id="skipBtn">'+esc(t("skipBtn"))+'</button></div>';
  return h;
}

function viewResult(){
  var sc=play.sc, x=scText(sc);
  var next=scenarios().filter(function(s){return !state.done[s.id]&&s.id!==sc.id;})[0];
  var h='<section class="hero"><h1>'+esc(t("resultTitle"))+'</h1>'
    +'<p class="lead">'+esc(fmt(t("resultLead"),{title:x.title}))+'</p>'
    +'<div class="progress-line"><strong>'+esc(fmt(t("progressOf"),{done:doneCount(),total:scenarios().length}))+'</strong></div></section>'
    +'<div class="safe-box"><strong>'+esc(t("resultSafeAgain"))+'</strong><p>'+esc(x.safe)+'</p></div>'
    +'<div class="btn-row">'
    +(next?'<button type="button" class="btn orange" data-drill="'+next.id+'">'+esc(t("nextDrill"))+' →</button>':"")
    +'<button type="button" class="btn secondary" data-drill="'+sc.id+'">'+esc(t("replay"))+'</button>'
    +'<button type="button" class="btn secondary" data-goto="drills">'+esc(t("backList"))+'</button></div>';
  return h;
}

function viewLearn(){
  var h='<h1>'+esc(t("learnTitle"))+'</h1><p class="muted">'+esc(t("learnLead"))+'</p>';
  for(var i=1;i<=6;i++){
    h+='<section class="card"><h2>'+i+'. '+esc(t("flag"+i+"T"))+'</h2><p>'+esc(t("flag"+i+"D"))+'</p></section>';
  }
  h+='<section class="card"><h2>'+esc(t("verifyTitle"))+'</h2><ul class="flags">'
    +'<li>'+esc(t("verify1"))+'</li><li>'+esc(t("verify2"))+'</li><li>'+esc(t("verify3"))+'</li><li>'+esc(t("verify4"))+'</li></ul></section>'
    +'<section class="card"><h2>'+esc(t("familyTitle"))+'</h2><p>'+esc(t("familyD"))+'</p><ul class="flags">'
    +'<li>'+esc(t("familyRule1"))+'</li><li>'+esc(t("familyRule2"))+'</li><li>'+esc(t("familyRule3"))+'</li></ul>'
    +'<p class="muted">'+esc(t("familyCardLead"))+'</p></section>';
  return h;
}

function viewHelp(){
  return '<h1>'+esc(t("helpTitle"))+'</h1><p class="muted">'+esc(t("helpLead"))+'</p>'
    +'<div class="help-big">'
    +'<div class="help-card"><div class="num">18222</div><strong>'+esc(t("help18222T"))+'</strong><p>'+esc(t("help18222D"))+'</p>'
    +'<a class="btn" href="tel:18222">'+esc(t("helpCallBtn"))+'</a></div>'
    +'<div class="help-card emergency"><div class="num">999</div><strong>'+esc(t("help999T"))+'</strong><p>'+esc(t("help999D"))+'</p></div>'
    +'</div>'
    +'<section class="card"><h2>'+esc(t("helpStationT"))+'</h2><p>'+esc(t("helpStationD"))+'</p></section>'
    +'<section class="card"><h2>'+esc(t("helpScameterT"))+'</h2><p>'+esc(t("helpScameterD"))+'</p>'
    +'<p><a class="btn secondary" href="https://cyberdefender.hk/scameter/" target="_blank" rel="noopener noreferrer">'+esc(t("helpScameterBtn"))+'</a></p></section>'
    +'<p class="footer-note">'+esc(t("helpSource"))+'</p>';
}

function segRow(label,inner){
  return '<div class="setting-row"><div><strong>'+esc(label)+'</strong></div><div>'+inner+'</div></div>';
}
function viewSettings(){
  var h='<h1>'+esc(t("settingsTitle"))+'</h1><section class="card">'
    +segRow(t("setLang"),'<div class="seg" role="group">'
      +["zh-Hant","zh-Hans","en"].map(function(l){
        return '<button type="button" data-setlang="'+l+'" aria-pressed="'+(state.lang===l)+'">'+(l==="en"?"EN":l==="zh-Hans"?"简体":"繁體")+'</button>';
      }).join("")+'</div>')
    +segRow(t("setMode"),'<div class="seg" role="group">'
      +'<button type="button" data-setmode="simple" aria-pressed="'+(state.mode==="simple")+'">'+esc(t("simpleMode"))+'</button>'
      +'<button type="button" data-setmode="advanced" aria-pressed="'+(state.mode==="advanced")+'">'+esc(t("advancedMode"))+'</button></div>')
    +'<p class="muted">'+esc(state.mode==="advanced"?t("setModeAdv"):t("setModeSimple"))+'</p>'
    +segRow(t("setFont"),'<div class="seg" role="group">'
      +[["normal","fontNormal"],["lg","fontLg"],["xl","fontXl"]].map(function(p){
        return '<button type="button" data-setfont="'+p[0]+'" aria-pressed="'+(state.font===p[0])+'">'+esc(t(p[1]))+'</button>';
      }).join("")+'</div>')
    +segRow(t("setContrast"),'<button type="button" class="btn secondary small switch" id="contrastBtn" aria-pressed="'+!!state.contrast+'">'+esc(state.contrast?t("on"):t("off"))+'</button>')
    +segRow(t("setMotion"),'<button type="button" class="btn secondary small switch" id="motionBtn" aria-pressed="'+!!state.motion+'">'+esc(state.motion?t("on"):t("off"))+'</button>')
    +'</section>'
    +'<section class="card"><h2>'+esc(t("setData"))+'</h2><p>'+esc(t("setDataD"))+'</p>'
    +'<button type="button" class="btn secondary" id="clearBtn">'+esc(t("clearBtn"))+'</button> <span id="clearMsg" role="status"></span></section>'
    +'<section class="card"><h2>'+esc(t("aboutTitle"))+'</h2><p>'+esc(t("aboutD"))+'</p>'
    +'<p class="muted">'+esc(t("offlineNote"))+'</p>'
    +'<p class="muted">'+esc(t("versionLabel"))+' v'+VERSION+'</p></section>';
  if(state.mode==="advanced")h+=advancedBlock();
  return h;
}

function render(){
  applySettings();
  var main=$("#main"), html="";
  try{
    if(view==="home")html=viewHome();
    else if(view==="drills")html=viewDrills();
    else if(view==="play")html=viewPlay();
    else if(view==="result")html=viewResult();
    else if(view==="learn")html=viewLearn();
    else if(view==="help")html=viewHelp();
    else if(view==="settings")html=viewSettings();
  }catch(e){html='<section class="card"><p>'+esc(t("errGeneric"))+'</p></section>';}
  main.innerHTML=html;
  bind();
  applySettings();
}
function goto(v){view=v;stopSpeech();render();window.scrollTo(0,0);$("#main").focus({preventScroll:true});}
function startDrill(id){
  var sc=scenarios().filter(function(s){return s.id===id;})[0];
  if(!sc)return;
  play={sc:sc,step:0,picked:null};
  view="play";stopSpeech();render();window.scrollTo(0,0);
  announce(scText(sc).title);
}

var speaking=false;
function stopSpeech(){try{if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}speaking=false;}
function speak(text){
  if(!window.speechSynthesis)return;
  if(speaking){stopSpeech();render();return;}
  stopSpeech();
  var u=new SpeechSynthesisUtterance(text);
  u.lang=state.lang==="en"?"en-US":(state.lang==="zh-Hans"?"zh-CN":"zh-HK");
  u.rate=0.92;
  var voices=speechSynthesis.getVoices()||[];
  var pref=voices.filter(function(v){return v.lang&&v.lang.toLowerCase().indexOf(u.lang.toLowerCase().slice(0,5))===0;})[0]
        ||voices.filter(function(v){return v.lang&&v.lang.toLowerCase().indexOf("zh")===0;})[0];
  if(pref)u.voice=pref;
  u.onend=function(){speaking=false;var b=$("#listenBtn");if(b)b.textContent=t("listenBtn");};
  speaking=true;
  var b=$("#listenBtn");if(b)b.textContent=t("stopBtn");
  speechSynthesis.speak(u);
}

function fallbackCopy(text,done){
  try{
    var ta=document.createElement("textarea");ta.value=text;ta.setAttribute("readonly","");
    ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);
    ta.select();var ok=document.execCommand("copy");document.body.removeChild(ta);done(!!ok);
  }catch(e){done(false);}
}
function bind(){
  $all("[data-goto]").forEach(function(b){b.onclick=function(){goto(b.getAttribute("data-goto"));};});
  $all("[data-drill]").forEach(function(b){b.onclick=function(){startDrill(b.getAttribute("data-drill"));};});
  $all("[data-filter]").forEach(function(b){b.onclick=function(){state.filter=b.getAttribute("data-filter");save();render();};});
  var sb=$("#startBtn");
  if(sb)sb.onclick=function(){
    var next=scenarios().filter(function(s){return s.rec&&!state.done[s.id];})[0]
          ||scenarios().filter(function(s){return !state.done[s.id];})[0]
          ||scenarios()[0];
    startDrill(next.id);
  };
  $all("[data-choice]").forEach(function(b){b.onclick=function(){
    play.picked=parseInt(b.getAttribute("data-choice"),10);
    render();
    var fb=$(".feedback");if(fb){fb.setAttribute("tabindex","-1");fb.focus({preventScroll:false});}
    announce(play.picked===scText(play.sc).steps[play.step].ans?t("goodHead"):t("gentleHead"));
  };});
  var ns=$("#nextStepBtn");if(ns)ns.onclick=function(){play.step++;play.picked=null;render();window.scrollTo(0,0);};
  var fb2=$("#finishBtn");if(fb2)fb2.onclick=function(){
    state.done[play.sc.id]=Date.now();save();view="result";render();window.scrollTo(0,0);
  };
  var rb=$("#restBtn");if(rb)rb.onclick=function(){goto("home");};
  var sk=$("#skipBtn");if(sk)sk.onclick=function(){goto("drills");};
  var lb=$("#listenBtn");if(lb)lb.onclick=function(){
    var x=scText(play.sc);
    speak(x.title+"。"+x.msg+"。"+x.steps[play.step].q);
  };
  $all("[data-setlang]").forEach(function(b){b.onclick=function(){state.lang=b.getAttribute("data-setlang");save();render();};});
  $all("[data-setmode]").forEach(function(b){b.onclick=function(){state.mode=b.getAttribute("data-setmode");save();render();};});
  $all("[data-setfont]").forEach(function(b){b.onclick=function(){state.font=b.getAttribute("data-setfont");save();render();};});
  var cb=$("#contrastBtn");if(cb)cb.onclick=function(){state.contrast=!state.contrast;save();render();};
  var mb=$("#motionBtn");if(mb)mb.onclick=function(){state.motion=!state.motion;save();render();};
  var cl=$("#clearBtn");if(cl)cl.onclick=function(){
    if(!window.confirm(t("clearConfirm")))return;
    state.done={};save();render();
    var m=$("#clearMsg");if(m)m.textContent=t("cleared");
  };
  var cf=$("#copyFamily");if(cf)cf.onclick=function(){
    var msg=t("familyMsg"), out=$("#copyFamilyMsg");
    function done(ok){if(out)out.textContent=ok?t("familyCopied"):t("familyCopyFail");announce(out?out.textContent:"");}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(msg).then(function(){done(true);},function(){fallbackCopy(msg,done);});}
    else fallbackCopy(msg,done);
  };
  var pf=$("#printFamily");if(pf)pf.onclick=function(){window.print();};
  var pc=$("#printChecklist");if(pc)pc.onclick=function(){window.print();};
  var pd=$("#printDiscuss");if(pd)pd.onclick=function(){window.print();};
}

$all("[data-lang]").forEach(function(b){b.onclick=function(){state.lang=b.getAttribute("data-lang");save();stopSpeech();render();};});
$all("[data-mode]").forEach(function(b){b.onclick=function(){state.mode=b.getAttribute("data-mode");save();render();};});
$all(".tabbar button").forEach(function(b){b.onclick=function(){goto(b.getAttribute("data-view"));};});
document.addEventListener("keydown",function(e){
  if(view!=="play"||!play||play.picked!=null)return;
  var n=parseInt(e.key,10);
  if(n>=1&&n<=3){var btn=$('[data-choice="'+(n-1)+'"]');if(btn)btn.click();}
});

/* Gentle update check: same-origin version.json, at most once a day, offline silent. */
(function(){
  try{
    var key="scamdrill-update";
    var rec=JSON.parse(localStorage.getItem(key)||"{}");
    if(rec.checkedAt&&Date.now()-rec.checkedAt<86400000)return;
    rec.checkedAt=Date.now();localStorage.setItem(key,JSON.stringify(rec));
    fetch("version.json",{cache:"no-store"}).then(function(r){return r.ok?r.json():null;}).then(function(v){
      if(!v||!v.version||v.version===VERSION)return;
      if(rec.skip===v.version)return;
      if(rec.snoozeUntil&&Date.now()<rec.snoozeUntil)return;
      var box=$("#updateBox");
      box.innerHTML='<div class="update-inner" role="status"><span>'+esc(fmt(t("updateAvail"),{v:v.version}))+'</span>'
        +'<button type="button" class="btn small" id="updNow">'+esc(t("updateNow"))+'</button>'
        +'<button type="button" class="btn small secondary" id="updLater">'+esc(t("updateLater"))+'</button>'
        +'<button type="button" class="btn small secondary" id="updSkip">'+esc(t("updateSkip"))+'</button></div>';
      $("#updNow").onclick=function(){window.location.reload();};
      $("#updLater").onclick=function(){rec.snoozeUntil=Date.now()+7*86400000;localStorage.setItem(key,JSON.stringify(rec));box.innerHTML="";};
      $("#updSkip").onclick=function(){rec.skip=v.version;localStorage.setItem(key,JSON.stringify(rec));box.innerHTML="";};
    }).catch(function(){});
  }catch(e){}
})();

if("serviceWorker" in navigator&&location.protocol.indexOf("http")===0){
  navigator.serviceWorker.register("sw.js").catch(function(){});
}
render();
})();
