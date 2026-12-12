// my.YellowDolphins signing page (public, one-time link). Footer script of Webflow page /app/sign. No bundle, no session: a 64-hex token from the link.
(function(){
if(window.top!==window.self){document.documentElement.style.display='none';try{window.top.location=window.self.location.href}catch(_){}return}
var HOOK='/api/sg',TK='yd-sg-t',LOGO='https://cdn.prod.website-files.com/6b12e5defe3a71ad01b8d775/6b12e5defe3a71ad01b8d99d_yellowdolphins-logo.png';
function e(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
var css="html,body{margin:0;background:#F4F5F7}#yd-sg{min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:28px 16px 40px;box-sizing:border-box;font-family:'Open Sans',Arial,sans-serif;color:#141414}#yd-sg *{box-sizing:border-box}"+
".sg-logo{display:block;height:44px;width:auto;max-width:260px;margin:4px auto 22px}.sg-card{width:100%;max-width:760px;background:#fff;border:1px solid #E3E6EB;border-radius:16px;overflow:hidden}.sg-top{background:#1D335B;color:#fff;padding:24px 24px 22px}.sg-kick{margin:0;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#FEC800}"+
".sg-h1{margin:8px 0 0;font-family:'Bebas Neue',Arial,sans-serif;font-weight:400;font-size:44px;line-height:1}.sg-body{padding:22px 24px 26px;display:grid;gap:18px}.sg-p{margin:0;font-size:16px;line-height:26px;color:#333}"+
".sg-box{background:#F4F5F7;border-radius:12px;padding:14px 16px}.sg-box h2{margin:0 0 8px;font-size:15px}.sg-box ul{margin:0;padding:0 0 0 18px;font-size:15px;line-height:24px}"+
".sg-tl{display:block;font-weight:700;font-size:14px;margin:0 0 6px}.sg-terms{width:100%;height:320px;resize:vertical;border:1px solid #C9CED6;border-radius:10px;padding:12px 14px;font:13px/20px 'Open Sans',Arial,sans-serif;color:#333;background:#FAFBFC}"+
".sg-ck{display:flex;gap:12px;align-items:flex-start;font-size:15px;line-height:23px;padding:14px 16px;border:1px solid #C9CED6;border-radius:12px;cursor:pointer}.sg-ck input{width:20px;height:20px;margin:2px 0 0;flex:none}"+
".sg-code{display:grid;gap:10px;border:1px solid #E3E6EB;border-radius:12px;padding:16px}.sg-code label{font-weight:700;font-size:14px}.sg-in{font:700 24px/1 'Open Sans',Arial,sans-serif;letter-spacing:.3em;text-align:center;width:100%;max-width:240px;min-height:54px;border:1px solid #C9CED6;border-radius:10px;padding:0 12px}"+
".sg-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.sg-btn{flex:0 1 auto;display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border-radius:999px;border:0;font:700 16px 'Open Sans',Arial,sans-serif;cursor:pointer}.sg-go{background:#1E6B3A;color:#fff}.sg-alt{background:#fff;color:#1D335B;border:1px solid #1D335B}.sg-btn:disabled{opacity:.55;cursor:default}"+
".sg-lk{background:none;border:0;padding:0;font:600 14px 'Open Sans',Arial,sans-serif;color:#B42318;text-decoration:underline;cursor:pointer}.sg-al{display:none;margin:0;padding:10px 12px;border-radius:10px;background:#FDE8E6;color:#B42318;font-size:14px;font-weight:600}.sg-al.on{display:block}.sg-ok{background:#E5F3EA;color:#1E6B3A}"+
".sg-small{margin:0;font-size:13px;line-height:20px;color:#5B6577}.sg-dec{display:grid;gap:8px}.sg-dec textarea{width:100%;min-height:90px;border:1px solid #C9CED6;border-radius:10px;padding:10px 12px;font:14px/21px 'Open Sans',Arial,sans-serif}"+
".sg-done{padding:44px 26px 34px;text-align:center}.sg-ic{width:68px;height:68px;border-radius:50%;margin:0 auto 16px;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:700}.sg-ic.g{background:#E5F3EA;color:#1E6B3A}.sg-ic.r{background:#FDE8E6;color:#B42318}.sg-ic.n{background:#F4F5F7;color:#5B6577}"+
".sg-done .sg-h1{color:#1D335B;margin:0 0 12px}.sg-done .sg-p{margin:0 0 6px}.sg-pw{margin:0;padding:16px 24px 20px;border-top:1px solid #E3E6EB;text-align:center;font-size:12px;color:#5B6577}.sg-pw a{color:#0A6FA3}.sg-pw img{display:block;margin:0 auto 8px;width:32px;height:32px}"+
"@media(max-width:480px){.sg-h1{font-size:38px}.sg-top,.sg-body{padding-left:18px;padding-right:18px}.sg-btn{width:100%}}";
var st=e('style');st.textContent=css;document.head.append(st);
var R=document.getElementById('yd-app');if(!R){R=e('div');R.id='yd-app';document.body.insertBefore(R,document.body.firstChild)}
var W=e('div');W.id='yd-sg';R.replaceChildren(W);
function isClosed(){try{var o={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',hourCycle:'h23',hour:'2-digit'}).formatToParts(new Date()).forEach(function(p){o[p.type]=+p.value});return o.hour<6}catch(_){return false}}
var TM=/^#?([a-fA-F0-9]{64})/.exec(location.hash||''),T=TM?TM[1].toLowerCase():'';if(/^[a-f0-9]{64}$/.test(T)){try{sessionStorage.setItem(TK,T)}catch(_){}}else{try{T=sessionStorage.getItem(TK)||''}catch(_){T=''}}
try{if(location.hash||location.search)history.replaceState(null,'','/app/sign')}catch(_){}
function post(b){b.t=T;return fetch(HOOK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.text().then(function(t){var j={};try{j=JSON.parse(t)}catch(_){}j._st=r.status;return j})})}
function shell(){var c=e('div','sg-card'),lg=e('img','sg-logo');lg.src=LOGO;lg.alt='YellowDolphins';lg.height=44;W.replaceChildren(lg,c);return c}
function pw(c){var p=e('p','sg-pw'),a=e('a',null,'YellowDolphins Agency B.V.');a.href='https://www.yellowdolphins.io';a.target='_blank';a.rel='noopener';p.append(document.createTextNode('Proudly powered by '),a);c.append(p)}
function msg(ic,cls,h,p){var c=shell(),d=e('div','sg-done');d.append(e('div','sg-ic '+cls,ic),e('h1','sg-h1',h));(Array.isArray(p)?p:[p]).forEach(function(t){d.append(e('p','sg-p',t))});c.append(d);pw(c);document.title='Sign \u00b7 my.YellowDolphins'}
function when(s){var d=new Date(s);if(!s||isNaN(d))return'';try{return d.toLocaleString('en-GB',{timeZone:'Europe/Amsterdam',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'})}catch(_){return d.toLocaleString()}}
function day(s){var d=new Date(s);if(!s||isNaN(d))return'';try{return d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}catch(_){return''}}
var WHAT={msa:'agreement',order:'order',box:'box change'};
function fail(j){var s=j&&j._st,r=j&&j.reason;
 if(r=='signed'||r=='declined'){post({a:'sgg'}).then(function(k){if(k.ok)page(k);else msg('!','n','Already answered','This request was already answered.')}).catch(function(){msg('!','n','Already answered','This request was already answered.')});return}
 if(s==503&&r=='closed'){msg('\u23f8','n','Closed for prep','This page is available again from 6:00 (Amsterdam time). Your link keeps working until then.');return}
 if(r=='gone'||s==404){msg('!','n','This link no longer works','The request was withdrawn or has expired. Questions? Reply to the email you received.');return}
 if(r=='changed'||r=='terms'){msg('!','n','This request has changed','What you were asked to sign has changed since the link was sent. You will receive a new link.');return}
 if(r=='locked'){msg('!','n','This link is locked','Too many wrong codes. For your safety the link no longer works. We have been notified and will contact you.');return}
 if(s==429){msg('!','n','One moment','That was a lot of tries in a short time. Wait a minute and try again.');return}
 if(r=='bad'||s==400){msg('!','n','Something is missing','Open the link from the email again. If that does not work, reply to the email you received.');return}
 msg('!','n','Something went wrong','We could not load this page right now. Try again in a few minutes.')}
function done(j,again){var s=j.st=='signed';msg(s?'\u2713':'\u2715',s?'g':'r',s?'Signed and sealed'+(j.fn?', '+j.fn:''):'Your answer is in',s?[(again?'You already signed this one, ':'You signed ')+'on '+when(j.at)+'.','Your signing record is safe with your contract documents. Time to get cooking.']:[(again?'You already answered this one, ':'You declined ')+'on '+when(j.at)+'.','Thanks for letting us know. We will be in touch soon.'])}
function page(j){document.title='Sign your '+(WHAT[j.kind]||'agreement')+' \u00b7 my.YellowDolphins';
 if(j.st=='signed'||j.st=='declined'){done(j,true);return}
 var c=shell(),top=e('div','sg-top'),what=WHAT[j.kind]||'agreement';top.append(e('p','sg-kick',(j.co||'')+' \u00b7 '+(j.ref||'')),e('h1','sg-h1','Sign your '+what+(j.fn?', '+j.fn:'')));c.append(top);
 var b=e('div','sg-body');c.append(b);
 if(j.req)b.append(e('p','sg-p','Requested by '+j.req+'. As Contract Signer, you sign on behalf of '+String(j.co||'your company').replace(/\.$/,'')+'.'));
 var bx=e('div','sg-box');bx.append(e('h2',null,'What you sign'));var ul=e('ul');(Array.isArray(j.cr)?j.cr:[]).forEach(function(r){if(!r||!r.k)return;var li=e('li');li.append(e('b',null,String(r.k)+': '),document.createTextNode(String(r.v||'')));ul.append(li)});(Array.isArray(j.lines)?j.lines:[]).forEach(function(l){ul.append(e('li',null,String(l)))});ul.append(e('li',null,'Terms & Conditions'));bx.append(ul);b.append(bx);
 var tw=e('div'),tl=e('label','sg-tl','Terms & Conditions'),ta=e('textarea','sg-terms');ta.id='sg-terms';tl.htmlFor='sg-terms';ta.readOnly=true;ta.value=String(j.tx||'');tw.append(tl,ta);b.append(tw);
 var ck=e('label','sg-ck'),cb=e('input');cb.type='checkbox';ck.append(cb,e('span',null,String(j.ck||'I have read and agree to the Terms & Conditions.')));b.append(ck);
 var cd=e('div','sg-code'),lab=e('label',null,'Your code'),inp=e('input','sg-in'),row=e('div','sg-row'),send=e('button','sg-btn sg-alt','Send me a code'),sign=e('button','sg-btn sg-go','Sign');lab.htmlFor='sg-in';inp.id='sg-in';inp.inputMode='numeric';inp.autocomplete='one-time-code';inp.maxLength=6;inp.pattern='[0-9]{6}';inp.placeholder='\u2022\u2022\u2022\u2022\u2022\u2022';send.type=sign.type='button';sign.disabled=true;
 var info=e('p','sg-small',j.mob?'We send a 6-digit code by SMS to '+j.mob+'.':'');info.setAttribute('aria-live','polite');row.append(send,sign);cd.append(lab,inp,info,row,e('p','sg-small','Your code is your signature. To keep things solid for both of us, we log the time, IP address, browser, text check, and a unique fingerprint of your '+what+'. After 5 wrong tries the code stops working.'));b.append(cd);
 var al=e('p','sg-al');al.setAttribute('role','alert');b.append(al);
 function say(t,ok){al.textContent=t;al.className='sg-al on'+(ok?' sg-ok':'')}
 function upd(){sign.disabled=!(cb.checked&&/^[0-9]{6}$/.test(inp.value))}
 cb.onchange=upd;inp.oninput=function(){inp.value=inp.value.replace(/[^0-9]/g,'').slice(0,6);upd()};
 var tm=null;function cool(s){clearInterval(tm);send.disabled=true;var n=s;send.textContent='Send a new code in '+n+'s';tm=setInterval(function(){n--;if(n<=0){clearInterval(tm);send.disabled=false;send.textContent='Send a new code'}else send.textContent='Send a new code in '+n+'s'},1000)}
 send.onclick=function(){send.disabled=true;post({a:'sgc'}).then(function(r){if(r.ok){say('Code sent to '+(r.mob||j.mob)+'. It is valid for 10 minutes.',true);cool(45);inp.focus();return}if(r.reason=='wait'){say('A code was sent less than a minute ago. Check your phone.');cool(45);return}if(r.reason=='mobile'){say('We have no mobile number for you. Reply to the email you received and we will add it.');send.disabled=false;return}if(/^(gone|changed|terms|locked)$/.test(r.reason)||r._st==404||r._st==503){fail(r);return}say('Sending the code failed. Try again in a moment.');send.disabled=false}).catch(function(){say('Sending the code failed. Check your connection and try again.');send.disabled=false})};
 sign.onclick=function(){sign.disabled=true;sign.textContent='Signing\u2026';post({a:'sgv',c:inp.value,k:cb.checked?'1':'0'}).then(function(r){if(r.ok&&r.st=='signed'){done({st:'signed',fn:j.fn,at:r.at});return}sign.textContent='Sign';upd();
   if(r.reason=='wrong'){say('That code is not right. Check the SMS and try again.');inp.select();return}if(r.reason=='expired'||r.reason=='nocode'){say('This code has expired. Send a new code.');return}if(r.reason=='tick'){say('Tick the box to confirm you agree.');return}fail(r)}).catch(function(){sign.textContent='Sign';upd();say('Signing failed. Check your connection and try again.')})};
 var dec=e('div','sg-dec'),dl=e('button','sg-lk','I do not want to sign');dl.type='button';dec.append(dl);b.append(dec);
 dl.onclick=function(){dl.remove();var lt=e('label','sg-small','Want to tell us why? (optional)'),tr=e('textarea');tr.id='sg-why';lt.htmlFor='sg-why';tr.maxLength=500;var r2=e('div','sg-row'),go=e('button','sg-btn sg-alt','Decline');go.type='button';r2.append(go);dec.append(lt,tr,r2);tr.focus();
  go.onclick=function(){go.disabled=true;post({a:'sgd',r:tr.value.replace(/[<>{}\\"]/g,'').slice(0,500)}).then(function(r){if(r.ok){done({st:'declined',at:new Date().toISOString()});return}go.disabled=false;fail(r)}).catch(function(){go.disabled=false;say('Saving failed. Try again in a moment.')})}};
 pw(c)}
if(isClosed()){fail({_st:503,reason:'closed'});return}
if(!/^[a-f0-9]{64}$/.test(T)){fail({_st:400,reason:'bad'});return}
W.append(e('p','sg-small','Loading\u2026'));
post({a:'sgg'}).then(function(j){if(j.ok)page(j);else fail(j)}).catch(function(){fail({})});
})();
