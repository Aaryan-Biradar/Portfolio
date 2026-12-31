const demos=document.querySelectorAll('.product video')
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
const inView=new WeakSet()
const playback=new IntersectionObserver(entries=>{
 for(const {target:demo,intersectionRatio} of entries){
  if(intersectionRatio===0){
   demo.pause()
   inView.delete(demo)
  }else if(intersectionRatio>=0.5 && !inView.has(demo)){
   inView.add(demo)
   if(!reducedMotion.matches){
    demo.muted=true
    demo.play().catch(()=>{})
   }
  }
 }
},{threshold:[0,0.5]})
for(const demo of demos)playback.observe(demo)
reducedMotion.addEventListener('change',event=>{
 if(event.matches)for(const demo of demos)demo.pause()
})
