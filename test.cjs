const assert=require('node:assert/strict'),fs=require('node:fs')
const html=fs.readFileSync(__dirname+'/index.html','utf8'),app=html.split('<script>')[1].split('</script>')[0]
const els={},noop=()=>{},ctx=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
const el=()=>({style:{setProperty:noop},append:noop,scrollIntoView:noop,getContext:()=>ctx})
const document={documentElement:{},createElement:el,querySelector:el,getElementById:k=>els[k]??=el(),addEventListener:noop,body:{classList:{toggle:noop}}},window={scrollTo:noop,addEventListener:noop},requestAnimationFrame=noop,cancelAnimationFrame=noop
let n=0
function eq(a,b){assert.equal(a,b);n++}
eval(app+`
start(true)
for(const id of Object.keys(book)){
 choose(id);size(480,600)
 if(empty()){fire();eq(state,'idle');prepare();render(since+5100);eq(!!room,true)}
 if(twin()){prepare();render(since+3100);const t=since;for(let i=0;i<=30;i++)render(t+i*100);eq(clips.length,30)}
 fire(10000);render(10100)
 if(grab()){eq(state,'frozen');if(id==='breaking')render(12100);else lift(.3,.2,false,10110);eq(state,'moving');release(12200);render(13000)}
 else if(id==='freeze'){eq(state,'frozen');fire()}
 else if(twin()){eq(state,'copy');if(id==='clone')fire(11000);else render(18100);render(19000)}
 else if(id==='vanish'){eq(state,'gone');fire(11000);render(11200)}
 else {eq(state,'sequence');render(12500);render(17000)}
 eq(state,'idle');change('timer','',0);reset();render(4000);eq(state,'idle')
}
choose('freeze');size(480,600);enabled=true
const p=Array.from({length:21},()=>({x:.5,y:.5}));p[17].x=.75
for(const cue of ['nose','chin']){
 $('cue').value=cue;anchor={x:.5,y:.5};arm()
 p[8].x=.5;gesture(p,10);gesture(p,260);eq(state,'idle')
 p[8].x=.9;gesture(p,310);p[8].x=.5;gesture(p,350);gesture(p,420);eq(state,'idle')
 gesture(p,600);eq(state,'frozen');eq(armed,false);reset()
}
choose('grab');fire();p[8].x=.9;gesture(p,900);p[8].x=.5;gesture(p,940);eq(state,'moving')
p[8].x=p[4].x=.6;gesture(p,990);eq(card.x,.6);gesture(null,1300);eq(card.drop,1300);render(1900);eq(state,'idle')
choose('twin');prepare();render(since+3100);const startTime=since
for(const offset of [0,901,1950,3000])render(startTime+offset)
eq(clips.length,3);eq(clips[1].at,901);fire();render(since+1000);reset()
choose('freeze');reset();$('cue').value='pinch';arm();p[8].x=.95;gesture(p,2200);p[8].x=.6;gesture(p,2300);gesture(p,2400);eq(state,'frozen');reset()
perform(true);eq(show,true);stop();eq(show,false);eq(active(),false);eq(clips.length,0);eq(room,null)
console.log(n+' assertions passed')
`)
