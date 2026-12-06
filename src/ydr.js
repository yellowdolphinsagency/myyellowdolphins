window.YDR=function(H){var e=H.e,card=H.card,head=H.head,V=H.V,MON=H.MON,nf=H.nf,eur=H.eur,day=H.day,ovData=H.ovData,useData=H.useData,isOA=H.isOA,histData=H.histData,teamData=H.teamData,cnData=H.cnData,canCn=H.canCn,cnView=H.cnView,cnChip=H.cnChip,cnWhen=H.cnWhen,cnCss=H.cnCss,tIco=H.tIco||function(x){return x},nudge=H.nudge;
var SN=[],SMW=[],TM=1,SE=null,ML=null;function setOv(j){j=j||{};SE=j.se&&typeof j.se=='object'&&Array.isArray(j.se.m)?j.se:null;ML=j.ml&&typeof j.ml=='object'&&j.ml.mon&&typeof j.ml.mon=='object'&&Object.keys(j.ml.mon).length?j.ml:null;SN=Array.isArray(j.sn)?j.sn:[];SMW=Array.isArray(j.smw)?j.smw:[];TM=j.pi&&+j.pi.t>1?+j.pi.t:1;
 BANDS[1][2]='Reached '+sname(2);BANDS[2][2]='Reached '+sname(3);BANDS[3][2]='Moved to '+sname(6);BANDS[4][2]='Moved to '+sname(7);
 BDEF[1]='Deals that reached '+sname(2)+' for the first time.';BDEF[2]='Deals that reached '+sname(3)+' for the first time.';BDEF[3]='Deals that moved to '+sname(6)+'.';BDEF[4]='Deals that moved to '+sname(7)+'. Lost deals leave the funnel.'}
function sname(n){var f=SN.filter(function(x){return x&&new RegExp('^\\s*'+n+'\\D').test(String(x.n||''))})[0];return f?String(f.n).trim():DSN[n-1]}
function sprob(n){var f=SN.filter(function(x){return x&&new RegExp('^\\s*'+n+'\\D').test(String(x.n||''))})[0];return f&&f.p!=null?+f.p:null}
function smw(n){var f=SMW.filter(function(x){return x&&+x.s==n})[0];return f||null}
function pm(v){return TM>1&&v!=null?' · '+eur(Math.round(v))+' per month':''}
var DSN=['Stage 1','Stage 2','Stage 3','Stage 4','Stage 5','Stage 6 (won)','Stage 7 (lost)'];
function kpiCard(sb,links){var k=sb.k||{},c=card();c.append(e('h2','ap-h2','This month'),e('p','ap-muted','Updated '+day(sb.u)+'.'));var g=e('div','ap-kpis');
 [['Conversations with decision-makers',nf(k.conv),'Previous month '+nf(k.conv_prev),'week','See per week'],['Opportunities, accepted by sales',nf(k.opp),'Previous month '+nf(k.opp_prev),'week','See per week'],['Pipeline value',eur(k.pipe),(TM>1&&k.pm!=null?eur(k.pm)+' per month · ':'')+nf(k.open)+' open deals','pipe','See by stage'],['Weighted pipeline',eur(k.pw),(TM>1&&k.pwm!=null?eur(k.pwm)+' per month · ':'')+'Weighted by win chance','pipe','See by stage'],[TM>1?'Avg. monthly value per opportunity':'Avg. value per opportunity',eur(k.avg),'Previous month '+eur(k.avg_prev),'pipe','See by month']].concat(SE&&SE.m.length&&SE.d28?[['Clicks from Google',nf(SE.d28.c),'Last 28 days · previous '+nf(SE.p28?SE.p28.c:null),'search','See search']]:[]).concat(ML&&mlTile()?[mlTile()]:[]).forEach(function(x){var t=e('div','ap-tile');t.append(e('span',null,x[0]),e('b',null,x[1]),e('span','ap-tsub',x[2]));
  if(links){var a=e('a','ap-more ap-tl',x[4]+' →');a.href='/app/results#'+x[3];t.append(a)}g.append(t)});c.append(g);
 if(links){var r=e('div','ap-row'),a=e('a','ap-more','All results');a.href='/app/results';r.append(a);c.append(r)}return c}
var TOFU=[['Reach','LinkedIn impressions'],['Website visits','Identified companies'],['Signals','Target accounts and people'],['New contacts','Added to the Marketing CRM']];
var BANDS=[['MOFU','Leads','New deals','ap-b1'],['MOFU','Conversations','Reached 2. Discovery','ap-b2'],['BOFU','Opportunities','Reached 3. Sprint Plan','ap-b3'],['BOFU','Won','Moved to 6. Won','ap-b4'],['BOFU','Lost','Moved to 7. Lost','ap-b5']];
function tag(t,n){var g=e('span','ap-tag');g.append(e('i',null,t),document.createTextNode(n));return g}
function funnelCard(sb,start){var F=sb.f||[],c=card();if(!F.length)return null;var top=e('div','ap-ftop');top.append(e('h2','ap-h2','The funnel'));
 var nav=e('div','ap-mnav'),pb=e('button','ap-tb','‹'),nb=e('button','ap-tb','›'),sel=e('select','ap-in ap-msel');pb.type=nb.type='button';pb.setAttribute('aria-label','Previous month');nb.setAttribute('aria-label','Next month');sel.setAttribute('aria-label','Month');
 F.forEach(function(x,i){var o=e('option',null,x[0]);o.value=i;sel.append(o)});sel.value=start!=null&&F[start]?start:F.length-1;nav.append(pb,sel,nb);top.append(nav);
 var body=e('div','ap-funnel'),det=e('div','ap-det'),cc=e('p','ap-muted ap-mt'),open=-1;c.append(top,e('p','ap-muted','Click a stage for details.'),body,det,cc);
 function draw(){var i=+sel.value,x=F[i],pv=i>0?F[i-1]:null;pb.disabled=i==0;nb.disabled=i==F.length-1;body.replaceChildren();det.replaceChildren();
  var tf=e('div','ap-tofu'),tg=e('div','ap-tofug');tf.append(tag('TOFU','Awareness'));TOFU.forEach(function(t,j){var d=e('div','ap-tile');d.append(e('span',null,t[0]),e('b',null,nf(x[j+1])),e('span','ap-tsub',t[1]+(pv?' · prev. '+nf(pv[j+1]):'')));tg.append(d)});tf.append(tg);body.append(tf);
  var drop=null,dl=0,K=x[10];function cv(j){if(!K||!K[j-1])return null;return Math.min(100,Math.round(K[j]/K[j-1]*100))}BANDS.forEach(function(b,j){var v=x[j+5];if(j&&j<4){var pc=cv(j);body.append(e('div','ap-cv',pc==null?'–':pc+'% move on'));if(pc!=null&&(drop==null||pc<dl)){drop=j;dl=pc}}
   var band=e('button','ap-band '+b[3]+(open==j?' on':''));band.type='button';band.setAttribute('aria-expanded',open==j?'true':'false');band.style.width=(j<4?100-(j+1)*9:55)+'%';
   var l=e('div');l.append(tag(b[0],b[1]),e('span','ap-bs',b[2]+(pv?' · prev. month '+nf(pv[j+5]):'')));band.append(l,e('strong',null,nf(v)));band.onclick=function(){open=open==j?-1:j;draw()};body.append(band)});
  if(open>=0){var v=x[open+5],p=pv?pv[open+5]:null,bb=BANDS[open],up=x[open+4],sub=[];if(p!=null&&v!=null){var d=v-p;sub.push('Previous month '+nf(p)+' ('+(d>=0?'+':'')+nf(d)+')')}
   if(open&&open<4&&cv(open)!=null)sub.push(nf(K[open])+' of the '+nf(K[open-1])+' '+BANDS[open-1][1].toLowerCase()+' that came in this month moved on ('+cv(open)+'%)');
   if(open>=3){var w=+x[8]||0,lo=+x[9]||0;if(w+lo)sub.push('Win rate '+Math.round(w/(w+lo)*100)+'% ('+nf(w)+' won, '+nf(lo)+' lost)')}
   det.append(e('b',null,bb[1]+' · '+x[0]+': '+nf(v)),e('p',null,BDEF[open]));if(sub.length)det.append(e('p','ap-muted',sub.join(' · ')))}
  cc.textContent=(drop==null?'Not enough data in '+x[0]+' for a conclusion yet.':'Biggest drop-off for the deals from '+x[0]+': from '+BANDS[drop-1][1].toLowerCase()+' to '+BANDS[drop][1].toLowerCase()+' ('+dl+'% move on).')+(K?' Move-on rates follow the deals that came in this month, so recent months are still in progress.':'')}
 sel.addEventListener('change',draw);pb.onclick=function(){sel.value=Math.max(0,+sel.value-1);draw()};nb.onclick=function(){sel.value=Math.min(F.length-1,+sel.value+1);draw()};draw();return c}
function cohOf(x){var a=Array.isArray(x.ch)?x.ch:null;if(!a)return null;var z=a.filter(function(s){return s&&s.s===0})[0];if(!z)return null;var l=0,w=0;a.forEach(function(s){if(s&&s.s>=1&&s.s<=7){l+=+s.c||0;if(s.s==6)w=+s.c||0}});return[l,+z.r2||0,+z.r3||0,w]}
function fromMon(mon,pi,sb){var ms=(Array.isArray(mon)?mon:[]).filter(function(x){return x&&/^\d{4}-\d{2}$/.test(x.m)}).sort(function(a,b){return a.m.localeCompare(b.m)}).slice(-6);if(!ms.length)return sb;
 var lab=function(m){return MON[+m.slice(5)-1]+' '+m.slice(0,4)},avg=function(x){return x&&x.o?Math.round((x.om!=null?+x.om:(+x.ov||0)/TM)/x.o):null},cur=ms[ms.length-1],prev=ms.length>1?ms[ms.length-2]:null,ok=sb&&sb.k||{};
 return{u:(pi&&pi.u)||new Date().toISOString().slice(0,10),f:ms.map(function(x){return[lab(x.m),x.r,x.v,x.s,x.c,x.l,x.cv,x.o,x.w,x.lo,cohOf(x)]}),
  k:{conv:cur.cv,conv_prev:prev?prev.cv:null,opp:cur.o,opp_prev:prev?prev.o:null,pipe:pi&&pi.v!=null?pi.v:ok.pipe,open:pi&&pi.o!=null?pi.o:ok.open,pm:pi&&pi.m!=null?pi.m:null,pw:pi&&pi.w!=null?pi.w:null,pwm:pi&&pi.wm!=null?pi.wm:null,avg:avg(cur),avg_prev:avg(prev)}}}
var BDEF=['New deals added to your Marketing CRM.','Deals that reached 2. Discovery for the first time.','Deals that reached 3. Sprint Plan for the first time.','Deals that moved to 6. Won.','Deals that moved to 7. Lost. Lost deals leave the funnel.'];
var RTAB='funnel',FSTART=null;
function arr(x){return Array.isArray(x)?x:[]}
function mlab(m){return MON[+m.slice(5)-1]+' '+m.slice(0,4)}
function months(j){return arr(j.mon).filter(function(x){return x&&/^\d{4}-\d{2}$/.test(x.m)}).sort(function(a,b){return a.m.localeCompare(b.m)}).slice(-6)}
function num(v){return v==null||v===''?null:+v}
function pct(a,b){return b?Math.round(a/b*1000)/10+'%':'–'}
function table(cols,rows){var w=e('div','ap-tw'),t=e('table','ap-tbl'),th=e('thead'),tr=e('tr');
 cols.forEach(function(x,i){var h=e('th',i?'ap-num':null,x);h.scope='col';tr.append(h)});th.append(tr);var tb=e('tbody');
 rows.forEach(function(r){var tr=e('tr');r.forEach(function(v,i){var td=e(i?'td':'th',i?'ap-num':null);if(!i)td.scope='row';if(v&&v.nodeType)td.append(v);else td.textContent=v==null?'–':String(v);tr.append(td)});tb.append(tr)});
 t.append(th,tb);w.append(t);return w}
function mlink(label,i,go){var b=e('button','ap-lk',label);b.type='button';b.onclick=function(){go('funnel',i)};return b}
function erChip(en,im){var v=Math.round(en/im*1000)/10;return e('span','ap-chip ap-er '+(v<3?'ap-er-r':v<5?'ap-er-o':'ap-er-g'),v+'%')}
function erCss(){if(document.getElementById('ap-ercss'))return;var st=document.createElement('style');st.id='ap-ercss';st.textContent='.ap-er{font-variant-numeric:tabular-nums;white-space:nowrap}.ap-er-r{background:#FDE8E8;color:#B42318}.ap-er-o{background:#FDECDC;color:#A34F10}.ap-er-g{background:#EAF6EE;color:#1F6B41}.ap-erleg{margin-top:20px}.ap-erl{display:flex;gap:12px;align-items:flex-start;margin:10px 0}.ap-erl .ap-chip{flex:0 0 auto;min-width:86px;text-align:center}.ap-erl p{margin:2px 0 0;font-size:14px;line-height:1.5;color:var(--mut)}@media(max-width:480px){.ap-erl{flex-direction:column;gap:6px}}';document.head.append(st)}
function erLegend(){var w=e('div','ap-erleg');w.append(e('h3','ap-h5','What the engagement rate colors mean'));
 [['ap-er-r','Below 3%','Action needed. The content does not connect enough with your audience, the opening line is weak, or the post contains an external link, which the algorithm often rewards with less reach and interaction.'],['ap-er-o','3% to 5%','On par. You are around the industry average. Your posts perform steadily and reach the right people, but just miss the spark that gets many reactions or shares.'],['ap-er-g','5% and up','Good to excellent. You score above the national and global platform average of 5.2%. Above 7%, a post is among the best performing content on LinkedIn.']].forEach(function(r){var d=e('div','ap-erl');d.append(e('span','ap-chip ap-er '+r[0],r[1]),e('p',null,r[2]));w.append(d)});return w}
var SOC={li:{n:'LinkedIn',c:'#0A66C2',vb:'0 0 63 63',d:'M31.5,63A31.508,31.508,0,0,1,19.239,2.475,31.508,31.508,0,0,1,43.761,60.525,31.3,31.3,0,0,1,31.5,63Zm6.322-31.924a4.221,4.221,0,0,1,1.277.185,3.86,3.86,0,0,1,2.476,3.534c-.036.4-.074,13.414-.075,13.545h6.645V32.714a6.34,6.34,0,0,0-2.292-5.369A9.555,9.555,0,0,0,40,25.786a8.408,8.408,0,0,0-5.512,1.578,3.738,3.738,0,0,0-1.2,1.578V25.814H27.076v0l-.006,0h.007V48.336h6.293V35.344A4.09,4.09,0,0,1,37.822,31.076Zm-22.97-5.262V48.339h8.06V25.814ZM18.884,14.67a4.049,4.049,0,0,0-2.478.855,3.986,3.986,0,0,0-1.439,2.245,4.03,4.03,0,0,0,6.4,4.107,3.984,3.984,0,0,0,1.439-2.245,4.034,4.034,0,0,0-3.925-4.963Z'},ig:{n:'Instagram'},x:{n:'X'},fb:{n:'Facebook'},tt:{n:'TikTok'},yt:{n:'YouTube'}};
function socIco(k,sz){var o=SOC[k]||{n:String(k||'')};if(!o.d){var t=e('span','ap-soct',o.n);return t}var ns='http://www.w3.org/2000/svg',sv=document.createElementNS(ns,'svg'),pa=document.createElementNS(ns,'path');sv.setAttribute('viewBox',o.vb);sv.setAttribute('width',sz||20);sv.setAttribute('height',sz||20);sv.setAttribute('role','img');sv.setAttribute('aria-label',o.n);sv.setAttribute('class','ap-soci');sv.style.color=o.c;pa.setAttribute('d',o.d);pa.setAttribute('fill','currentColor');sv.append(pa);return sv}
function pbcCard(p){var A=arr(p&&p.a).filter(function(x){return x&&x.n});if(!A.length)return null;var c=card();c.append(e('h2','ap-h2','Connected accounts'),e('p','ap-muted','Who we can post for. Once someone connects, their posts start counting in the numbers below.'));var ul=e('ul','ap-pbl'),S={c:['ap-acc','Connected'],i:['ap-pbi','Invited, not connected yet'],x:['ap-pbx','Needs to reconnect'],n:['ap-pbn','Not set up yet']};A.sort(function(a,b){return (+b.c||0)-(+a.c||0)}).forEach(function(x){var li=e('li','ap-pbr'),s=S[x.s]||S.n,nm=e('div','ap-pbn2'),pk=x.p||'li';li.append(socIco(pk,22));nm.append(e('b',null,x.n),e('small',null,+x.c?'Company page':'Personal profile'));li.append(nm,e('span','ap-chip '+s[0],s[1]));if(!+x.c&&(x.s=='i'||x.s=='x')&&nudge){var b=e('button','ap-btn ap-sm ap-ghost','Give a nudge');b.type='button';b.setAttribute('aria-label','Give '+x.n+' a nudge to connect '+((SOC[pk]||{}).n||'LinkedIn'));b.onclick=function(){nudge(x.n,b)};li.append(b)}ul.append(li)});c.append(ul);if(p.u)c.append(e('p','ap-muted ap-mt','Updated '+day(p.u)+'.'));pbcCss();return c}
function pbcCss(){if(document.getElementById('ap-pbcss'))return;var st=document.createElement('style');st.id='ap-pbcss';st.textContent='.ap-pbl{list-style:none;margin:12px 0 0;padding:0}.ap-pbr{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 0;border-top:1px solid var(--line)}.ap-pbr:first-child{border-top:0}.ap-pbn2{flex:1;min-width:160px}.ap-pbn2 b{display:block}.ap-pbn2 small{color:var(--mut);font-size:13px}.ap-pbi{background:#FDECDC;color:#A34F10}.ap-pbx{background:#FDE8E8;color:#B42318}.ap-pbn{background:var(--bg);color:var(--mut)}.ap-pbr .ap-btn{flex:none}.ap-soci{flex:none;display:inline-block;vertical-align:middle}.ap-soch{display:flex;align-items:center;gap:10px}.ap-soct{flex:none;font-size:12px;font-weight:700;color:var(--mut);background:var(--bg);border-radius:999px;padding:2px 8px}';document.head.append(st)}
function socialCard(j,ms,go){erCss();pbcCss();var src=j.src||{},pb=!!src.pb,hr=!!src.hr,c=card();
 var sh=e('h2','ap-h2 ap-soch');if(pb||hr)sh.append(socIco('li',22));sh.append(document.createTextNode('Social engagement'));c.append(sh,e('p','ap-muted',(pb?'LinkedIn, your company and employees together, by month'+(hr?', plus outreach messages and replies':''):'LinkedIn outreach by month: messages sent and replies')+'. Click a month to open it in the funnel.'));
 var cols=['Month'];if(pb)cols.push('Impressions','Reactions','Comments','Reposts','New followers','Engagement rate');if(hr)cols.push('Messages sent','Replies','Reply rate');
 var rows=[];for(var i=ms.length-1;i>=0;i--){var x=ms[i],r=[mlink(mlab(x.m),i,go)],im=num(x.r),en=(num(x.re)||0)+(num(x.co)||0)+(num(x.rp)||0);
  if(pb)r.push(nf(im),nf(num(x.re)),nf(num(x.co)),nf(num(x.rp)),nf(num(x.fo)),im?erChip(en,im):'–');
  if(hr)r.push(nf(num(x.os)),nf(num(x.or)),num(x.os)?pct(num(x.or)||0,num(x.os)):'–');rows.push(r)}
 c.append(rows.length?table(cols,rows):e('p','ap-empty','Monthly numbers show up here after the next nightly update.'));if(pb&&rows.length)c.append(erLegend());
 var em=arr(j.emp);if(pb&&em.length){c.append(e('h3','ap-h5','Per employee · last 30 days'));
  c.append(table(['Employee','Posts','Impressions','Reactions','Comments','Reposts','New followers','Status'],em.map(function(p){return[p.n||'',nf(num(p.p)),nf(num(p.i)),nf(num(p.re)),nf(num(p.co)),nf(num(p.rp)),nf(num(p.fo)),(num(p.p)||0)>=4?e('span','ap-chip ap-acc','Active'):e('span','ap-chip ap-nudge','Needs a nudge')]})));
  c.append(e('p','ap-muted ap-mt','Active means 4 or more posts in the last 30 days. Only posts we schedule for you count.'+(j.eu?' Updated '+day(j.eu)+'.':'')))}
 return c}
function weekCard(wk){var c=card();c.append(e('h2','ap-h2','Per week'),e('p','ap-muted','Conversations and opportunities over the last 12 weeks. Click a week for its numbers.'));
 wk=wk.filter(function(w){return w&&/^\d{4}-\d{1,2}$/.test(w.w)});if(!wk.length){c.append(e('p','ap-empty','Weekly numbers show up here after the next nightly update.'));return c}
 var max=1;wk.forEach(function(w){max=Math.max(max,+w.c||0,+w.o||0)});
 var lg=e('div','ap-leg');lg.append(e('span',null,'Conversations'),e('span',null,'Opportunities'));
 var ch=e('div','ap-wk'),out=e('p','ap-muted ap-mt');function wn(w){return String(+w.split('-')[1])}
 function pick(i){var w=wk[i];out.replaceChildren(e('b',null,'Week '+wn(w.w)+': '),document.createTextNode(nf(+w.c||0)+' conversations · '+nf(+w.o||0)+' opportunities'));[].forEach.call(ch.children,function(b,k){b.classList.toggle('on',k==i);b.setAttribute('aria-pressed',k==i?'true':'false')})}
 wk.forEach(function(w,i){var b=e('button','ap-wkb');b.type='button';b.setAttribute('aria-label','Week '+wn(w.w)+': '+(+w.c||0)+' conversations, '+(+w.o||0)+' opportunities');
  var bars=e('span','ap-wkbars');[[w.c,'ap-wk1'],[w.o,'ap-wk2']].forEach(function(v){var col=e('span','ap-wkc'),n=+v[0]||0,bar=e('i',v[1]);bar.style.height=Math.max(2,Math.round(n/max*130))+'px';col.append(e('em',null,n?String(n):''),bar);bars.append(col)});
  b.append(bars,e('span','ap-wkl',wn(w.w)));b.onclick=function(){pick(i)};ch.append(b)});
 c.append(lg,ch,out);pick(wk.length-1);return c}
function pipeCard(st0,pi,ms){var c=card(),top=e('div','ap-ftop'),sel=e('select','ap-in ap-msel'),body=e('div');top.append(e('h2','ap-h2','Pipeline by stage'),sel);sel.setAttribute('aria-label','Period');
 var o=e('option',null,'Today');o.value='';sel.append(o);for(var i=ms.length-1;i>=0;i--){if(!Array.isArray(ms[i].ch))continue;o=e('option',null,'Deals from '+mlab(ms[i].m));o.value=String(i);sel.append(o)}
 c.append(top,body);
 function draw(){body.replaceChildren();var k=sel.value,x=k===''?null:ms[+k],st=(x?x.ch:st0).filter(function(s){return s&&s.s});
  body.append(e('p','ap-muted',x?'The deals that came in during '+mlab(x.m)+', and where they stand today. Click a stage for details.':'Value of your deals today, open stages first. Click a stage for its share and win chance.'));
  if(!st.length){body.append(e('p','ap-empty','Your pipeline by stage shows up here after the next nightly update.'));return}
  var op=st.filter(function(s){return s.s<6}),cl=st.filter(function(s){return s.s>=6}),tot=0,cnt=0,all=0,max=0;op.forEach(function(s){tot+=+s.v||0;cnt+=+s.c||0});st.forEach(function(s){all+=+s.c||0;max=Math.max(max,+s.v||0)});
  var list=e('div','ap-stgs'),det=e('div','ap-det'),bs=[];
  function row(s,box){var b=e('button','ap-stg'+(s.s==6?' ap-stgw':s.s==7?' ap-stgl':''));b.type='button';var nm=sname(s.s),mw=x?null:smw(s.s),tp=e('span','ap-stgt');tp.append(e('b',null,nm),e('span',null,eur(+s.v||0)+' · '+nf(+s.c||0)+(+s.c==1?' deal':' deals')+(mw&&s.s<6?' · weighted '+eur(+mw.w||0):'')));
   var bar=e('span','ap-stgb'),f=e('i');f.style.width=(max?Math.round((+s.v||0)/max*100):0)+'%';bar.append(f);b.append(tp,bar);bs.push(b);
   b.onclick=function(){bs.forEach(function(y){y.classList.toggle('on',y==b)});var mv=mw?+mw.m:(+s.v||0)/TM,pr=sprob(s.s),t=x?(all?Math.round((+s.c||0)/all*100):0)+'% of the deals from '+mlab(x.m)+pm(mv):s.s<6?(tot?Math.round((+s.v||0)/tot*100):0)+'% of your open pipeline'+pm(mv)+(pr!=null?' · win chance '+pr+'%, weighted '+eur(mw?+mw.w:Math.round((+s.v||0)*pr/100)):''):(s.s==6?'Won so far':'Lost so far')+pm(mv)+' · not part of the open pipeline';det.replaceChildren(e('b',null,nm),e('p',null,t))};box.append(b)}
  op.forEach(function(s){row(s,list)});body.append(list);
  if(cl.length){var cb=e('div','ap-stgs');body.append(e('h3','ap-h5','Closed'),cb);cl.forEach(function(s){row(s,cb)})}
  var w=0,l=0;cl.forEach(function(s){if(s.s==6)w=+s.c||0;else l=+s.c||0});
  body.append(det,e('p','ap-muted ap-mt',x?nf(all)+(all==1?' deal':' deals')+' came in during '+mlab(x.m)+' · '+nf(cnt)+' still open · '+nf(w)+' won · '+nf(l)+' lost.':'Open total '+eur(tot)+(pi&&pi.w!=null?' · weighted '+eur(pi.w):'')+(TM>1&&pi&&pi.m!=null?' · '+eur(pi.m)+' per month':'')+' · '+nf(cnt)+(cnt==1?' open deal':' open deals')+(pi&&pi.u?' · updated '+day(pi.u):'')+'.'))}
 sel.addEventListener('change',draw);draw();return c}
function monthCard(ms,go){var c=card();c.append(e('h2','ap-h2','By month'),e('p','ap-muted','Click a month to open it in the funnel.'));
 var rows=[];for(var i=ms.length-1;i>=0;i--){var x=ms[i],o=num(x.o),wv=num(x.wv),ov=num(x.ov),wm=num(x.wm)!=null?num(x.wm):wv==null?null:wv/TM,om=num(x.om)!=null?num(x.om):(ov||0)/TM,r=[mlink(mlab(x.m),i,go),nf(num(x.cv)),nf(o),nf(num(x.w)),nf(num(x.lo)),eur(wv)];if(TM>1)r.push(wm==null?'–':eur(Math.round(wm)));r.push(o?eur(Math.round(om/o)):'–');rows.push(r)}
 var hd=['Month','Conversations','Opportunities','Won','Lost','Won value'];if(TM>1)hd.push('New monthly revenue');hd.push(TM>1?'Avg. monthly value per opportunity':'Avg. value per opportunity');
 c.append(rows.length?table(hd,rows):e('p','ap-empty','Monthly numbers show up here after the next nightly update.'));return c}
function defCard(soc,tab){var dl3=e('dl','ap-defs');
 var wp=[1,2,3,4,5].map(function(n){var p=sprob(n);return p==null?null:sname(n)+' '+p+'%'}).filter(Boolean),D=[];
 function A(t,k,v){D.push([t,k,v])}
 A('fwp','Lead','A new deal in your Marketing CRM.');A('fwp','Conversation','A deal reaches '+sname(2)+' for the first time.');A('fwp','Opportunity','A deal reaches '+sname(3)+' for the first time.');A('fwp','Won','A deal moves to '+sname(6)+'.');A('fwp','Lost','A deal moves to '+sname(7)+'.');
 A('p','Weighted pipeline','Each open deal counts for its amount times the win chance of its stage'+(wp.length?' ('+wp.join(', ')+')':'')+'. You set the win chances per stage in your Marketing CRM.');if(TM>1)A('p','Monthly amounts','The deal amount divided by the deal term in months.');
 A('fs','Reach','Impressions of LinkedIn posts by your company page and employees.');A('f','Website visits','Companies we identified on your website.');A('fg','Signals','Target accounts and people that show buying signals, such as website visits, LinkedIn engagement, conversations and company changes. Your own team is left out.');
 A('e','Clicks from Google','Clicks on your website in Google Search results. The last three days are not final yet, so they are left out.');A('e','Impressions','How often your website showed up in Google Search results.');A('e','CTR','Clicks divided by impressions.');A('e','Avg. position','The average position of your website in Google Search results. Lower is better: 1 is the top result.');if(SE&&SE.ga){A('e','Visits','Sessions on your website, from all sources.');A('e','Engaged visits','Visits that lasted longer than 10 seconds, viewed two or more pages, or led to a conversion.');A('e','Conversions','Actions on your website that count as a result, such as a form you sent us or a meeting you booked.');A('e','From AI assistants','Visits that came from an AI assistant, such as ChatGPT, Perplexity, Gemini, Copilot or Claude.')}
 A('m','Emails delivered','Emails that reached the inbox server of the recipient.');A('m','Open rate','Unique opens divided by emails delivered. Includes automatic opens by Apple Mail and security scanners.');A('m','Click rate','People who clicked at least one link, divided by emails delivered.');A('m','Click-to-open','People who clicked, divided by people who opened.');A('m','Unsubscribe rate','Unsubscribes divided by emails delivered.');A('m','Bounce rate','Emails that could not be delivered (bounced, blocked or an invalid address), divided by emails sent.');A('m','Email clicks','On your Overview: people who clicked a link in any email this month, with the click rate and new contacts minus unsubscribes.');A('m','Campaigns, Automations, Transactional','Campaigns are newsletters and one-off mailings. Automations are emails sent by your automation flows. Transactional emails are triggered one by one, such as confirmations. Sign-in codes for my.YellowDolphins are left out.');
 if(soc)A('s','Engagement rate','Reactions, comments and reposts divided by impressions.');
 var K={funnel:'f',social:'s',sig:'g',week:'w',pipe:'p',search:'e',mail:'m'}[tab];if(!K)return null;
 D=D.filter(function(d){return d[0].indexOf(K)>-1});if(!D.length)return null;D.push(['','Updates','Every night. The Overview shows the same numbers.']);
 D.forEach(function(d){var w=e('div');w.append(e('dt',null,d[1]),e('dd',null,d[2]));dl3.append(w)});
 var x=e('details','ap-tmm ap-defx'),sm=e('summary');sm.append(e('span','ap-kick','Definitions'));x.append(sm,dl3);return x}
var SF=[['web','Website visits','Companies and people we identified on your website.'],['li','LinkedIn engagement','Likes, comments, follows, profile visits and connection requests.'],['cv','Conversations','Messages, replies and meetings.'],['ad','Ads and campaigns','Engagement with your ads and campaigns.'],['co','Company changes','Job openings, new hires and leavers at accounts.']];
function sigCard(G){var c=card(),M=arr(G.m).filter(function(x){return x&&/^\d{4}-\d{2}$/.test(x.m||'')}).sort(function(a,b){return a.m.localeCompare(b.m)}).slice(-12);
 var top0=e('div','ap-ftop');top0.append(e('h2','ap-h2','Signals'));c.append(top0);var cap=e('p','ap-muted'),body=e('div');c.append(cap,body);
 if(!M.length){cap.textContent='Buying signals from the last 30 days'+(G.u?', updated '+day(G.u):'')+'. Visits from your own team are left out.';body.append(sigBody(G));return c}
 var nav=e('div','ap-mnav'),pb=e('button','ap-tb','‹'),nb=e('button','ap-tb','›'),sel=e('select','ap-in ap-msel');pb.type=nb.type='button';pb.setAttribute('aria-label','Previous month');nb.setAttribute('aria-label','Next month');sel.setAttribute('aria-label','Month');
 M.forEach(function(x,i){var o=e('option',null,mlab(x.m));o.value=i;sel.append(o)});sel.value=M.length-1;nav.append(pb,sel,nb);top0.append(nav);
 function draw(){var i=+sel.value,x=M[i],cur=i==M.length-1;pb.disabled=i==0;nb.disabled=cur;cap.textContent='Buying signals in '+mlab(x.m)+(cur?' so far':'')+(G.u?', updated '+day(G.u):'')+'. Visits from your own team are left out.';body.replaceChildren(sigBody(x))}
 pb.onclick=function(){sel.value=+sel.value-1;draw()};nb.onclick=function(){sel.value=+sel.value+1;draw()};sel.addEventListener('change',draw);draw();return c}
function sigBody(g){var c=document.createDocumentFragment();
 var co=(+g.ao||0)+(+g.ai||0),pe=(+g.po||0)+(+g.pi||0),t=e('div','ap-kpis');
 [['Companies showing interest',nf(co),'Your own company left out'],['From your target group',nf(+g.ai||0),co?pct(+g.ai||0,co)+' of all companies':'No companies yet'],['People showing interest',nf(pe),nf(+g.pi||0)+' from your target group']].forEach(function(x){var d=e('div','ap-tile');d.append(e('span',null,x[0]),e('b',null,x[1]),e('span','ap-tsub',x[2]));t.append(d)});c.append(t);
 var F=arr(g.f),max=1;F.forEach(function(f){max=Math.max(max,(+f.o||0)+(+f.i||0))});var L=e('div','ap-sigs');
 SF.forEach(function(s){var f=F.filter(function(x){return x&&x.k==s[0]})[0]||{},i=+f.i||0,n=i+(+f.o||0),r=e('div','ap-sig'),h=e('div','ap-stgt');h.append(e('b',null,s[1]),e('span',null,n?nf(n)+(n==1?' signal':' signals')+' · '+nf(i)+' from your target group':'No signals yet'));
  var b=e('span','ap-stgb ap-sgb'),a=e('i','ap-sgi'),o=e('i');a.style.width=Math.round(i/max*100)+'%';o.style.width=Math.round((n-i)/max*100)+'%';b.append(a,o);r.append(h,b,e('span','ap-tsub',s[2]));L.append(r)});
 var lg=e('div','ap-leg ap-sleg');lg.append(e('span',null,'Your target group'),e('span',null,'Other companies and people'));c.append(lg,L);
 var top=String(g.top||'').split('|').filter(Boolean);if(top.length){var w=e('div','ap-mt');w.append(e('h3','ap-h5','Target accounts with signals'));var ch=e('div','ap-chips ap-mt');top.forEach(function(n){ch.append(e('span','ap-chip',n))});w.append(ch);c.append(w)}
 return c}
function useCss(){if(document.getElementById('ap-ucss'))return;var st=document.createElement('style');st.id='ap-ucss';st.textContent='.ap-ust{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:16px 0 12px}.ap-ust div{background:var(--bg,#F4F6F8);border-radius:12px;padding:12px 14px}.ap-ust b{display:block;font-size:24px;line-height:1.2;font-variant-numeric:tabular-nums;color:var(--ink,#141414)}.ap-ust span{font-size:13px;color:var(--mut,#5B6577)}.ap-ubar{height:10px;border-radius:99px;background:var(--bg,#F4F6F8);overflow:hidden}.ap-ubar i{display:block;height:100%;background:var(--navy,#1D335B);border-radius:99px}.ap-utw{overflow-x:auto;margin:8px 0 0}.ap-utb{width:100%;border-collapse:collapse;font-size:14px;line-height:1.4}.ap-utb th{text-align:left;font-size:12px;font-weight:700;color:var(--mut,#5B6577);padding:8px 10px;border-bottom:2px solid var(--navy,#1D335B);vertical-align:bottom}.ap-utb td{padding:10px;border-bottom:1px solid var(--line,#E3E6EB);color:var(--ink,#141414);vertical-align:top}.ap-utb .ap-num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.ap-utb td.ap-nw{white-space:nowrap}.ap-utb tr.ap-ux td{background:var(--bg,#F4F6F8);font-weight:700}.ap-us{display:inline-block;font-size:12px;font-weight:700;padding:3px 10px;border-radius:99px;white-space:nowrap}.ap-us-i{background:#E7F0FA;color:#1D335B}.ap-us-b{background:#FDECDC;color:#A34F10}.ap-us-n{background:#EAF6EE;color:#1F6B41}@media(max-width:480px){.ap-ust{grid-template-columns:1fr 1fr 1fr;gap:8px}.ap-ust div{padding:10px}.ap-ust b{font-size:20px}.ap-utb{font-size:13px}.ap-utb th,.ap-utb td{padding:8px 5px}.ap-utb th:first-child,.ap-utb td:first-child{padding-left:0}.ap-utb th:last-child,.ap-utb td:last-child{padding-right:0}.ap-utb th,.ap-utb td{padding:8px 4px}.ap-us{padding:2px 6px;font-size:11px}}.ap-utb th.ap-num{white-space:normal}.ap-usm{display:none;margin-top:4px}@media(max-width:420px){.ap-ucs{display:none}.ap-usm{display:block}}';document.head.append(st)}
var UMON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function uMon(m){var x=/^(\d{4})-(\d{2})/.exec(m||'');return x?UMON[+x[2]-1]+' '+x[1]:m}
function uMonS(m){var x=/^(\d{4})-(\d{2})/.exec(m||'');return x?MON[+x[2]-1]+' '+x[1]:m}
function uDay(s){var x=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||'');return x?(+x[3])+' '+MON[+x[2]-1]+' '+x[1]:''}
function un(v){var n=+v||0;return new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n)}
function useCard(box){useCss();box.replaceChildren(e('p','ap-muted','Loading your usage…'));
 useData().then(function(j){var U=(j.use||[]).filter(function(u){return u&&u.m}).sort(function(a,b){return a.m<b.m?1:-1});box.replaceChildren();
  if(!U.length){var n=card();n.append(e('h2','ap-h2','Usage'),e('p','ap-muted','Your credit usage shows up here after the first monthly update, on the third working day of the month.'));box.append(n);return}
  var u=U[0],c=card(),bud=+u.budget||0,used=+u.used||0,left=+u.left||0;
  c.append(e('h2','ap-h2','Credits this sprint'),e('p','ap-muted',(u.box?u.box+' box · ':'')+'Sprint '+uDay(u.start)+' to '+uDay(u.end)+'. Status at the end of '+uMon(u.m)+'.'));
  var g=e('div','ap-ust');[[nf2(bud),'Credits in this sprint'],[un(used),'Used'],[un(left),'Left']].forEach(function(x){var d=e('div');d.append(e('b',null,x[0]),e('span',null,x[1]));g.append(d)});
  var bar=e('div','ap-ubar'),fi=e('i');fi.style.width=(bud>0?Math.min(100,Math.max(2,Math.round(used/bud*100))):2)+'%';bar.append(fi);bar.setAttribute('role','img');bar.setAttribute('aria-label',(bud>0?Math.round(used/bud*100):0)+'% of the sprint credits used');
  c.append(g,bar);if(+u.extra>0)c.append(e('p','ap-muted ap-mt','Includes '+un(u.extra)+' extra credits.'));box.append(c);
  var m=card();m.append(e('h2','ap-h2','Per month'),e('p','ap-muted','Hours we spent for you each month. Used counts against your credits. On the house is work we did not charge.'));
  var w=e('div','ap-utw'),t=e('table','ap-utb'),hr=e('tr');['Month','Used','To process','On the house'].forEach(function(h,i){var th=e('th',i?'ap-num':null,h);th.scope='col';hr.append(th)});var th0=e('thead');th0.append(hr);var tb=e('tbody');
  U.forEach(function(x){var r=e('tr');r.append(e('td','ap-nw',uMonS(x.m)),e('td','ap-num',un(x.inv)),e('td','ap-num',un(x.bill)),e('td','ap-num',un(x.free)));tb.append(r)});t.append(th0,tb);w.append(t);m.append(w);box.append(m);
  var L=(u.lines||[]).filter(function(l){return l&&l.t!=null});if(L.length){var d=card();d.append(e('h2','ap-h2','What we did in '+uMon(u.m)),e('p','ap-muted','Every activity we logged, with the hours it took.'));
   var w2=e('div','ap-utw'),t2=e('table','ap-utb'),h2=e('tr');['Date','Activity','Hours','Status'].forEach(function(h,i){var th=e('th',i==2?'ap-num':i==3?'ap-ucs':null,h);th.scope='col';h2.append(th)});var hd=e('thead');hd.append(h2);var b2=e('tbody'),tot=0;
   L.forEach(function(l){var r=e('tr'),s=l.s=='invoiced'?['Used','i']:l.s=='billable'?['To process','b']:['On the house','n'],st=e('span','ap-us ap-us-'+s[1],s[0]),td=e('td','ap-ucs'),ta=e('td',null,l.t||''),sm=e('div','ap-usm');td.append(st);sm.append(e('span','ap-us ap-us-'+s[1],s[0]));ta.append(sm);tot+=+l.h||0;r.append(e('td','ap-nw',l.d||''),ta,e('td','ap-num',un(l.h)),td);b2.append(r)});
   var tr=e('tr','ap-ux');tr.append(e('td',null,'Total'),e('td'),e('td','ap-num',un(tot)),e('td','ap-ucs'));b2.append(tr);t2.append(hd,b2);w2.append(t2);d.append(w2);box.append(d)}
 }).catch(function(x){if(x!='auth')box.replaceChildren(e('p','ap-muted','We couldn’t fetch your usage just now. Reload the page, or try again in a few minutes.'))})}
function nf2(v){return un(v)}
function aWhen(s){var d=new Date(s||'');if(isNaN(d))return'';var h=d.getHours(),m=d.getMinutes();return MON[d.getMonth()]+' '+d.getDate()+', '+d.getFullYear()+', '+(h<10?'0':'')+h+':'+(m<10?'0':'')+m}
function aClean(t){t=String(t||'').replace(/^(Newsroom|Blog):\s*/,'').replace(/\s*\((tip|stelling|cijfer|vraag|statement|number|question)\)$/i,'');return t.charAt(0).toUpperCase()+t.slice(1)}
var AMON='';
var CNQ={q:'',s:'',m:'',p:0};
function cnCsv(L){function q(v){v=String(v==null?'':v);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'}var H=['Name','Email','Status','Material','Where','Language','Description','Files','Requested by','Requested at','Email sent at','Opened at','Decided at','IP (masked)','Device','Text version'],R=[H.map(q).join(',')];
 L.forEach(function(x){R.push([x.n,x.e,x.st,x.m,x.u,x.l,x.d,x.fc,x.b,x.c,x.sa,x.oa,x.da,x.ip,x.ua,x.tv].map(q).join(','))});
 var b=new Blob(['\ufeff'+R.join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='consents-'+new Date().toISOString().slice(0,10)+'.csv';document.body.append(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
function cnCard(slot){if(!cnData)return;cnCss&&cnCss();var c=card();c.append(e('h2','ap-h2','Consents'),e('p','ap-muted','People who approved or declined the use of their photos and videos. Open one to see the full audit trail.'));var body=e('div');body.append(e('p','ap-muted','Loading consents…'));c.append(body);slot.append(c);
 cnData().then(function(o){if(o.nb||(!o.sv&&!o.c.length)){c.remove();return}var A=o.c.filter(function(x){return x.st=='approved'||x.st=='declined'}).sort(function(a,b){return String(b.da||'')>String(a.da||'')?1:-1});body.replaceChildren();
  var ap=A.filter(function(x){return x.st=='approved'}).length,g=e('div','ap-tiles');g.style.gridTemplateColumns='repeat(auto-fit,minmax(140px,1fr))';sTile(g,'Approved',nf(ap),'Valid until withdrawn');sTile(g,'Declined',nf(A.length-ap),'Not to be used');sTile(g,'Waiting',nf(o.c.filter(function(x){return /^(open|sent|opened)$/.test(x.st)}).length),'Under Requests');body.append(g);
  if(!A.length){body.append(e('p','ap-empty','No decisions yet. As soon as someone approves or declines, it shows up here.'));return}
  var bar=e('div');bar.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 6px;align-items:center';
  var qi=e('input','ap-in');qi.type='search';qi.placeholder='Search name or email';qi.setAttribute('aria-label','Search consents');qi.value=CNQ.q;qi.style.cssText='flex:1 1 200px;max-width:320px';
  var ss=e('select','ap-in');ss.setAttribute('aria-label','Status');[['','All decisions'],['approved','Approved'],['declined','Declined']].forEach(function(z){var op=e('option',null,z[1]);op.value=z[0];ss.append(op)});ss.value=CNQ.s;ss.style.maxWidth='200px';
  var ms=e('select','ap-in');ms.setAttribute('aria-label','Material');var o0=e('option',null,'All material');o0.value='';ms.append(o0);A.map(function(x){return x.m}).filter(function(v,i,a){return v&&a.indexOf(v)==i}).forEach(function(m){var op=e('option',null,m);op.value=m;ms.append(op)});ms.value=CNQ.m;ms.style.maxWidth='200px';
  bar.append(qi,ss,ms);if(o.oa){var cx=e('button','ap-btn ap-sm ap-ghost','Export CSV');cx.type='button';cx.onclick=function(){cnCsv(flt())};bar.append(cx)}body.append(bar);
  var list=e('div'),pg=e('div');pg.style.cssText='display:flex;gap:8px;align-items:center;justify-content:flex-end;margin-top:10px;font-size:14px';body.append(list,pg);
  function flt(){var q=CNQ.q.trim().toLowerCase();return A.filter(function(x){return (!CNQ.s||x.st==CNQ.s)&&(!CNQ.m||x.m==CNQ.m)&&(!q||String(x.n||'').toLowerCase().indexOf(q)>-1||String(x.e||'').toLowerCase().indexOf(q)>-1)})}
  function draw(){var L=flt(),np=Math.max(1,Math.ceil(L.length/25));if(CNQ.p>=np)CNQ.p=np-1;list.replaceChildren();pg.replaceChildren();
   if(!L.length)list.append(e('p','ap-empty','Nothing matches. Clear the search or pick another filter.'));
   L.slice(CNQ.p*25,CNQ.p*25+25).forEach(function(x){var r=e('div','ap-cnrow'),tx=e('div','ap-rqt'),a=e('div','ap-cnact'),v=e('button','ap-btn ap-sm ap-ghost','View');v.type='button';v.onclick=function(){cnView(x)};
    tx.append(e('b',null,(x.n||x.e)+(x.n&&x.e?' · '+x.e:'')),e('span','ap-tkd',[x.m,x.u,cnWhen(x.da)].filter(Boolean).join(' · ')));a.append(cnChip(x.st),v);r.append(tx,a);list.append(r)});
   if(np>1){var pv=e('button','ap-btn ap-sm ap-ghost','Previous'),nx=e('button','ap-btn ap-sm ap-ghost','Next');pv.type=nx.type='button';pv.disabled=CNQ.p==0;nx.disabled=CNQ.p>=np-1;pv.onclick=function(){CNQ.p--;draw()};nx.onclick=function(){CNQ.p++;draw()};pg.append(pv,e('span',null,'Page '+(CNQ.p+1)+' of '+np),nx)}}
  qi.oninput=function(){CNQ.q=qi.value;CNQ.p=0;draw()};ss.onchange=function(){CNQ.s=ss.value;CNQ.p=0;draw()};ms.onchange=function(){CNQ.m=ms.value;CNQ.p=0;draw()};draw()
 }).catch(function(z){if(z=='role')c.remove();else if(z!='auth')body.replaceChildren(e('p','ap-muted','We couldn’t fetch your consents just now. Try again in a few minutes.'))})}
function apprCard(box){useCss();if(!(isOA&&isOA()&&histData)){box.replaceChildren();cnCard(box);return}box.replaceChildren(e('p','ap-muted','Loading your approvals…'));
 Promise.all([histData(),teamData?teamData().catch(function(){return null}):Promise.resolve(null)]).then(function(r){var j=r[0],P=r[1],N={};((P&&P.team)||[]).forEach(function(t){if(t&&t.id!=null)N[String(t.id)]=[t.fn,t.ln].filter(Boolean).join(' ')});
  var H=(j.h||[]).filter(function(x){return x&&x.id}),C=H.filter(function(x){return x.k=='consent'}),D=H.filter(function(x){return x.k!='consent'&&x.da});box.replaceChildren();cnCard(box);
  var c=card();c.append(e('h2','ap-h2','Social Outreach consent'),e('p','ap-muted','Who gave consent to run outreach from their LinkedIn profile, and when.'));
  if(!C.length)c.append(e('p','ap-empty','Nobody’s been asked for consent yet.'));else C.sort(function(a,b){return String(b.da||b.ra||'')>String(a.da||a.ra||'')?1:-1}).forEach(function(x){var st={open:['Waiting','ap-wait'],approved:['Consent given','ap-acc'],rejected:['Declined','ap-wait'],withdrawn:['Withdrawn','ap-wait']}[x.s]||[x.s,'ap-wait'],r=e('div','ap-file'),n=e('div','ap-fn'),ch=e('span','ap-chip '+st[1],st[0]);ch.style.whiteSpace='nowrap';n.append(e('b',null,N[String(x.cid)]||'Colleague'),e('span',null,x.s=='open'?'Asked '+aWhen(x.ra):aWhen(x.da)));r.append(n,ch);c.append(r)});
  box.append(c);
  var d=card();d.append(e('h2','ap-h2','Decisions'),e('p','ap-muted','Everything your company approved, declined or sent back in the last months.'));
  if(!D.length){d.append(e('p','ap-empty','No decisions yet. They show up here as soon as something is approved or sent back.'));box.append(d);return}
  var ms=[];D.forEach(function(x){var m=String(x.da).slice(0,7);if(ms.indexOf(m)<0)ms.push(m)});ms.sort().reverse();if(ms.indexOf(AMON)<0)AMON='';
  var sel=e('select','ap-in ap-ysel');sel.setAttribute('aria-label','Month');var o0=e('option',null,'All months');o0.value='';sel.append(o0);ms.forEach(function(m){var o=e('option',null,uMon(m));o.value=m;sel.append(o)});sel.value=AMON;sel.onchange=function(){AMON=sel.value;draw()};sel.style.cssText='max-width:220px;margin:8px 0 4px';d.append(sel);
  var slot=e('div');d.append(slot);box.append(d);
  function draw(){slot.replaceChildren();D.filter(function(x){return !AMON||String(x.da).slice(0,7)==AMON}).forEach(function(x){var ok=x.s=='approved',lab=ok?'Approved':(x.k=='budget'?'Declined':'Sent back'),r=e('div','ap-file'),n=e('div','ap-fn'),ch=e('span','ap-chip '+(ok?'ap-acc':'ap-wait'),lab);ch.style.whiteSpace='nowrap';n.append(e('b',null,aClean(x.t)||'Item'),e('span',null,[x.c,x.an&&x.an!=x.c?x.an:'',aWhen(x.da),x.db?'by '+String(x.db).split('@')[0]:''].filter(Boolean).join(' · ')));if(x.n){var q=e('span',null,'Note: '+x.n);q.style.cssText='display:block;font-style:italic';n.append(q)}r.append(n,ch);slot.append(r)})}
  draw()}).catch(function(x){if(x!='auth')box.replaceChildren(e('p','ap-muted','We couldn’t fetch your approvals just now. Reload the page, or try again in a few minutes.'))})}
function pct(v){return v==null?'–':(Math.round(v*1000)/10).toLocaleString('en-GB')+'%'}
function pos1(v){return v==null?'–':(Math.round(v*10)/10).toLocaleString('en-GB')}
function dlt(a,b,lowGood){if(a==null||b==null||!b)return'';var d=(a-b)/b,up=d>0;if(Math.abs(d)<0.005)return' · same as before';return' · '+(up?'up ':'down ')+Math.round(Math.abs(d)*100)+'%'+(lowGood?(up?' (lower is better)':''):'')}
function sTile(g,lab,val,sub){var t=e('div','ap-tile');t.append(e('span',null,lab),e('b',null,val),e('span','ap-tsub',sub));g.append(t)}
function sBars(M,key,label){var w=e('div','ap-sbars'),mx=1;M.forEach(function(x){mx=Math.max(mx,+x[key]||0)});
 M.forEach(function(x){var b=e('div','ap-sb'),v=+x[key]||0,f=e('i');f.style.height=Math.max(2,Math.round(v/mx*100))+'%';b.title=mlab(x.ym)+': '+nf(v)+' '+label;b.setAttribute('aria-label',mlab(x.ym)+': '+nf(v)+' '+label);b.append(e('em',null,nf(v)),f,e('span',null,MON[+x.ym.slice(5)-1].slice(0,1)));w.append(b)});return w}
function sCss(){if(document.getElementById('ap-scss'))return;var st=e('style');st.id='ap-scss';st.textContent=".ap-sbars{display:flex;gap:4px;align-items:flex-end;height:150px;margin-top:16px;overflow-x:auto}.ap-sb{flex:1 0 18px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}.ap-sb i{display:block;width:70%;max-width:22px;background:var(--navy);border-radius:4px 4px 0 0}.ap-sb:last-child i{background:#0A6FA3}.ap-sb em{font-style:normal;font-size:10px;color:var(--mut);line-height:14px}.ap-sb span{font-size:11px;color:var(--mut);line-height:16px;margin-top:2px}.ap-sh{margin-top:22px!important}.ap-src{margin:10px 0 0;font-size:14px;color:var(--mut)}";document.head.append(st)}
function searchCards(S){sCss();var out=[],c=card(),d=S.d28||{},p=S.p28||{},M=arr(S.m);
 c.append(e('h2','ap-h2','How people find you'),e('p','ap-muted','Your website in Google Search'+(S.site?' ('+S.site+')':'')+'. '+(d.to?'Last 28 days, up to '+day(d.to)+'.':'')));
 if(!M.length){c.append(e('p','ap-empty','Search figures show up here once Google has data for your website. That can take a few days after we connect it.'));out.push(c)}
 else{var g=e('div','ap-kpis');sTile(g,'Clicks from Google',nf(d.c),'Previous 28 days '+nf(p.c)+dlt(d.c,p.c));sTile(g,'Impressions',nf(d.i),'Previous 28 days '+nf(p.i)+dlt(d.i,p.i));sTile(g,'CTR',pct(d.ctr),'Previous 28 days '+pct(p.ctr));sTile(g,'Avg. position',pos1(d.p),'Previous 28 days '+pos1(p.p)+'. Lower is better');c.append(g);
  var M16=M.slice(-16);c.append(e('h3','ap-h3 ap-sh','Clicks per month'),e('p','ap-muted','The latest month is still running.'),sBars(M16,'c','clicks'));
  var rows=M16.slice().reverse().map(function(x){return[mlab(x.ym),nf(x.c),nf(x.i),pct(x.i?x.c/x.i:null),pos1(x.p)]});c.append(table(['Month','Clicks','Impressions','CTR','Avg. position'],rows));out.push(c);
  var q=card();q.append(e('h2','ap-h2','What people search for'),e('p','ap-muted','The searches that brought you the most clicks in the last 28 days.'));var Q=arr(S.q);
  q.append(Q.length?table(['Search','Clicks','Impressions','Avg. position'],Q.map(function(r){return[String(r[0]),nf(r[1]),nf(r[2]),pos1(r[3])]})):e('p','ap-empty','Not enough searches yet in the last 28 days.'));
  var P=arr(S.pg);q.append(e('h3','ap-h3 ap-sh','Pages people land on'));q.append(P.length?table(['Page','Clicks','Impressions'],P.map(function(r){return[String(r[0]),nf(r[1]),nf(r[2])]})):e('p','ap-empty','Not enough clicks yet in the last 28 days.'));out.push(q)}
 if(S.ga){var a=card(),G=arr(S.ga.m);a.append(e('h2','ap-h2','What they do next'),e('p','ap-muted','Visits to your website from all sources, and what came out of them.'));
  if(!G.length){a.append(e('p','ap-empty','Website figures show up here a day or two after tracking starts.'));out.push(a);return out}
  var L=G[G.length-1],P2=G.length>1?G[G.length-2]:null,g2=e('div','ap-kpis'),now=new Date(),cur=L.ym==now.getFullYear()+'-'+('0'+(now.getMonth()+1)).slice(-2),LL=mlab(L.ym)+(cur?' so far':'');
  sTile(g2,'Visits',nf(L.s),LL+(P2?' · '+mlab(P2.ym)+' '+nf(P2.s):''));sTile(g2,'Engaged visits',nf(L.e),L.s?Math.round(L.e/L.s*100)+'% of visits':'–');sTile(g2,'Conversions',nf(L.k),LL+(P2?' · '+mlab(P2.ym)+' '+nf(P2.k):''));sTile(g2,'From AI assistants',nf(L.ai),LL+(P2?' · '+mlab(P2.ym)+' '+nf(P2.ai):''));a.append(g2);
  var ch=Object.keys(L.ch||{}).map(function(k){return[k,+L.ch[k]||0]}).sort(function(x,y){return y[1]-x[1]});
  if(ch.length){a.append(e('h3','ap-h3 ap-sh','Where visits came from in '+LL));a.append(table(['Channel','Visits','Share'],ch.map(function(r){return[r[0],nf(r[1]),L.s?Math.round(r[1]/L.s*100)+'%':'–']})))}
  var src=arr(S.ga.src);if(src.length)a.append(e('p','ap-src','AI assistants that sent visitors: '+src.map(function(r){return String(r[0])+' ('+nf(r[1])+')'}).join(', ')+'.'));
  a.append(e('h3','ap-h3 ap-sh','By month'),table(['Month','Visits','Engaged','Conversions','From AI assistants'],G.slice().reverse().map(function(x){return[mlab(x.ym),nf(x.s),nf(x.e),nf(x.k),nf(x.ai)]})));out.push(a)}
 return out}
var MTYPE='all',MTN=[['all','All email'],['c','Campaigns'],['a','Automations'],['t','Transactional']];
function mlOk(x){return x&&typeof x=='object'&&x.mon&&typeof x.mon=='object'}
function mlMon(){return Object.keys(ML.mon).sort()}
function mlGet(m,t){var o=ML.mon[m]||{},r={s:0,d:0,uo:0,uc:0,b:0,u:0,sp:0};
 function add(x,sent){if(!x)return;r.s+=+(sent?x[sent]:x.s)||0;r.d+=+x.d||0;r.uo+=+x.uo||0;r.uc+=+x.uc||0;r.b+=(+x.hb||0)+(+x.sb||0)+(+x.bl||0)+(+x.iv||0);r.u+=+x.u||0;r.sp+=+x.sp||0}
 if(t=='all'||t=='c')add(o.c);if(t=='all'||t=='a')add(o.a);if(t=='all'||t=='t')add(o.t,'r');r.nc=+o.nc||0;return r}
function rt(a,b){return b?Math.min(1,a/b):null}
function pp(a,b){if(a==null||b==null)return'';var d=Math.round((a-b)*1000)/10;if(Math.abs(d)<0.1)return' · same as before';return' · '+(d>0?'up ':'down ')+Math.abs(d).toLocaleString('en-GB')+' pt'}
function mlCss(){if(document.getElementById('ap-mlcss'))return;var st=e('style');st.id='ap-mlcss';st.textContent='.ap-mtype{margin:0 0 4px}.ap-ins{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px}.ap-ins li{background:var(--bg);border-radius:10px;padding:10px 14px;font-size:14px;line-height:22px;border-left:4px solid var(--navy)}.ap-ins li.g{border-left-color:#1E6B3A}.ap-ins li.o{border-left-color:#F19034}.ap-ins li.r{border-left-color:#B42318}.ap-sb.alt i{background:#F19034}.ap-sb.alt:last-child i{background:#F3A15C}';document.head.append(st)}
function mlTile(){if(!mlOk(ML))return null;var M=mlMon();if(!M.length)return null;var L=M[M.length-1],P=M.length>1?M[M.length-2]:null,a=mlGet(L,'all'),p=P?mlGet(P,'all'):null;
 return['Email clicks',nf(a.uc),(a.d?pct(rt(a.uc,a.d))+' click rate · ':'')+(a.nc-a.u>=0?'+':'')+nf(a.nc-a.u)+' net contacts','mail','See mailing']}
function mailCards(){sCss();mlCss();var out=[],M=mlMon(),c=card();
 c.append(e('h2','ap-h2','Email at a glance'),e('p','ap-muted','All email from your Marketing CRM, updated every night'+(ML.u?' (last update '+day(ML.u)+')':'')+'. Sign-in codes for my.YellowDolphins are left out.'));
 var tb=e('div','ap-tabbar ap-mtype');tb.setAttribute('role','tablist');tb.setAttribute('aria-label','Type of email');c.append(tb);var body=e('div');c.append(body);out.push(c);
 var x2=card(),x3=card(),x4=card();out.push(x2,x3,x4);
 function draw(){tb.replaceChildren();MTN.forEach(function(t){var b=e('button','ap-tb'+(MTYPE==t[0]?' on':''),t[1]);b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected',MTYPE==t[0]?'true':'false');b.onclick=function(){MTYPE=t[0];draw()};tb.append(b)});
  body.replaceChildren();x2.replaceChildren();x3.replaceChildren();x4.replaceChildren();
  var L=M[M.length-1],P=M.length>1?M[M.length-2]:null,a=mlGet(L,MTYPE),p=P?mlGet(P,MTYPE):{s:0,d:0,uo:0,uc:0,b:0,u:0,sp:0},LL=mlab(L)+' so far',PL=P?mlab(P):'';
  var g=e('div','ap-kpis'),orr=rt(a.uo,a.d),cr=rt(a.uc,a.d),ctor=rt(a.uc,a.uo),ur=rt(a.u,a.d),br=rt(a.b,a.s||a.d);
  sTile(g,'Emails delivered',nf(a.d),LL+(P?' · '+PL+' '+nf(p.d):''));
  sTile(g,'Open rate',pct(orr),'Unique opens'+pp(orr,rt(p.uo,p.d)));
  sTile(g,'Click rate',pct(cr),'Unique clicks '+nf(a.uc)+pp(cr,rt(p.uc,p.d)));
  sTile(g,'Click-to-open',pct(ctor),'Clicks among openers'+pp(ctor,rt(p.uc,p.uo)));
  sTile(g,'Unsubscribe rate',pct(ur),nf(a.u)+' unsubscribed'+pp(ur,rt(p.u,p.d)));
  sTile(g,'Bounce rate',pct(br),nf(a.b)+' not delivered'+pp(br,rt(p.b,p.s||p.d)));
  if(MTYPE=='all')sTile(g,'New contacts',nf(a.nc),'Net '+(a.nc-a.u>=0?'+':'')+nf(a.nc-a.u)+' after unsubscribes');
  body.append(g);
  var ins=[],ny=M.slice(-13),tot=ny.map(function(m){return mlGet(m,MTYPE)});
  if(P&&cr!=null&&rt(p.uc,p.d)!=null){var d=cr-rt(p.uc,p.d);if(Math.abs(d)>=0.005)ins.push([d>0?'g':'o','Your click rate is '+(d>0?'up ':'down ')+(Math.round(Math.abs(d)*1000)/10).toLocaleString('en-GB')+' points compared with '+PL+'.'])}
  if(br!=null&&br>0.02)ins.push(['r','More than 2% of your emails bounced this month. Time to clean up the addresses in your Marketing CRM.']);
  if(ur!=null&&ur>0.005)ins.push(['o','Unsubscribes are above 0.5% this month. Check whether the frequency and the topics still fit your audience.']);
  if(a.sp>0)ins.push(['r',nf(a.sp)+(a.sp==1?' person':' people')+' marked an email as spam this month. Keep an eye on this: it hurts delivery for everyone on your list.']);
  var best=null;tot.forEach(function(r,i){var v=rt(r.uc,r.d);if(r.d>=10&&v!=null&&(!best||v>best[1]))best=[ny[i],v]});if(best&&best[0]!=L)ins.push(['g','Your best month for clicks was '+mlab(best[0])+', with a click rate of '+pct(best[1])+'.']);
  if(MTYPE=='all'&&a.nc>0)ins.push(['g',nf(a.nc)+' new '+(a.nc==1?'contact':'contacts')+' joined your Marketing CRM this month.']);
  if(!ins.length)ins.push(['','Nothing that needs your attention right now.']);
  var ul=e('ul','ap-ins');ins.slice(0,4).forEach(function(i){ul.append(e('li',i[0],i[1]))});body.append(e('h3','ap-h3 ap-sh','What stands out'),ul);
  body.append(e('p','ap-src','Opens include automatic opens by Apple Mail and some security scanners, so the open rate runs high. Clicks are the better sign of real interest.'));
  var MS=ny.map(function(m,i){var r=tot[i];return{ym:m,d:r.d,uc:r.uc,nc:r.nc,u:r.u}});
  x2.append(e('h2','ap-h2','By month'),e('p','ap-muted','The last 13 months. The latest month is still running.'),e('h3','ap-h3 ap-sh','Emails delivered'),sBars(MS,'d','delivered'),e('h3','ap-h3 ap-sh','Unique clicks'),sBars(MS,'uc','clicks'));
  x2.append(table(['Month','Delivered','Open rate','Click rate','Unsubscribed','Not delivered'],ny.slice().reverse().map(function(m,i){var r=tot[tot.length-1-i];return[mlab(m),nf(r.d),pct(rt(r.uo,r.d)),pct(rt(r.uc,r.d)),nf(r.u),nf(r.b)]})));
  if(MTYPE=='all'){x2.append(e('h3','ap-h3 ap-sh','Contacts in and out'),table(['Month','New contacts','Unsubscribed','Net'],ny.slice().reverse().map(function(m,i){var r=tot[tot.length-1-i];return[mlab(m),nf(r.nc),nf(r.u),(r.nc-r.u>=0?'+':'')+nf(r.nc-r.u)]})))}
  if(MTYPE=='all'||MTYPE=='c'){var C=arr(ML.camps);x3.append(e('h2','ap-h2','Campaigns'),e('p','ap-muted','Newsletters and one-off mailings in the last 13 months, best click rate first.'));
   if(!C.length)x3.append(e('p','ap-empty','No campaigns sent in the last 13 months.'));else x3.append(table(['Campaign','Sent','Delivered','Open rate','Click rate','Unsubscribed'],C.slice().sort(function(p1,p2){return(rt(p2.uc,p2.d)||0)-(rt(p1.uc,p1.d)||0)}).slice(0,15).map(function(r){return[String(r.sj||r.n),day(r.dt),nf(r.d),pct(rt(r.uo,r.d)),pct(rt(r.uc,r.d)),nf(r.u)]})))}
  if(MTYPE=='all'||MTYPE=='a'){var W={};ny.forEach(function(m){var o=ML.mon[m]||{};arr(o.a&&o.a.w).forEach(function(w){var k=String(w.i),z=W[k]||(W[k]={n:w.n,d:0,uo:0,uc:0,u:0});z.d+=+w.d||0;z.uo+=+w.uo||0;z.uc+=+w.uc||0;z.u+=+w.u||0})});
   var WL=Object.keys(W).map(function(k){return W[k]}).sort(function(p1,p2){return p2.d-p1.d});x4.append(e('h2','ap-h2','Automations'),e('p','ap-muted','Emails your automations sent in the last 13 months.'));
   x4.append(WL.length?table(['Automation','Delivered','Open rate','Click rate','Unsubscribed'],WL.map(function(r){return[String(r.n).replace(/^.*\s-\s[A-Za-z]+\s-\s(?:[A-Z]+:\s*)?/,'').replace(/^\d+\s+[A-Z]+:\s*/,'')||String(r.n),nf(r.d),pct(rt(r.uo,r.d)),pct(rt(r.uc,r.d)),nf(r.u)]})):e('p','ap-empty','Your automations did not send email in the last 13 months.'))}
  [x2,x3,x4].forEach(function(z){z.hidden=!z.childNodes.length})}
 draw();
 var Ls=arr(ML.lists),lc=card();lc.append(e('h2','ap-h2','Your audience'),e('p','ap-muted',nf(ML.total)+' contacts in your Marketing CRM.'));if(Ls.length)lc.append(table(['List','Contacts'],Ls.map(function(l){return[String(l.n),nf(l.c)]})));out.push(lc);
 return out}
function vResults(){head('Results','Your results','What we measure for you, updated every night.');
 var bar=e('div','ap-tabbar'),box=e('div');bar.setAttribute('role','tablist');bar.setAttribute('aria-label','Results');V.append(bar,box);box.append(e('p','ap-muted','Loading your results…'));
 ovData().then(function(j){
  if(!j.pub){var n=card();n.append(e('h2','ap-h2','Your results'),e('p','ap-muted','Your results land here as soon as we serve them up.'));box.replaceChildren(n);return}
  setOv(j);var sb=fromMon(j.mon,j.pi,j.sb),ms=months(j),src=j.src||{},soc=!!(src.pb||src.hr);
  var T=[['funnel','Funnel']];if(soc)T.push(['social','Social']);if(j.sig)T.push(['sig','Signals']);T.push(['week','Per week'],['pipe','Pipeline']);if(SE)T.push(['search','Search']);if(ML)T.push(['mail','Mailing']);if(isOA&&isOA()&&useData)T.push(['use','Usage']);if((isOA&&isOA()&&histData)||(canCn&&canCn()))T.push(['appr','Approvals']);
  var h0=(location.hash||'').slice(1);if(h0=='month')h0='pipe';if(h0=='def')h0='funnel';if(h0&&T.some(function(t){return t[0]==h0}))RTAB=h0;if(!T.some(function(t){return t[0]==RTAB}))RTAB='funnel';
  function go(t,m){RTAB=t;FSTART=m==null?null:m;try{history.replaceState(null,'','#'+t)}catch(_){}draw();window.scrollTo(0,0)}
  function draw(){bar.replaceChildren();T.forEach(function(t){var b=tIco(e('button','ap-tb'+(RTAB==t[0]?' on':''),t[1]),t[0]);b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected',RTAB==t[0]?'true':'false');b.onclick=function(){go(t[0])};bar.append(b)});
   box.replaceChildren();
   if(RTAB=='funnel'){var f=sb&&funnelCard(sb,FSTART);if(f)box.append(f);else{var n=card();n.append(e('h2','ap-h2','The funnel'),e('p','ap-empty','The funnel shows up here after the next nightly update.'));box.append(n)}}
   else if(RTAB=='social'){var pc=pbcCard(j.pbc);if(pc)box.append(pc);box.append(socialCard(j,ms,go))}
   else if(RTAB=='sig')box.append(sigCard(j.sig));
   else if(RTAB=='week')box.append(weekCard(arr(j.wk)));
   else if(RTAB=='pipe')box.append(pipeCard(arr(j.st),j.pi,ms),monthCard(ms,go));
   else if(RTAB=='search')searchCards(SE).forEach(function(x){box.append(x)});
   else if(RTAB=='mail')mailCards().forEach(function(x){box.append(x)});
   else if(RTAB=='use')useCard(box);
   else if(RTAB=='appr')apprCard(box);
   var dx=defCard(soc,RTAB);if(dx){var lc=box.lastElementChild;if(lc&&lc.classList.contains('ap-card'))lc.append(dx);else{var n2=card();n2.append(dx);box.append(n2)}}FSTART=null}
  draw()}).catch(function(x){if(x!='auth')box.replaceChildren(e('p','ap-muted','We couldn’t fetch your results just now. Reload the page, or try again in a few minutes.'))})}
return{fromMon:fromMon,kpiCard:kpiCard,funnelCard:funnelCard,vResults:vResults,setOv:setOv}};
