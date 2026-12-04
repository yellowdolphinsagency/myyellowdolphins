window.YDA=function(H){var e=H.e,card=H.card,head=H.head,V=H.V,day=H.day,call=H.call,setCount=H.setCount,media=H.media,ferr=H.ferr;function known(z){return z==403||z==404||z==429||z=='forbidden'||z=='not_found'}
function clean(t){t=String(t||'A post').replace(/^(Newsroom|Blog):\s*/,'').replace(/\s*\((tip|stelling|cijfer|vraag|statement|number|question)\)$/i,'');return t.charAt(0).toUpperCase()+t.slice(1)}
function safe(u){u=String(u||'');return /^https:\/\//i.test(u)?u:''}
function open(L){return L.filter(function(x){return x&&x.id&&x.s=='open'})}
function count(L){setCount(open(L).length)}
function ini(n){return String(n||'?').split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w.charAt(0)}).join('').toUpperCase()}
function ago(s){var t=Date.parse(s||'');if(!t)return'';var m=Math.round((Date.now()-t)/6e4);if(m<60)return Math.max(1,m)+'m ago';var h=Math.round(m/60);if(h<24)return h+'h ago';var d=Math.round(h/24);return d<14?d+'d ago':day(s)}
function linkify(el,t){String(t||'').split(/(https:\/\/[^\s<>"']+)/).forEach(function(p,j){if(j%2){var a=e('a',null,p);a.href=p;a.target='_blank';a.rel='noopener noreferrer';el.append(a)}else if(p)el.append(document.createTextNode(p))});return el}
function who(name,sub,lib){var w=e('div','ap-who'),av=e('span','ap-av'+(lib?' ap-avlib':''),lib?'YD':ini(name)),t=e('div');av.setAttribute('aria-hidden','true');t.append(e('b',null,name),e('span',null,sub));w.append(av,t);return w}
function kb(n){n=+n||0;return n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
function ftype(x){var m=String(x.mt||''),f=String(x.fn||''),ext=(f.match(/\.([A-Za-z0-9]+)$/)||[])[1]||'';return /^image\//.test(m)?'Image':/pdf/.test(m)?'PDF':/^video\//.test(m)?'Video':ext?ext.toUpperCase()+' file':'File'}
function vcss(){if(document.getElementById('ap-vcss'))return;var st=document.createElement('style');st.id='ap-vcss';st.textContent='.ap-vov{position:fixed;inset:0;z-index:50;background:rgba(10,15,25,.72);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}.ap-vbox{background:#fff;border-radius:14px;padding:14px;width:100%;max-width:960px;max-height:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:10px}.ap-vtop{display:flex;align-items:center;justify-content:space-between;gap:12px}.ap-vtop b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ap-vid{width:100%;max-height:75vh;background:#000;border-radius:8px}';document.head.append(st)}
function getFile(x){return call({a:'apf',id:x.id}).then(function(j){if(!j.ok||!j.b64)throw j.reason||0;var b=atob(j.b64),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);var mt=String(j.mime||x.mt||'application/octet-stream');return{u:URL.createObjectURL(new Blob([a],{type:mt})),mt:mt,name:String(j.name||x.fn||'file')}})}
function getBest(x){return media?media(x.id).then(function(b){return{u:URL.createObjectURL(b),mt:String(b.type||x.mt||'application/octet-stream'),name:String(x.fn||'file')}}).catch(function(z){if(z=='auth')throw z;return getFile(x)}):getFile(x)}
function isVid(x){return /^video\//.test(String(x.mt||''))||/\.(mp4|mov|m4v|webm)$/i.test(String(x.fn||''))}
function player(x){vcss();var nm=String(x.fn||'Video'),ov=e('div','ap-vov'),box=e('div','ap-vbox'),top=e('div','ap-vtop'),cl=e('button','ap-btn ap-sm ap-ghost','Close'),st=e('p','ap-muted','Loading the video…'),url='',back=document.activeElement;
 cl.type='button';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',nm);top.append(e('b',null,nm),cl);box.append(top,st);ov.append(box);document.body.append(ov);cl.focus();
 function close(){document.removeEventListener('keydown',esc);ov.remove();if(url)URL.revokeObjectURL(url);if(back&&back.focus)back.focus()}function esc(ev){if(ev.key=='Escape')close()}
 cl.onclick=close;ov.onclick=function(ev){if(ev.target==ov)close()};document.addEventListener('keydown',esc);
 getBest(x).then(function(f){if(!ov.isConnected){URL.revokeObjectURL(f.u);return}url=f.u;var v=e('video','ap-vid');v.controls=true;v.autoplay=true;v.playsInline=true;v.src=url;v.onerror=function(){st.textContent='This video does not play in your browser. Use Download instead.';st.hidden=false;v.remove()};st.hidden=true;box.append(v)})
 .catch(function(z){if(z=='auth'){close();return}st.textContent=ferr&&known(z)?ferr(z)[1]:'We could not load the video. Please try again in a minute, or use Download.'})}
function fileCard(x){var pv=e('article','ap-li ap-dfile'),hd=e('div','ap-fh'),ic=e('span','ap-fic',{Image:'IMG',PDF:'PDF',Video:'VID',File:'FILE'}[ftype(x)]||ftype(x).split(' ')[0].slice(0,4)),t=e('div');ic.setAttribute('aria-hidden','true');
 t.append(e('b',null,String(x.fn||'File')),e('span',null,[ftype(x),x.sz?kb(x.sz):'',x.v?'Version '+x.v:'',(x.ca||x.ra)?ago(x.ca||x.ra):''].filter(Boolean).join(' · ')));hd.append(ic,t);pv.append(hd);
 var r=e('div','ap-row'),vd=isVid(x),dl=e('button','ap-btn ap-sm'+(vd?' ap-ghost':''),vd?'Download':'Download to review'),st=e('span','ap-muted ap-fst'),view=e('div','ap-fview');dl.type='button';st.setAttribute('role','status');if(vd){var pb=e('button','ap-btn ap-sm','Play video');pb.type='button';pb.onclick=function(){player(x)};r.append(pb)}r.append(dl,st);pv.append(r,view);
 dl.onclick=function(){dl.disabled=true;st.textContent='Preparing the file…';
  getBest(x).then(function(f){var mt=f.mt,u=f.u,j={name:f.name};
   if(/^image\//.test(mt)&&!view.firstChild){var im=e('img','ap-aimg');im.src=u;im.alt=String(x.fn||'');view.append(im)}
   var l=document.createElement('a');l.href=u;l.download=String(j.name||x.fn||'file');document.body.append(l);l.click();l.remove();st.textContent='Downloaded. Open it, then approve or send it back below.';dl.disabled=false})
  .catch(function(z){if(z=='auth')return;dl.disabled=false;st.textContent=ferr&&known(z)?ferr(z)[1]:'We could not fetch the file. Please try again in a minute.'})};
 return pv}
function eur(v){var n=parseFloat(String(v==null?'':v).replace(',','.'));return isNaN(n)?'':new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',minimumFractionDigits:2,maximumFractionDigits:2}).format(n)}
function chk(txt){var w=e('label','ap-ck'),b=e('input');b.type='checkbox';w.append(b,e('span',null,txt));return{w:w,b:b}}
function special(x,oa,lo,done){var bud=x.k=='budget',c=card('ap-apr');
 c.append(e('p','ap-kick',bud?'Third-party budget':'Social Outreach · only you see this'),e('h2','ap-h2',bud?String(x.t||'Third-party budget'):'Your consent for Social Outreach'));
 var CK;if(bud){var b=e('div','ap-li ap-bud'),a=e('p','ap-amt');a.append(e('b',null,eur(x.am)||'Amount to follow'),e('span',null,' excl. VAT'));b.append(e('span','ap-tsub','Amount'),a);
  if(x.b){b.append(e('span','ap-tsub ap-mt','What it covers'),linkify(e('p','ap-atx'),x.b))}c.append(b);
  if(!oa){c.append(e('p','ap-muted ap-mt','The One Approver of your company approves this.'));return c}
  CK=[chk('I approve this third-party budget. I understand these costs fall outside the Sprint Credits and will be invoiced separately.')]}
 else{c.append(e('p','ap-muted','We are ready to start an outreach sequence from your LinkedIn profile. Before we do, we need your consent. Tick all four boxes to give it.'));
  CK=['I confirm the target audience for this sequence is approved by my company.','I authorize YellowDolphins Agency B.V. to execute this automated sequence via my LinkedIn profile.','I authorize the use of my profile identity as the sender for automated follow-up emails to business email addresses.','I authorize the use of Heyreach as the third-party automation platform for this sequence, in accordance with our agreed Data Processing Agreement (DPA).'].map(chk)}
 var cks=e('div','ap-cks');CK.forEach(function(k){cks.append(k.w)});c.append(cks);
 var id='n'+Math.random().toString(36).slice(2,8),l=e('label','ap-l ap-mt','Note for us (optional)'),n=e('textarea','ap-in ap-note');l.htmlFor=n.id=id;n.maxLength=500;n.rows=2;
 var box=e('div','ap-msg'),r=e('div','ap-row'),ok=e('button','ap-btn',bud?'Approve budget':'Give consent'),no=e('button','ap-btn ap-ghost','Decline');ok.type=no.type='button';box.setAttribute('role','status');r.append(ok,no);c.append(l,n,box,r);
 function sync(){ok.disabled=!CK.every(function(k){return k.b.checked})}CK.forEach(function(k){k.b.onchange=sync});sync();
 function go(d){var note=n.value.trim();if(/[<>{}\\]/.test(note)){box.textContent='Please leave out these characters: < > { } \\';box.className='ap-msg on';return}
  ok.disabled=no.disabled=true;box.className='ap-msg';
  call({a:'apd',id:x.id,d:d,note:note,ck:d=='approve'?String(CK.length):''}).then(function(j){if(!j.ok)throw j.reason||0;x.s=d=='approve'?'approved':'rejected';x.n=note;x.da=new Date().toISOString();done(x)})
  .catch(function(z){if(z=='auth')return;no.disabled=false;sync();box.textContent=z=='denied'?'This was already handled. Reload the page to see the latest status.':'That did not work. Please try again in a minute.';box.className='ap-msg on'})}
 ok.onclick=function(){go('approve')};no.onclick=function(){go('reject')};return c}
function item(x,oa,done,lo){if(x.k=='budget'||x.k=='consent')return special(x,oa,lo,done);var lib=x.src=='library',drv=x.src=='drive',c=card('ap-apr');c.append(e('p','ap-kick',drv?x.c:lib?'Post Library · for your team':'LinkedIn post'),e('h2','ap-h2',drv?String(x.t||'File'):clean(x.t)));
 if(drv){c.append(fileCard(x))}else{
 var pv=e('article','ap-li'),hd=e('div','ap-lih');hd.append(who(lib?'Post Library':(x.an||'LinkedIn'),lib?'Your team shares it from their own profile':'Posts on LinkedIn after your OK',lib),e('span','ap-lit','Prepared by YellowDolphins'+((x.ca||x.ra)?' · '+ago(x.ca||x.ra):'')));pv.append(hd);
 var tx=linkify(e('div','ap-atx'),x.b||''),more=e('button','ap-lk ap-more2','…more');more.type='button';pv.append(tx);
 if((x.b||'').length>220){tx.classList.add('ap-clamp');pv.append(more);more.onclick=function(){var cl=tx.classList.toggle('ap-clamp');more.textContent=cl?'…more':'Show less'}}
 var u=safe(x.i);if(u){var im=e('img','ap-aimg');im.src=u;im.alt='';im.loading='lazy';im.referrerPolicy='no-referrer';im.onerror=function(){var a=e('a','ap-more ap-imgfb','Open the image');a.href=u;a.target='_blank';a.rel='noopener noreferrer';im.replaceWith(a)};pv.append(im)}
 if(x.fc){var fc=e('div','ap-fc');fc.append(who(x.an||'LinkedIn','First comment, posted right after the post'),linkify(e('p','ap-fct'),x.fc));pv.append(fc)}
 c.append(pv)}
 if(!oa){c.append(e('p','ap-muted ap-mt','The One Approver of your company approves this.'));return c}
 var id='n'+Math.random().toString(36).slice(2,8),l=e('label','ap-l ap-mt','Note for us (needed when you send it back)'),n=e('textarea','ap-in ap-note');l.htmlFor=n.id=id;n.maxLength=500;n.rows=3;
 var box=e('div','ap-msg'),r=e('div','ap-row'),ok=e('button','ap-btn','Approve'),no=e('button','ap-btn ap-ghost','Send back');ok.type=no.type='button';box.setAttribute('role','status');r.append(ok,no);c.append(l,n,box,r);
 function go(d){var note=n.value.trim();if(d=='reject'&&!note){box.textContent='Tell us in a few words what to change, then send it back.';box.className='ap-msg on';n.focus();return}
  if(/[<>{}\\]/.test(note)){box.textContent='Please leave out these characters: < > { } \\';box.className='ap-msg on';return}
  ok.disabled=no.disabled=true;box.className='ap-msg';
  call({a:'apd',id:x.id,d:d,note:note}).then(function(j){if(!j.ok)throw j.reason||0;x.s=d=='approve'?'approved':'rejected';x.n=note;x.da=new Date().toISOString();done(x)})
  .catch(function(z){if(z=='auth')return;ok.disabled=no.disabled=false;box.textContent=z=='denied'?'This item was already handled, or only The One Approver can decide. Reload the page to see the latest status.':'That did not work. Please try again in a minute.';box.className='ap-msg on'})}
 ok.onclick=function(){go('approve')};no.onclick=function(){go('reject')};return c}
var CATS=['Social Post','Social Outreach','Direct Mail','Publication','Video Asset','Photos','Third-party budget'],ACAT='All',AIX=0,AMSG='';
function vApprove(){var h1=e('h1','ap-h1','Ready for your OK'),ld=e('p','ap-lead','Posts and other work that need your OK. Nothing goes out before you say yes.'),box=e('div');V.append(e('p','ap-kick','Approve'),h1,ld,box);box.append(e('p','ap-muted','Loading…'));var here=location.hash;
 call({a:'apl'}).then(function(j){if(!j.ok)throw 0;if(location.hash!=here)return;if(j.lo){h1.textContent='Your consent';ld.textContent='Only you see this page. Nothing starts before you say yes.'}var L=(Array.isArray(j.items)?j.items:[]).filter(function(x){return x&&x.id&&x.k!='consent'});L.forEach(function(x){x.c=CATS.indexOf(x.c)>-1?x.c:'Social Post';if(x.k=='consent')x.t='Your consent for Social Outreach'});count(L);
  function draw(){box.replaceChildren();count(L);var O=open(L),D=L.filter(function(x){return x.s=='approved'||x.s=='rejected'});
   var cs=CATS.filter(function(c){return O.some(function(x){return x.c==c})});if(ACAT!='All'&&cs.indexOf(ACAT)<0)ACAT='All';
   if(O.length&&cs.length>1){var bar=e('div','ap-tabbar');bar.setAttribute('role','tablist');['All'].concat(cs).forEach(function(c){var n=c=='All'?O.length:O.filter(function(x){return x.c==c}).length,b=e('button','ap-tb'+(ACAT==c?' on':''),c+' · '+n);b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected',ACAT==c?'true':'false');b.onclick=function(){ACAT=c;AIX=0;AMSG='';draw()};bar.append(b)});box.append(bar)}
   var Q=O.filter(function(x){return ACAT=='All'||x.c==ACAT});
   if(AMSG){var m=e('div','ap-msg on ok ap-qmsg',AMSG);m.setAttribute('role','status');box.append(m)}
   if(!Q.length){var c=card();c.append(e('h2','ap-h2','All caught up'),e('p','ap-muted','Nothing waits for your OK right now. We email you as soon as something is ready.'));box.append(c)}
   else{if(AIX>=Q.length)AIX=0;
    if(Q.length>1){var lc=card('ap-qlist');lc.append(e('h2','ap-h2',Q.length+' items wait for your OK'));Q.forEach(function(x,i){var r=e('button','ap-qrow'+(i==AIX?' on':''));r.type='button';var t=e('span','ap-qt');t.append(e('b',null,clean(x.t)),e('span',null,[x.c,x.an!=x.c?x.an:'',x.ra?day(x.ra):''].filter(Boolean).join(' · ')));r.append(t,e('span','ap-qgo',i==AIX?'Reviewing':'Review'));r.onclick=function(){AIX=i;AMSG='';draw();var it=box.querySelector('.ap-apr');if(it)it.scrollIntoView({behavior:'smooth',block:'start'})};lc.append(r)});box.append(lc)}
    var x=Q[AIX],it=item(x,!!j.oa,function(y){AMSG=y.k=='consent'?(y.s=='approved'?'Thank you. Your consent is saved, and we take it from here.':'Declined. We will not run outreach from your profile.'):y.k=='budget'?(y.s=='approved'?'Approved. We go ahead and invoice these costs separately.':'Declined. We get in touch about next steps.'):y.s=='approved'?(y.src=='drive'?'Approved. The file is now with your campaign assets, and we take it from here.':y.src=='library'?'Approved. Your team can now share it from the Post Library.':'Approved. We schedule it for the next free working day at 08:30.'):'Sent back. We pick up your note and come back with a new version.';draw();window.scrollTo(0,0)},!!j.lo);
    if(Q.length>1){var nav=e('div','ap-qnav'),pv=e('button','ap-btn ap-sm ap-ghost','Previous'),nx=e('button','ap-btn ap-sm ap-ghost','Next');pv.type=nx.type='button';pv.disabled=AIX==0;nx.disabled=AIX==Q.length-1;pv.onclick=function(){AIX--;AMSG='';draw()};nx.onclick=function(){AIX++;AMSG='';draw()};nav.append(pv,e('span','ap-muted',(AIX+1)+' of '+Q.length),nx);it.prepend(nav)}
    box.append(it)}
   if(D.length){var h=card();h.append(e('h2','ap-h2','Recently decided'));var all=D.length>8&&!draw.more;D.slice(0,draw.more?40:8).forEach(function(x){var r=e('div','ap-file'),n=e('div','ap-fn');n.append(e('b',null,clean(x.t)),e('span',null,[x.c,x.an!=x.c?x.an:'',x.da?day(x.da):''].filter(Boolean).join(' · ')+(x.n?' · Note: '+x.n:'')));r.append(n,e('span','ap-chip '+(x.s=='approved'?'ap-acc':'ap-wait'),x.s=='approved'?(x.k=='consent'?'Consent given':'Approved'):(x.k=='budget'||x.k=='consent'?'Declined':'Sent back')));h.append(r)});
    if(all){var sm=e('button','ap-lk ap-mt','Show more');sm.type='button';sm.onclick=function(){draw.more=1;draw()};h.append(sm)}box.append(h)}}
  draw()}).catch(function(z){if(z!='auth')box.replaceChildren(e('p','ap-muted','We could not load your approvals. Reload the page, or try again in a few minutes.'))})}
return{vApprove:vApprove,count:count}};
