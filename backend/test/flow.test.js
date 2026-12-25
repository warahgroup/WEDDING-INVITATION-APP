// Button and flow test: builds, shares, replies, signs out and deletes like real people do, on phone and desktop sizes.
// The server is an in-memory stand-in (no database needed). Run: python3 -m http.server 8765 -d web, then
//   for n in couple links names offline admin crawl; do node backend/test/flow.test.js $n; done
const os=require('os'),fs=require('fs'),TMP=fs.mkdtempSync(os.tmpdir()+'/flow-');
// small test photos and a 60-second song
async function fixtures(b){const p=await b.newPage();for(const [n,w,h,c] of [['a',1200,900,'#b45a3c'],['b',900,1300,'#3c78a0'],['c',1000,1000,'#5a9650'],['d',1600,900,'#96783c']]){const d=await p.evaluate(([w,h,c])=>{const k=document.createElement('canvas');k.width=w;k.height=h;const g=k.getContext('2d');g.fillStyle=c;g.fillRect(0,0,w,h);return k.toDataURL('image/jpeg')},[w,h,c]);fs.writeFileSync(`${TMP}/${n}.jpg`,Buffer.from(d.split(',')[1],'base64'))}await p.close();
 const N=480000,w=Buffer.alloc(44+N*2);w.write('RIFF',0);w.writeUInt32LE(36+N*2,4);w.write('WAVEfmt ',8);w.writeUInt32LE(16,16);w.writeUInt16LE(1,20);w.writeUInt16LE(1,22);w.writeUInt32LE(8000,24);w.writeUInt32LE(16000,28);w.writeUInt16LE(2,32);w.writeUInt16LE(16,34);w.write('data',36);w.writeUInt32LE(N*2,40);for(let i=0;i<N;i++)w.writeInt16LE(9000*Math.sin(i*.2),44+i*2);fs.writeFileSync(TMP+'/song.wav',w)}
// in-memory stand-in for Supabase + media function
const SB='https://mock.supabase.co';
const makeMock=function(){
 const db={inv:[],media:{},rsvps:[],wishes:[],custom:[],role:'user',log:[],delay:0,failSave:false,offline:false,users:[]};
 let n=0;
 async function install(ctx,{live=true}={}){
  await ctx.route('**/js/config.js',r=>r.fulfill({contentType:'application/javascript',body:live?`window.IR_CONFIG={supabaseUrl:'${SB}',supabaseAnonKey:'anon',mediaUrl:'${SB}/functions/v1/media',adminWhatsApp:'918754642928'};`:'window.IR_CONFIG={adminWhatsApp:"918754642928"};'}));
  await ctx.route('https://fonts.g*/**',r=>r.fulfill({contentType:'text/css',body:''}));
  await ctx.route('https://wa.me/**',r=>r.fulfill({contentType:'text/html',body:'<h1>WA</h1>'}));
  await ctx.route('https://www.google.com/**',r=>r.fulfill({contentType:'text/html',body:'<h1>MAPS</h1>'}));
  await ctx.route('https://cdnjs.cloudflare.com/**',r=>r.fulfill({contentType:'application/javascript',body:'window.QRCode=function(el,o){el.innerHTML="<i data-qr=\\""+(o.text||o)+"\\">QR</i>"}'}));
  await ctx.route(SB+'/**',async r=>{
   const q=r.request(),u=new URL(q.url()),m=q.method(),p=u.pathname;
   const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
   const j=(b,s=200)=>r.fulfill({status:s,headers:H,contentType:'application/json',body:b===undefined?'':JSON.stringify(b)});
   if(m==='OPTIONS')return r.fulfill({status:204,headers:H});
   if(db.offline)return r.abort();
   if(db.delay)await new Promise(z=>setTimeout(z,db.delay));
   db.log.push(m+' '+p+u.search);
   let b=null;try{b=q.postDataJSON()}catch(e){}
   if(p==='/auth/v1/authorize')return r.fulfill({contentType:'text/html',body:'GOOGLE'});
   if(p==='/auth/v1/user')return j({id:'u1',email:'carol@test.local',user_metadata:{full_name:'Carol Couple'}});
   if(p==='/auth/v1/logout')return j({});
   if(p.startsWith('/rest/v1/invitations')){
    const id=(u.searchParams.get('id')||'').replace('eq.','');
    if(m==='GET'){return j(db.inv.filter(x=>!id||x.id===id).map(x=>({...x,bride:x.data.bride,groom:x.data.groom})))}
    if(db.failSave)return j({message:'server busy'},500);
    if(m==='POST'){const x={id:'inv'+(++n),slug:'abcdef123'+n,published:!!b.published,...b};db.inv.push(x);return j([x],201)}
    if(m==='PATCH'){const x=db.inv.find(x=>x.id===id);if(!x)return j([]);Object.assign(x,b);return j([x])}
    if(m==='DELETE'){db.inv=db.inv.filter(x=>x.id!==id);return j([])}
   }
   if(p.startsWith('/rest/v1/media'))return j(Object.entries(db.media).map(([k,v])=>({client_id:k,r2_key:k,kind:v.kind})));
   if(p.startsWith('/rest/v1/rsvps'))return j(db.rsvps);
   if(p.startsWith('/rest/v1/wishes')){if(m==='PATCH'){const w=db.wishes.find(w=>'eq.'+w.id===u.searchParams.get('id'));if(w)w.hidden=true;return j([])}return j(db.wishes.filter(w=>!w.hidden))}
   if(p.includes('/media/upload')){db.media[u.searchParams.get('cid')]={kind:u.searchParams.get('kind'),body:q.postDataBuffer(),type:q.headers()['content-type']};const c=u.searchParams.get('cid');return j({url:SB+'/functions/v1/media/m/'+c})}
   if(p.includes('/media/m/')){const f=db.media[decodeURIComponent(p.split('/m/')[1])];return f?r.fulfill({headers:H,contentType:f.type,body:f.body}):j({},404)}
   if(p.endsWith('/media/media')&&m==='DELETE'){delete db.media[u.searchParams.get('cid')];return j({})}
   if(p.includes('/rpc/')){const f=p.split('/rpc/')[1];
    if(f==='my_role')return j(db.role);
    if(f==='set_my_details'){db.details=b;return j()}
    if(f==='get_invitation'){const x=db.inv.find(x=>x.slug===b.p_slug&&x.published);return j(x?{slug:x.slug,data:x.data,media:Object.entries(db.media).map(([k,v])=>({id:k,kind:v.kind,key:k})),wishes:db.wishes.filter(w=>!w.hidden),media_expired:false}:null)}
    if(f==='submit_rsvp'){db.rsvps.push({guest_name:b.p_name,status:b.p_status,functions:b.p_functions,extra:b.p_extra,food:b.p_food,message:b.p_message,updated_at:new Date().toISOString()});return j({})}
    if(f==='post_wish'){db.wishes.push({id:'w'+(++n),name:b.p_name,text:b.p_text});return j()}
    if(f==='submit_custom_request'){db.custom.push({name:b.p_name,phone:b.p_phone,message:b.p_message,wedding_date:b.p_date,created_at:new Date().toISOString()});return j()}
    if(f==='admin_custom_requests')return j(db.custom);
    if(f==='admin_users')return j([{id:'u1',name:'Carol',email:'carol@test.local',role:'admin',created_at:'2026-12-01',invitations:1},{id:'u2',name:'Bob',email:'bob@test.local',phone:'9845012345',role:'user',created_at:'2026-12-01',invitations:0}]);
    if(f==='set_role'){db.setRole=b;return j()}
    if(f==='admin_deletion_status')return j({counts:{active:2,failed:1},failed:[{kind:'photo',delete_at:'2026-12-01',attempts:2,error:'x'}],runs:[]});
    if(f==='admin_retry_failed')return j(1);
    if(f==='review_invitations')return j(db.inv.map(x=>({...x.data,published:x.published,updated_at:'2026-12-01',events:x.data.functions})));
   }
   if(p.includes('/admin/run-deletion'))return j({deleted:0,failed:0});
   j({message:'unhandled '+p},404);
  });
 }
 return {db,install,SB};
};
const {chromium}=require('playwright');
const APP='http://localhost:8765/index.html';
const start=async(o={})=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const M=makeMock();
 const mk=async(mobile,live=true,opts={})=>{const ctx=await b.newContext({...(mobile?{viewport:{width:390,height:844},isMobile:true,hasTouch:true}:{viewport:{width:1280,height:900}}),...opts});await M.install(ctx,{live});const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/net::ERR/.test(m.text()))p.errs.push('c:'+m.text())});p.toasts=()=>p.evaluate(()=>[...document.querySelectorAll('.toast')].map(t=>t.textContent).join('|'));return p};
 return{b,M,mk}};
const login=async(p,hash='')=>{await p.goto('about:blank');await p.goto(APP+'#access_token=tok&refresh_token=r&expires_in=36000&token_type=bearer');await p.waitForTimeout(1500)};
let pass=0,fail=0;const ok=(c,n,x)=>{c?pass++:(fail++,console.log('  FAIL',n,x===undefined?'':JSON.stringify(x).slice(0,300)))};
const step=(p,n)=>p.evaluate(n=>document.querySelector(`#steps [data-step="${n}"]`).click(),n).then(()=>p.waitForTimeout(350));
const parts={
async couple(b){const{M,mk}=b,db=M.db;const p=await mk(false);await p.goto(APP+'#templates');await p.waitForTimeout(800);
 await p.click('[data-use="kerala"]');await p.waitForTimeout(500);ok(/#signup/.test(p.url()),'signed out: Use this goes to sign-up');ok(await p.isVisible('#haveAcc'),'sign-in shortcut');
 await login(p);ok(await p.evaluate(()=>__IR.S.tpl)==='kerala','chosen template survives sign-in');
 await step(p,1);await p.fill('[data-f=bride]','Priya');ok(await p.inputValue('[data-f=hashtag]')==='#PriyaWedsKarthik','hashtag follows');await p.fill('[data-f=groom]','Arjun');
 await step(p,2);await p.waitForTimeout(800);ok(db.inv.length===1,'saved once',db.inv.length);
 await step(p,1);await p.fill('[data-f=groom]','Vijay');await p.waitForTimeout(2500);ok(db.inv[0].data.groom==='Vijay','autosave');ok(await p.textContent('#savedMark')==='Saved','mark');
 await p.fill('[data-f=groom]','Suresh');await p.waitForTimeout(350);await p.reload();await p.waitForTimeout(1800);ok(await p.inputValue('[data-f=groom]')==='Suresh','reload right after typing keeps edit',await p.inputValue('[data-f=groom]'));await p.waitForTimeout(800);ok(db.inv[0].data.groom==='Suresh','and reaches server');
 db.delay=1500;const t=Date.now();await p.click('#stepNext');await p.waitForSelector('[data-step="2"][aria-current]');ok(Date.now()-t<500,'Next is instant',Date.now()-t);db.delay=0;
 await p.fill('[data-fi="0"] [data-ff=name]','Ring day');ok(await p.textContent('[data-fi="0"] .fhead b')==='Ring day','title follows');await p.click('[data-fi="1"] [data-del]');ok(await p.locator('.fcard').count()===3,'X works right after typing');
 await p.click('#undoBtn');await p.waitForTimeout(300);ok(await p.locator('.fcard').count()===4,'undo restores',await p.locator('.fcard').count());
 await p.fill('[data-fi="0"] [data-ff=venue]','My Palace');ok(await p.inputValue('[data-fi="0"] [data-ff=address]')==='','example address gone');
 await p.click('#addFunc');await p.waitForTimeout(300);ok(await p.locator('.fcard').count()===5,'add');
 await p.fill('[data-fi="0"] [data-ff=date]','2020-01-01');ok(await p.isVisible('[data-fi="0"] [data-dateerr]'),'past date warned');await p.fill('[data-fi="0"] [data-ff=date]','2027-02-21');ok(!(await p.isVisible('[data-fi="0"] [data-dateerr]')),'warning clears');
 await p.fill('#mapLinkIn','https://maps.app.goo.gl/abc');
 await step(p,3);await p.click('.upbtn[data-slot=photo]').catch(()=>{});await p.setInputFiles('#slotPhotoIn',[TMP+'/a.jpg',TMP+'/b.jpg',TMP+'/c.jpg']);await p.waitForTimeout(3500);
 ok(Object.keys(db.media).length===3,'3 photos in one go, uploaded',Object.keys(db.media));
 await p.click('.upbtn[data-slot=photo]');await p.waitForTimeout(200);ok(/3 photos already/.test(await p.toasts()),'4th photo explained');
 await p.click('#photoSlots [data-pedit]');await p.waitForTimeout(400);await p.click('[data-role=bride]');await p.waitForTimeout(500);ok(await p.evaluate(()=>__IR.S.scenes.find(s=>s.k==='couple').on),'portrait switches screen on');await p.click('#pDone');
 await p.setInputFiles('#slotMahalIn',TMP+'/d.jpg');await p.waitForTimeout(1800);await p.click('#mahalSlot [data-pedit]');await p.waitForTimeout(400);ok(await p.locator('[data-role]').count()===0,'no portrait on Mahal');await p.click('#pDone');
 await step(p,4);await p.setInputFiles('#musicFile',TMP+'/song.wav');await p.waitForTimeout(4500);ok(Object.values(db.media).some(m=>m.kind==='music'),'music clip uploaded');ok(await p.isVisible('#trim'),'trim');
 await step(p,7);ok(!db.inv[0].published,'not published yet');ok(/Not shared yet/.test(await p.textContent('#liveNote')),'says so');ok(await p.isVisible('#preCheck'),'check list shown');
 await p.click('#finShare');await p.waitForTimeout(300);ok(!db.inv[0].published&&/check these/.test(await p.toasts()),'share held back');
 console.log('  leftovers:',(await p.locator('#preCheck li span').allTextContents()).join(' | '));await p.click('#checkOk');
 await p.click('#finShare');await p.waitForTimeout(300);ok(/privacy box/.test(await p.toasts()),'agree asked');await p.check('#privOk2');
 const [w]=await Promise.all([p.waitForEvent('popup',{timeout:8000}),p.click('#finShare')]);await w.waitForLoadState();ok(/wa\.me.*%23i%2F/.test(w.url()),'WhatsApp opens with link',w.url());await w.close();ok(db.inv[0].published,'published');ok(await p.isVisible('#linkRow'),'link row');
 const link=await p.inputValue('#shareLink');
 await step(p,1);await p.fill('[data-f=message]','Come and bless us');await p.waitForTimeout(2200);ok(db.inv[0].data.message==='Come and bless us'&&db.inv[0].published,'later edits go live');ok(await p.evaluate(()=>__IR.S.scenes.find(s=>s.k==='announce').on),'message screen on');
 // guest
 const g=await mk(true);await g.goto(link);await g.waitForTimeout(1500);ok(await g.isHidden('#ownBar')&&await g.isHidden('#gLang'),'guest sees no editor bar or lone language');
 ok(/Come and bless us/.test(await g.textContent('#gMsg')),'message shown');ok(!/upi/i.test(await g.textContent('#guestBody')),'no example UPI');
 const venues=await g.$$eval('#gFuncs a.venue',a=>a.map(x=>x.href));ok(venues.some(v=>/goo\.gl/.test(v))&&/My%20Palace/.test(venues[0]),'maps: Mahal link only for the Mahal',venues);
 await g.click('[data-grsvp]');await g.waitForTimeout(900);await g.click('[data-st=yes]');await g.click('[data-food=nonveg]');await g.click('#rsvpForm [data-x="1"]');await g.click('#rsvpForm [type=submit]');ok(await g.isVisible('#rErr'),'name needed');await g.fill('#rName','Ravi');await g.dblclick('#rsvpForm [type=submit]');await g.waitForTimeout(500);ok(db.rsvps.length===1&&db.rsvps[0].extra===1,'one reply',db.rsvps);
 await g.fill('#wishIn','Be happy');await g.click('#wishBtn');await g.waitForTimeout(400);ok(db.wishes.length===1,'wish');
 for(const k of ['cover','photo']){await g.click(`[data-gb=${k}]`);await g.waitForTimeout(400)}ok(!g.errs.length,'guest errors',g.errs);
 await g.click('nav.top .logo');await g.waitForTimeout(1200);ok(await g.isVisible('#home'),'logo leaves the guest link');
 // couple: own view, dashboard
 await p.evaluate(()=>location.hash='invite');await p.waitForTimeout(900);ok(await p.isVisible('#ownBar'),'own bar');await p.click('#gPhone');await p.click('[data-grsvp]');await p.waitForTimeout(700);await p.click('[data-st=yes]');await p.fill('#rName','Me');await p.click('#rsvpForm [type=submit]');await p.waitForTimeout(200);ok(/only your preview/.test(await p.toasts())&&db.rsvps.length===1,'own test reply not counted');
 await p.click('#ownBar a');await p.waitForTimeout(500);ok(await p.isVisible('#steps'),'back to editing');
 await p.evaluate(()=>location.hash='dashboard');await p.waitForTimeout(700);ok(/Ravi/.test(await p.textContent('#dTable'))&&!/Anitha/.test(await p.textContent('#dTable')),'real reply only');
 await p.context().grantPermissions(['clipboard-read','clipboard-write']);await p.click('#csv');await p.waitForTimeout(300);const cb=await p.evaluate(()=>navigator.clipboard.readText());ok(cb.split('\n')[1].split('\t')[0]==='Ravi','excel columns',cb);
 let dl=0;p.on('download',()=>dl++);await p.click('#dlAll');await p.waitForTimeout(2600);ok(dl===4&&/dashboard/.test(p.url()),'4 files downloaded, page stays',dl);
 await p.fill('#dq','zzz');await p.waitForTimeout(500);ok(/No replies match/.test(await p.textContent('#dTable')),'search');
 await p.click('[data-wdel]');await p.waitForTimeout(300);ok(db.wishes[0].hidden,'hide blessing');
 p.on('dialog',d=>d.accept());await step(p,0).catch(()=>{});await p.evaluate(()=>location.hash='create');await p.waitForTimeout(500);await step(p,7);await p.click('#unpub');await p.waitForTimeout(700);ok(!db.inv[0].published,'link off');
 // failure
 db.failSave=true;await step(p,1);await p.fill('[data-f=bride]','Anu');await p.waitForTimeout(2200);ok(/Not saved online/.test(await p.textContent('#savedMark')),'failure visible',await p.textContent('#savedMark'));db.failSave=false;
 await p.click('#signOut');await p.waitForTimeout(1500);ok(db.inv[0].data.bride==='Anu','sign-out saves first');ok(await p.evaluate(()=>!localStorage.getItem('invitereel.v1')),'device cleared');
 await login(p);await step(p,1);ok(await p.inputValue('[data-f=bride]')==='Anu','sign in again loads it');
 await p.evaluate(()=>location.hash='dashboard');await p.waitForTimeout(700);await p.click('#delInv');await p.waitForTimeout(1500);ok(!db.inv.length&&!Object.keys(db.media).length,'delete invitation',[db.inv.length,Object.keys(db.media)]);
 ok(!p.errs.filter(e=>!/500/.test(e)).length,'errors',p.errs)},
// personal links: names stay on the couple's device, the guest sees theirs; countdown runs in the wedding's time zone
async names(b){const{M,mk}=b,db=M.db;const p=await mk(true);await login(p);await step(p,1);await p.fill('[data-f=bride]','Priya');await p.fill('[data-f=groom]','Arjun');await step(p,7);ok(await p.isHidden('#nameBox'),'no names before the link is on');
 await p.evaluate(()=>document.querySelector('#checkOk')?.click());await p.check('#privOk2');const [w0]=await Promise.all([p.waitForEvent('popup',{timeout:8000}),p.click('#finShare')]);await w0.close();ok(await p.isVisible('#nameBox'),'names after sharing');
 const odd="Ravi & family (Chennai)";await p.fill('#nameIn',odd+'\nமீனா\n\nravi & family (chennai)\n<img src=x onerror=alert(1)>');await p.click('#nameForm [type=submit]');ok(await p.locator('#nameList li').count()===3,'list pasted, repeat skipped',await p.locator('#nameList li').count());
 const [w]=await Promise.all([p.waitForEvent('popup'),p.click('[data-gsend="0"]')]);const text=new URL(w.url()).searchParams.get('text');await w.close();ok(text.startsWith('Dear '+odd),'message by name',text);ok(/1 of 3 sent/.test(await p.textContent('#nameCount')),'sent counted');
 const links=await p.$$eval('#nameList [data-copy]',a=>a.map(x=>x.dataset.copy));ok(!/[()]/.test(links[0]),'brackets safe in a chat link',links[0]);
 await p.fill('[data-f=message]','Hi').catch(()=>{});await p.waitForTimeout(1500);ok(!JSON.stringify(db.inv).includes('Chennai)'),'names never reach the server');
 if(process.env.SHOT){await p.locator('#nameBox').scrollIntoViewIfNeeded();await p.locator('#nameBox').screenshot({path:process.env.SHOT})}await p.reload();await p.waitForTimeout(1500);await step(p,7);ok(await p.locator('#nameList li').count()===3,'list kept');await p.click('[data-gdel="2"]');ok(await p.locator('#nameList li').count()===2,'removed');
 db.wishes.push({id:'w1',name:'Divya',text:'Wishing you both a lifetime of love and laughter '.repeat(2)});
 const seen=[];for(const [l,n] of [[links[0],odd],[links[1],'மீனா'],[links[2],'<img src=x onerror=alert(1)>']]){const g=await mk(true,true,{timezoneId:'America/New_York'});await g.goto(l);await g.waitForTimeout(1200);ok((await g.textContent('.op-dear'))==='Dear '+n,'name on the closed invitation',n);ok((await g.textContent('.gdear'))==='Dear '+n,'name above the message');ok(await g.inputValue('#rName')===n,'reply form filled');ok(await g.evaluate(()=>{const a=document.querySelector('.op-tap').getBoundingClientRect(),f=document.querySelector('#gPhone').getBoundingClientRect();return Math.abs(a.left+a.right-f.left-f.right)<4}),'tap button centred');seen.push(g)}
 const g=seen[0];const left=await g.evaluate(()=>{const t=k=>+document.querySelector(`[data-gcd=${k}]`).textContent;return t('d')*1440+t('h')*60+t('m')});
 const want=await g.evaluate(()=>{const f=[...__IR.S.functions].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time))[0];const o={'Asia/Kolkata':'+05:30','UTC':'Z','Etc/UTC':'Z'}[__IR.S.tz];return o?(new Date(f.date+'T'+f.time+':00'+o)-new Date())/6e4:null});ok(want!==null&&Math.abs(left-want)<2,'countdown right for a guest abroad',[left,want]);
 ok(await g.evaluate(()=>[...document.querySelectorAll('.bless')].every(b=>b.scrollWidth<=b.clientWidth+1&&b.getBoundingClientRect().right<=innerWidth)),'blessings not cut off');ok(await g.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no sideways scroll');
 await g.click('[data-act=go]');await g.waitForTimeout(500);ok(await g.isHidden('.op-tap'),'opens');await g.goto(links[0].split('/').slice(0,-1).join('/')+'/%E0%A4');await g.reload();await g.waitForTimeout(1000);ok(await g.isVisible('#gPhone')&&!(await g.locator('.op-dear').count()),'cut-short link still opens');
 for(const x of seen)ok(!x.errs.length,'guest errors',x.errs);ok(!p.errs.length,'errors',p.errs)},
async links(b){const{M,mk}=b;const g=await mk(true);await g.goto(APP+'#i/wrongslug');await g.waitForTimeout(900);ok(/not found/.test(await g.innerText('main')),'wrong link explained');M.db.offline=true;await g.reload();await g.waitForTimeout(900);ok(/could not be loaded/.test(await g.innerText('main')),'no internet explained');ok(!g.errs.length,'errs',g.errs)},
async offline(b){const{M,mk}=b;const p=await mk(true,false);await p.goto(APP+'#invite');await p.waitForTimeout(600);ok(/signup/.test(p.url()),'invite gated');await p.fill('#auName','Test User');await p.fill('#auPhone','9845012345');await p.check('#auOk');await p.click('#authForm [type=submit]');await p.waitForTimeout(700);ok(/#invite/.test(p.url()),'returns to page asked for');
 await p.evaluate(()=>location.hash='dashboard');await p.waitForTimeout(500);ok(/examples/.test(await p.textContent('#dState')),'example replies labelled');
 await p.evaluate(()=>location.hash='create');await p.waitForTimeout(700);
 ok(!(await p.toasts()).includes('Nothing to show'),'no odd message on open',await p.toasts());
 await step(p,1);await p.fill('[data-f=bride]','Priya');await p.fill('[data-f=groom]','Arjun');await p.fill('[data-f=brideParents]','A');await p.fill('[data-f=groomParents]','B');await p.fill('[data-f=contact]','12');ok(await p.isVisible('#contactErr'),'bad number');await p.fill('[data-f=contact]','98450 12345');ok(await p.isHidden('#contactErr'),'good number');await p.fill('[data-f=upi]','x');ok(await p.isVisible('#upiErr'),'bad upi');await p.fill('[data-f=upi]','priya@okaxis');
 await step(p,7);await p.evaluate(()=>document.querySelector('[data-goto="5"]').click());await p.waitForTimeout(500);await p.click('#sceneList [data-si="1"] [data-sprev]');await p.waitForTimeout(200);ok(/switched off/.test(await p.toasts()),'switched-off scene explained');await p.click('#scReset');ok(await p.evaluate(()=>__IR.S.scenes.filter(s=>!s.on).length)===3,'reset gives usual screens');
 await p.click('[data-goto="7"]');await p.waitForTimeout(400);await p.click('#checkOk');await p.check('#privOk2');
 const [d]=await Promise.all([p.waitForEvent('download'),p.click('#finDownload')]);await d.saveAs(TMP+'/inv.html');
 const f=await mk(true);await f.goto('file://'+TMP+'/inv.html');await f.waitForTimeout(1500);ok(await f.isVisible('#gPhone'),'file opens');ok(await f.isHidden('#wishForm'),'no dead blessing form');ok(await f.isHidden('#ownBar'),'no editor bar');await f.click('[data-grsvp]');await f.waitForTimeout(700);await f.click('[data-st=yes]');await f.fill('#rName','Ravi');const [w]=await Promise.all([f.waitForEvent('popup'),f.click('#rsvpForm [type=submit]')]);await w.waitForLoadState().catch(()=>{});ok(/wa\.me\/919845012345/.test(w.url()),'reply on WhatsApp',w.url());ok(/press send/.test(await f.textContent('#gRsvp')),'honest thanks');await f.click('nav.top .logo');await f.waitForTimeout(200);ok(!f.errs.length,'file errors',f.errs);ok(!p.errs.length,'errors',p.errs)},
async admin(b){const{M,mk}=b;M.db.role='admin';const p=await mk(false);await login(p);ok(await p.isVisible('#navAdmin')&&await p.isVisible('#footAdmin'),'admin links');await p.click('#navAdmin');await p.waitForTimeout(600);p.once('dialog',d=>d.dismiss());await p.selectOption('[data-role=u2]','admin');await p.waitForTimeout(300);ok(!M.db.setRole,'role change asks');p.on('dialog',d=>d.accept());await p.selectOption('[data-role=u2]','reviewer');await p.waitForTimeout(300);ok(M.db.setRole?.p_role==='reviewer','role');await p.click('#runDel');await p.waitForTimeout(400);await p.click('#retryDel');await p.waitForTimeout(400);await p.click('#navReview');await p.waitForTimeout(500);ok(await p.isVisible('#rvQ'),'review');
 await p.evaluate(()=>location.hash='custom');await p.fill('#cuName','Bob');await p.fill('#cuPhone','9845012345');await p.fill('#cuMsg','Blue please');await p.dblclick('#customForm [type=submit]');await p.waitForTimeout(400);ok(M.db.custom.length===1,'one request',M.db.custom.length);ok(!p.errs.length,'errors',p.errs)},
// press every visible button on every builder step, both sizes
async crawl(b){const{mk}=b;for(const mob of[true,false]){const p=await mk(mob);p.on('dialog',d=>d.dismiss());await login(p);let n=0;for(const s of[0,1,2,3,4,5,6,7]){const go=()=>p.evaluate(s=>{location.hash='create';(document.querySelector(`#steps [data-step="${s}"]`)||0)?.click?.();if(s==5||s==6){document.querySelector('#steps [data-step="7"]').click();document.querySelector(`.finish [data-goto="${s}"]`).click()}},s);await go();await p.waitForTimeout(250);
  const c=await p.evaluate(s=>{const out=[];const pane=document.querySelectorAll('#create .pane')[s];for(let i=0;i<120;i++){const bs=[...pane.querySelectorAll('button')].filter(b=>b.offsetParent&&!b.disabled&&!['finDownload','finShare'].includes(b.id)&&!b.dataset.goto&&!b.dataset.slot);const x=bs[i];if(!x)break;try{x.click();out.push(1)}catch(e){out.push(String(e))}}return out},s);n+=c.length;await p.waitForTimeout(250)}
 for(const k of['undoBtn','redoBtn','replayBtn'])await p.evaluate(k=>document.getElementById(k).click(),k);
 const over=[];for(const v of['home','templates','create','dashboard','custom','privacy','invite']){await p.evaluate(v=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());location.hash=v},v);await p.waitForTimeout(500);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>1)over.push([v,o])}
 ok(!over.length,'sideways scroll '+mob,over);const lap=await p.evaluate(()=>{const a=document.querySelector('nav.top .logo').getBoundingClientRect(),b=document.querySelector('#menuBtn').getBoundingClientRect();return b.width?a.right-b.left:-1});ok(lap<=0,'logo clear of menu',lap);
 ok(!p.errs.length,'crawl errors '+mob,p.errs);console.log('  pressed',n,'buttons, phone:',mob)}},
};
(async()=>{const b=await start();await fixtures(b.b);const n=process.argv[2]||'couple';try{await parts[n](b)}catch(e){fail++;console.log('  CRASH',e.message.slice(0,400),e.stack.split('\n').filter(l=>/flow/.test(l))[0])}await b.b.close();console.log(n,pass+' passed',fail+' failed');process.exit(fail?1:0)})()
