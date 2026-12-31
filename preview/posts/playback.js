const demos=document.querySelectorAll('.product video')
// Start once per visit, even if the reader scrolls back and forth around halfway.
const inView=new WeakSet()
const playback=new IntersectionObserver(entries=>{
 for(const {target:demo,intersectionRatio} of entries){
  if(intersectionRatio===0){
   demo.pause()
   inView.delete(demo)
  }else if(intersectionRatio>=0.5 && !inView.has(demo)){
   inView.add(demo)
   demo.currentTime=0
   demo.play().catch(()=>{})
  }
 }
},{threshold:[0,0.5]})
for(const demo of demos)playback.observe(demo)
