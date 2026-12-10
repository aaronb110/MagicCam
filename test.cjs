// Run with node test.cjs beside index.html
const fs=require('node:fs'),assert=require('node:assert/strict')
const app=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
const els={},noop=()=>{},ctx=new Proxy({createLinearGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop})
const el=()=>({style:{},getContext:()=>ctx,setAttribute:noop})
const document={createElement:el,querySelector:el,getElementById:k=>els[k]??=el()},window={addEventListener:noop},requestAnimationFrame=noop,cancelAnimationFrame=noop
eval(app+`
start(true);assert(demo);action('freeze');const old=photo;lift(.5,.3);assert.equal(old,photo);frame(now()+200);release();frame(now()+500);assert.equal(mode,'live')
action('room');action('live');assert(!job);action('vanish');assert.equal(mode,'live')
action('room');frame(now()+5100);action('vanish');assert.equal(photo,room);frame(now()+300)
action('clone');frame(now()+3100);assert.equal(mode,'clone');action('glitch');frame(now());assert.equal(mode,'glitch')
const hand=Array.from({length:21},()=>({x:.5,y:.4}));hand[17].x=.8
$('cue').value='grab';gesture(hand,10);assert(!closed);gesture(hand,110);assert(closed&&card)
hand[8].x=.85;gesture(hand,210);assert(!closed&&card.drop!==null)
hand[8].x=.5;$('cue').value='freeze';gesture(hand,310);gesture(hand,410);assert.equal(mode,'freeze');gesture(null,900);assert(!closed)
size(600,480);assert(!room);stopAll();assert(!demo&&!photo&&!enabled);console.log('State and synthetic gesture assertions passed')
`)
