// Pass the inline SVG and its real control. Call destroy() on unmount.
function mountTasteHoopoe(svg, button, options={}){
  const track={"groups":[{"key":"tail","x":197,"y":276,"channels":["r"],"values":[[0,3,-7,7,-2,-1]]},{"key":"body","x":250,"y":334,"channels":["r","sx","sy"],"values":[[0,1,6,-5,1,-1],[1,1,1.04,0.98,1,1],[1,1,0.92,1.02,1,1]]},{"key":"parcelArm","x":288,"y":220,"channels":["r"],"values":[[0,0,0,-34,-26,-29]]},{"key":"letter","x":482,"y":326,"channels":["r"],"values":[[0,0,0,45,19,32]]},{"key":"neck","x":288,"y":220,"channels":["r"],"values":[[0,9,28,-6,2,-1]]},{"key":"crestLow","x":296,"y":132,"channels":["r"],"values":[[0,-5,-16,10,-4,1]]},{"key":"crestMiddle","x":300,"y":130,"channels":["r"],"values":[[0,-9,-25,17,-4,3]]},{"key":"crestHigh","x":304,"y":140,"channels":["r","sy"],"values":[[0,-13,-32,16,-6,5],[1,1,1,0.88,1,1]]},{"key":"crestTip","x":305,"y":137,"channels":["r","sy"],"values":[[0,-18,-43,16,-8,7],[1,1,1,0.91,1,1]]},{"key":"eye","x":322,"y":153,"channels":["sy","x","y"],"values":[[1,1.02,0.16,0.96,1.08,1],[0,3,2,1,-1,0],[0,3,2,0,1,1]]},{"key":"wing","x":263,"y":263,"channels":["r","x","y"],"values":[[0,3,17,-18,7,0],[0,0,-4,3,-2,0],[0,0,2,-4,1,0]]}],"stops":[0,9,16,29,37,44]};
  return (function control(svg,button,options,track,pose) {
  const {stops,groups}=track;
  const nodes=groups.map(g=>svg.querySelector('[data-joint="'+g.key+'"]'));
  if(nodes.some(n=>!n))throw Error('Use the inline drawing that came with this file.');
  const end=stops.at(-1), motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const {gsap,onFrame}=options;
  let frame=0,goal=0,raf=0,tween,closed=false,near=false,focus=false,down=false;
  const clip=value=>Math.max(0,Math.min(end,value));
  function display(at){
    frame=clip(at);
    const i=Math.max(0,stops.findLastIndex(t=>t<=frame));
    const u=i+1<stops.length?(frame-stops[i])/(stops[i+1]-stops[i]):0;
    for(let n=0;n<groups.length;n++){
      const {transform,alpha}=pose(groups[n],i,u*u*(3-2*u));
      nodes[n].setAttribute('transform',transform);
      nodes[n].setAttribute('opacity',alpha);
    }
    onFrame?.(frame,end);
  }
  function stop(){
    if(raf)cancelAnimationFrame(raf);
    raf=0;
    tween?.kill();
    tween=null;
  }
  function to(at,snap=false){
    if(closed||!Number.isFinite(at))return;
    if(!snap&&goal===clip(at)&&(tween||raf))return;
    stop();
    goal=clip(at);
    const from=frame,span=Math.abs(goal-from)/60;
    if(snap||!span||motion.matches||document.hidden){display(goal);return;}
    if(gsap&&typeof gsap.to==='function'){
      const cursor={at:from};
      tween=gsap.to(cursor,{at:goal,duration:span,ease:'none',onUpdate:()=>display(cursor.at),
        onComplete:()=>{tween=null;}});
    }else{
      const start=performance.now();
      function step(now){
        const u=Math.max(0,Math.min(1,(now-start)/(1000*span)));
        display(from+(goal-from)*u);
        raf=u<1?requestAnimationFrame(step):0;
      }
      raf=requestAnimationFrame(step);
    }
  }
  const attributes=['aria-pressed','aria-expanded','aria-selected','data-active'];
  function sync(snap=false) {
    const active=attributes.some(name=>button.getAttribute(name)==='true');
    to(active?end:down?stops[2]:(near||focus)?stops[1]:0,snap);
  }
  const subs=new AbortController();
  const on=(target,name,fn)=>target.addEventListener(name,fn,{signal:subs.signal});
  const release=()=>{if(down){down=false;sync();}};
  const reset=()=>{near=focus=down=false;if(button)sync(true);else to(goal,true);};
  on(motion,'change',()=>{if(motion.matches)to(goal,true);});
  on(document,'visibilitychange',()=>{if(document.hidden)reset();});
  on(window,'blur',reset);
  let observer;
  if(button){
    const hot=e=>e.key===' '||e.key==='Enter';
    const blocked=()=>button.matches(':disabled,[aria-disabled="true"]');
    on(button,'pointerenter',e=>{if(e.pointerType!=='touch'&&!blocked()){near=true;sync();}});
    on(button,'pointerleave',()=>{near=down=false;sync();});
    on(button,'pointerdown',e=>{if(e.button===0&&!blocked()){down=true;sync();}});
    on(window,'pointerup',release);
    on(window,'pointercancel',release);
    on(button,'lostpointercapture',release);
    on(button,'focus',()=>{focus=button.matches(':focus-visible');sync();});
    on(button,'blur',()=>{focus=down=false;sync();});
    on(button,'keydown',e=>{if(hot(e)&&!blocked()){down=focus=true;sync();}});
    on(button,'keyup',e=>{if(hot(e))release();});
    observer=new MutationObserver(()=>{if(blocked())near=down=focus=false;sync();});
    observer.observe(button,{attributes:true,attributeFilter:[...attributes,'disabled','aria-disabled']});
    sync(true);
  }else display(0);
  return {
    seek:frame=>to(frame,true), play:frame=>to(frame),
    get frame(){return frame;},get end(){return end;},
    destroy(){closed=true;stop();observer?.disconnect();subs.abort();}
  };
})(svg,button,options,track,function pose(group,index,amount=0) {
  const values={x:0,y:0,sx:1,sy:1,r:0,alpha:1};
  group.channels.forEach((key,i)=>{
    const seq=group.values[i],a=seq[index],b=seq[index+1]??a;
    values[key]=a+(b-a)*amount;
  });
  const {x,y,sx,sy,r,alpha}=values;
  const round=v=>Math.round(v*10000)/10000;
  return {alpha:round(alpha),transform:
    `translate(${round(group.x+x)} ${round(group.y+y)}) rotate(${round(r)}) scale(${round(sx)} ${round(sy)}) translate(${-group.x} ${-group.y})`};
});
}
