// @ts-nocheck -- Runtime fiel validado (151 modelos ready): se compila
// desde TypeScript con Bun sin cambiar comportamiento. La lógica pura
// nueva (ataques SV, datos, presupuesto) vive tipada estricta en
// src/lib/ y scripts/; este módulo legacy conserva su semántica exacta
// porque reescribirlo a mano arriesga la fidelidad visual aprobada.
declare const THREE: any;

/* Three.js DENTRO de la ficha — anillos orbitales y partículas del color del tipo */
(function(){
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TYPE_COLORS={"Fuego":[0xee8130,"#EE8130"],"Agua":[0x6390f0,"#6390F0"],"Planta":[0x7ac74c,"#7AC74C"],"Eléctrico":[0xf7d02c,"#F7D02C"],"Fantasma":[0x735797,"#735797"],"Psíquico":[0xf95587,"#F95587"],"Normal":[0xa8a77a,"#A8A77A"],"Hada":[0xd685ad,"#D685AD"],"Veneno":[0xa33ea1,"#A33EA1"],"Volador":[0xa98ff3,"#A98FF3"],"Hielo":[0x96d9d6,"#96D9D6"],"Lucha":[0xc22e28,"#C22E28"],"Tierra":[0xe2bf65,"#E2BF65"],"Bicho":[0xa6b91a,"#A6B91A"],"Roca":[0xb6a136,"#B6A136"],"Dragón":[0x6f35fc,"#6F35FC"],"Acero":[0xb7b7ce,"#B7B7CE"],"Siniestro":[0x705746,"#705746"]};
  var burst=0, pal=[0xff6b1a,"#FF6B1A"], tx=0, ty=0, mx=0, my=0, visible=true;
  var canvas=null, stage=null, renderer=null, scene=null, camera=null, pMat=null, keyL=null, rings=[], particles=null, ctx2d=null, built=false;
  function buildScene(){
    scene=new THREE.Scene();
    camera=new THREE.PerspectiveCamera(58,1.4,0.1,100);camera.position.set(0,0.4,7.4);
    scene.add(new THREE.AmbientLight(0xffffff,0.6*Math.PI)); /* r180: luces físicas, xπ = legacy */
    keyL=new THREE.PointLight(0xff6b1a,1.25*Math.PI,40,0);keyL.color.setHex(0xff6b1a,THREE.LinearSRGBColorSpace);keyL.position.set(4,3,4);scene.add(keyL);
    var fill=new THREE.PointLight(0x2a75bb,0.65*Math.PI,40,0);fill.color.setHex(0x2a75bb,THREE.LinearSRGBColorSpace);fill.position.set(-5,-2,3);scene.add(fill);
    [2.3,2.85,3.4].forEach(function(r,i){var ring=new THREE.Mesh(new THREE.TorusGeometry(r,0.02,8,110),new THREE.MeshBasicMaterial({color:new THREE.Color().setHex(0xff6b1a,THREE.LinearSRGBColorSpace),transparent:true,opacity:0.4}));ring.position.z=-1.6;ring.rotation.x=Math.PI/2+i*0.4;scene.add(ring);rings.push(ring)});
    var N=900,pos=new Float32Array(N*3);
    for(var i=0;i<N;i++){var rad=2.6+Math.random()*4.6,th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1);pos[i*3]=rad*Math.sin(ph)*Math.cos(th);pos[i*3+1]=rad*Math.sin(ph)*Math.sin(th)*0.72-0.2;pos[i*3+2]=rad*Math.cos(ph)-1.6}
    var pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
    pMat=new THREE.PointsMaterial({color:new THREE.Color().setHex(0xffaa33,THREE.LinearSRGBColorSpace),size:0.06,transparent:true,opacity:0.55});
    particles=new THREE.Points(pg,pMat);scene.add(particles);
    built=true;
  }
  function applyColors(){
    if(!built)return;
    pMat.color.setHex(pal[0],THREE.LinearSRGBColorSpace);pMat.opacity=.55;
    rings.forEach(function(r){r.material.color.setHex(pal[0],THREE.LinearSRGBColorSpace);r.material.opacity=.4});
    if(keyL)keyL.color.setHex(pal[0],THREE.LinearSRGBColorSpace);
  }
  function resize(){if(!stage)return;var w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;if(renderer){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}if(ctx2d&&canvas){canvas.width=w;canvas.height=h}}
  function labels(){var l=document.getElementById('stage-live');if(l)l.textContent=(typeof THREE==='undefined'?"Canvas 2D · fallback activo":"Three.js en vivo")}
  function ensure(){
    var st=document.getElementById('demo-stage'),cv=document.getElementById('demo-3d-canvas');
    if(!st||!cv)return;
    if(cv===canvas)return;
    canvas=cv;stage=st;ctx2d=null;
    if(renderer){try{renderer.dispose();renderer.forceContextLoss()}catch(e){}renderer=null}
    st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2});
    if(typeof THREE!=='undefined'){
      try{
        if(!built)buildScene();
        renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});renderer.outputColorSpace=THREE.LinearSRGBColorSpace;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
        applyColors();
      }catch(err){renderer=null;ctx2d=cv.getContext('2d')}
    }else{ctx2d=cv.getContext('2d')}
    resize();labels();
    if(reduced)drawStatic();
  }
  function drawStatic(){if(renderer&&scene){applyColors();renderer.render(scene,camera)}else if(ctx2d)draw2D(1.2)}
  var P2=[];for(var q=0;q<70;q++)P2.push({a:Math.random()*Math.PI*2,r:60+Math.random()*130,s:0.4+Math.random()*0.9});
  function draw2D(t){
    if(!ctx2d||!canvas)return;var w=canvas.width,h=canvas.height;
    ctx2d.clearRect(0,0,w,h);
    var cx=w/2,cy=h/2,rot=t*0.22;
    ctx2d.strokeStyle=pal[1];ctx2d.lineWidth=1.6;
    [0.30,0.385].forEach(function(f,j){ctx2d.globalAlpha=j?0.35:0.8;ctx2d.beginPath();if(!j)ctx2d.setLineDash([7,9]);ctx2d.lineDashOffset=rot*46*(j?-1:1);var rr=Math.min(w,h)*f*(1+burst*0.2);ctx2d.ellipse(cx,cy,rr,rr*0.8,0,0,Math.PI*2);ctx2d.stroke()});
    ctx2d.setLineDash([]);ctx2d.globalAlpha=1;ctx2d.fillStyle=pal[1];
    P2.forEach(function(p){var a=p.a+t*0.11*p.s;var rr=p.r*(1+burst*0.7);ctx2d.globalAlpha=0.75;ctx2d.fillRect(cx+Math.cos(a)*rr-1.5,cy+Math.sin(a)*rr*0.75-1.5,3,3)});
    ctx2d.globalAlpha=1;
  }
  var clock=(typeof THREE!=='undefined')?new THREE.Clock():null,t0=performance.now();
  (function loop(){
    requestAnimationFrame(loop);
    if(reduced||!visible)return;
    ensure();
    if(!canvas)return;
    var t=clock?clock.getElapsedTime():(performance.now()-t0)/1000;
    mx+=(tx-mx)*0.05;my+=(ty-my)*0.05;burst*=0.96;
    if(renderer&&scene){
      rings.forEach(function(r,i){r.rotation.z=t*(0.10+i*0.06)*(i%2?-1:1)});
      particles.rotation.y=t*0.022;particles.scale.setScalar(1+burst*0.8);
      camera.position.x=mx*1.3;camera.position.y=0.4-my*0.9;camera.lookAt(0,0,-1);
      renderer.render(scene,camera);
    }else if(ctx2d){draw2D(t)}
  })();
  window.addEventListener('resize',resize);
  var frame=document.querySelector('.map-frame');
  if(frame)new IntersectionObserver(function(es){visible=es[0].isIntersecting}).observe(frame);
  window.DemoStage={
    setPokemon:function(p){
      if(!p)return;
      pal=TYPE_COLORS[p.types[0]]||[0xff6b1a,"#FF6B1A"];
      burst=1.5;ensure();
      if(built)applyColors();
      var g=document.getElementById('stage-ghost');if(g)g.textContent=String(p.id).padStart(3,'0');
      if(reduced)drawStatic();
    },
    burst:function(){burst=1.8;if(reduced)drawStatic()}
  };
  ensure();
})();
