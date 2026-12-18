// @ts-nocheck -- Runtime fiel validado (151 modelos ready): se compila
// desde TypeScript con Bun sin cambiar comportamiento. La lógica pura
// nueva (ataques SV, datos, presupuesto) vive tipada estricta en
// src/lib/ y scripts/; este módulo legacy conserva su semántica exacta
// porque reescribirlo a mano arriesga la fidelidad visual aprobada.
declare const THREE: any;

/* VISTA DE HÁBITAT — el Pokémon central es el GIF animado
   renderizado desde el modelo 3D de los juegos que brinda
   PokeAPI (Showdown; Ultra Sol / Ultra Luna y la Generación V
   como reserva ordenada), como un <img> vivo en el DOM,
   SIEMPRE DE FRENTE y pegado a su base. El navegador anima
   el GIF fotograma a fotograma; el sprite nunca gira como
   una carta (inclinación con topes duros ±18°/±12°).
   El 3D vive alrededor: pedestal, anillos, tótem y partículas
   WebGL tras él. «Barrido de cámara» es una toma
   cinematográfica completa que mueve la cámara y las capas
   con parallax, sin girar al Pokémon. Los ataques de
   Combate se ejecutan aquí: embestida o carga y descarga
   según la categoría, efecto de partículas por tipo,
   impacto, destello y sonido sintetizado. */
(function(){
  /* Iconos propios del hábitat: app-3 no puede depender de que
     app-1 haya exportado ico (una caché mezclada de versiones
     dejaba ico sin definir, sweepLabel lanzaba y HabStage nunca
     se definía: sin modelo, sin pedestal y botones vacíos). */
  var ICO_LOCAL={
    camera:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8.2 7L9.8 3.8h4.4L15.8 7z" fill="currentColor"/><rect x="2.8" y="7" width="18.4" height="13" rx="3" fill="currentColor"/><circle cx="12" cy="13.5" r="4.1" fill="#F8F8F8"/><path d="M8 13.5a4 4 0 0 1 8 0z" fill="#EE1515"/><circle cx="12" cy="13.5" r="1.25" fill="#22242A"/><circle cx="19" cy="9.8" r="1.05" fill="#FACC15"/></svg>',
    flip:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M20.4 8.6A9.4 9.4 0 0 0 5 5.4"/><path d="M3.6 15.4A9.4 9.4 0 0 0 19 18.6"/></g><path d="M4.2 2.6l.9 3.4-3.4.6zM19.8 21.4l-.9-3.4 3.4-.6z" fill="currentColor"/><circle cx="12" cy="12" r="4.4" fill="#F8F8F8"/><path d="M7.7 12a4.3 4.3 0 0 1 8.6 0z" fill="#EE1515"/><circle cx="12" cy="12" r="1.4" fill="#22242A"/></svg>',
    stop:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5.4" y="5.4" width="13.2" height="13.2" rx="2.6" fill="currentColor"/></svg>'
  };
  var ico=function(name){return ICO_LOCAL[name]||''};
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TYPE_COLORS={"Fuego":0xee8130,"Agua":0x6390f0,"Planta":0x7ac74c,"Eléctrico":0xf7d02c,"Fantasma":0x735797,"Psíquico":0xf95587,"Normal":0xa8a77a,"Hada":0xd685ad,"Veneno":0xa33ea1,"Volador":0xa98ff3,"Hielo":0x96d9d6,"Lucha":0xc22e28,"Tierra":0xe2bf65,"Bicho":0xa6b91a,"Roca":0xb6a136,"Dragón":0x6f35fc,"Acero":0xb7b7ce,"Siniestro":0x705746};
  var TYPE_FX={
    "Fuego":{c:["#FF6B1A","#FFCB05","#DC2626"],shape:"flame",grav:-320,img:["fireball","flareball"]},
    "Agua":{c:["#38BDF8","#BAE6FD","#2563EB"],shape:"drop",grav:620,img:["waterwisp"]},
    "Eléctrico":{c:["#FFCB05","#FFF7CC","#F59E0B"],shape:"spark",grav:60,img:["electroball","shine"]},
    "Planta":{c:["#4ADE80","#BBF7D0","#16A34A"],shape:"leaf",grav:300,img:["leaf1","leaf2"]},
    "Hielo":{c:["#A5F3FC","#FFFFFF","#38BDF8"],shape:"shard",grav:420,img:["iceball","icicle"]},
    "Veneno":{c:["#C084FC","#F0ABFC","#7C3AED"],shape:"bubble",grav:-190,img:["poisonwisp"]},
    "Tierra":{c:["#D8B45A","#FDE68A","#92400E"],shape:"chunk",grav:760,img:["mudwisp","rock1"]},
    "Roca":{c:["#CBB26A","#E7E5E4","#78716C"],shape:"chunk",grav:820,img:["rock1","rock2","rock3"]},
    "Psíquico":{c:["#F472B6","#FBCFE8","#DB2777"],shape:"dot",grav:-120,img:["mistball","purplewisp"]},
    "Fantasma":{c:["#A78BFA","#DDD6FE","#5B21B6"],shape:"wisp",grav:-150,img:["shadowball","purplewisp","blackwisp"]},
    "Dragón":{c:["#818CF8","#C7D2FE","#4338CA"],shape:"flame",grav:-240,img:["purplewisp","bluefireball"]},
    "Acero":{c:["#CBD5E1","#FFFFFF","#64748B"],shape:"spark",grav:300,img:["gear","shine"]},
    "Hada":{c:["#F9A8D4","#FCE7F3","#EC4899"],shape:"dot",grav:-160,img:["mistball","shine","heart"]},
    "Volador":{c:["#BAE6FD","#FFFFFF","#7DD3FC"],shape:"spark",grav:40,img:["feather"]},
    "Bicho":{c:["#A3E635","#ECFCCB","#65A30D"],shape:"leaf",grav:260,img:["leaf1","leaf2"]},
    "Lucha":{c:["#F87171","#FECACA","#B91C1C"],shape:"spark",grav:200,img:["fist","impact"]},
    "Normal":{c:["#FDE68A","#FFFFFF","#D6C48F"],shape:"dot",grav:240,img:["wisp","shine"]},
    "Siniestro":{c:["#8D7B6C","#D6D3D1","#292524"],shape:"wisp",grav:-90,img:["blackwisp","shadowball"]}
  };
  var hv=document.getElementById('habitat-view'), canvas=document.getElementById('hab-3d');
  if(!hv||!canvas)return;
  var ghostEl=document.getElementById('hab-ghost');
  var liveEl=document.getElementById('poke-live3d');
  var tiltEl=document.getElementById('poke-tilt');
  var mainImg=document.getElementById('poke-main');
  var auraImg=document.getElementById('poke-aura');
  var bgEl=document.getElementById('hab-bg');
  var flashEl=document.querySelector('.hab-flash');
  var fxCanvas=document.getElementById('hab-attack-fx');
  var fxCtx=fxCanvas?fxCanvas.getContext('2d'):null;
  /* Sprites de efectos reales: los que usa el simulador de
     combate de los juegos para dibujar los ataques (bolas de
     fuego, rayo, hojas, mordisco, zarpazo, puño, telaraña…).
     Viven en assets/ y se dibujan grandes, rotando y con
     brillo, en la dirección a la que mira el Pokémon. PokeAPI
     no ofrece animaciones de ataques; estos son los sprites
     de efectos del propio ecosistema de los juegos. */
  var FX_IMGS={};
  /* Los 46 sprites FX se precargan en idle: no compiten con el
     modelo/fondo de la ficha y están listos antes del primer
     ataque (fxImg ya tolera que aún no hayan llegado). */
  function preloadFx(){
    ['fireball','bluefireball','electroball','energyball','flareball','iceball','mistball','shadowball',
     'wisp','purplewisp','poisonwisp','waterwisp','mudwisp','blackwisp','leaf1','leaf2','petal','feather',
     'icicle','rock1','rock2','rock3','lightning','impact','hitmarker','leftslash','rightslash',
     'leftclaw','rightclaw','topbite','bottombite','fist','foot','heart','shine','sound','moon','web',
     'bone','sword','gear','rainbow','stare','alpha','shell'].forEach(function(n){
      if(FX_IMGS[n])return;
      var im=new Image();im.decoding='async';im.src='/scene/fx/fx-'+n+'.png';FX_IMGS[n]=im;
    });
  }
  if(window.requestIdleCallback)requestIdleCallback(preloadFx,{timeout:10000});
  else setTimeout(preloadFx,1200);
  function fxImg(name){var im=FX_IMGS[name];return (im&&im.complete&&im.naturalWidth)?im:null}
  function drawFxSprite(name,x,y,size,rot,alpha,flip,blend){
    var im=fxImg(name);if(!im)return false;
    var ar=im.naturalWidth/im.naturalHeight;
    var w=size,h=size/ar;
    if(h>size*1.9){h=size*1.9;w=h*ar}
    fxCtx.save();
    fxCtx.globalAlpha=alpha==null?1:alpha;
    if(blend)fxCtx.globalCompositeOperation=blend;
    fxCtx.translate(x,y);
    if(flip)fxCtx.scale(-1,1);
    if(rot)fxCtx.rotate(rot);
    fxCtx.drawImage(im,-w/2,-h/2,w,h);
    fxCtx.restore();
    return true;
  }
  var fxPops=[];
  function popFx(name,x,y,size,rot,blend,dur){
    fxPops.push({img:name,x:x,y:y,size:size,rot:rot||0,blend:blend||null,start:performance.now(),dur:dur||480});
  }
  var MAX_RY=0.314, MAX_RX=0.21;
  function clamp(v,a,b){return v<a?a:(v>b?b:v)}
  function lerp(a,b,t){return a+(b-a)*t}
  function easeIO(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
  function easeOut(t){return 1-Math.pow(1-t,3)}
  function easeOutBack(t){var c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)}
  var tx=0,ty=0,mx=0,my=0,burst=0,hex=0xff6b1a;
  var moveOn=true, dragging=false, dragX=0, dragY=0, dragBase=0, dragTilt=0, lastDragX=0,lastDragY=0;
  var hopStart=-1, appearStart=-1, appearDir=0, curP=null, zoneKind='', backView=false, modelMode=true, loadSeq=0, captureHide=false;
  var modelKeyApplied='', capturePoseState=null, captureMats=null;
  var natW=0,natH=0,spriteBBox=null;
  var modelGroup=null,modelObj=null,modelMixer=null,modelAction=null,modelSway=null,modelLife=false,modelBaseScale=1,modelSize=null,modelFitW=0,modelFitD=0;
  /* Presentación por defecto en tres cuartos, como en Pokémon GO:
     de frente exacto, los cuadrúpedos eran solo cabeza y lomo
     (Rhyhorn, Slowpoke, Bulbasaur) y la cara quedaba plana. */
  var MODEL_YAW=-0.34;
  /* ============================================================
     PIPELINE DE MODELOS GO — procedimiento reproducible, especie
     a especie, con puerta del usuario. Documento completo y
     exhaustivo en assets/MODEL-PIPELINE.md; esto es el registro
     ejecutable. Una especie SOLO entra aquí cuando llega su turno
     en la lista uno por uno y Nacho la aprueba en la ficha real;
     estar en el registro no declara «ready» a ninguna otra, y el
     mecanismo genérico (apoyo en placa, opacidad, órbita) no
     sustituye esa aprobación.
     Cada entrada declara, medido en la fuente y en la ficha:
       yaw          retrato de entrada frontal 3/4 (radianes)
       presentScale escala de presentación sobre el encuadre
       restLift     holgura de reposo sobre la placa, fracción
                    de la altura del modelo (reposa, no flota
                    ni se hunde dentro de la placa)
       face         atlas de expresiones compuesto sobre la piel
                    de la variante (ver composeFaceAtlas)
       bodySeam     costura real del cuerpo a reforzar, si la
                    luz de la ficha la lava (ver reinforceBodySeam)
     #001 Bulbasaur: cara aprobada por Nacho el 2026-12-11 tras
     componer su atlas Eye1 sobre la piel; asiento en placa
     ajustado después (un poco más pequeño, un poco más arriba,
     reposando sobre la placa sin meterse dentro). Su cabeza es
     ancha y los ojos viven en los laterales: con el giro general
     el ojo lejano quedaba rebanado por la silueta, así que su
     retrato es un tres cuartos más frontal (-0,18), ambos ojos
     enteros y el bulbo visible detrás. Nacho lo declaró ready
     del todo y pidió solo hacerlo un poco más pequeño porque
     lo seguía viendo súper grande: presentScale 0,92 → 0,80,
     reposando igual sobre la placa (la placa no encoge).
     #002 Ivysaur: inscrito en su turno, pendiente de la puerta
     de Nacho. Fuente verificada pm0002_00_Rig (solo Rig.fbx,
     BodyAll1 y Eye1, mismos nombres que embebe el GLB local).
     Su cara es el mismo parche de superficie FaceGO (120
     vértices, 44 exactos sobre el cuerpo) y su atlas Eye1
     (256×512) se muestrea en la fila neutra (u 0,010–0,490,
     v −0,988…−0,786 con wrap): con el mecanismo anterior el
     alphaTest abría el hueco y asomaba el interior malva de
     la cabeza bajo cada ojo. Se compone sobre la piel medida
     en la mitad inferior de su BodyAll1 (512×1024; arriba van
     hojas y capullo, cuyo rosa/amarillo es el color dominante
     del atlas entero y no es piel): regular [105,212,228],
     shiny [167,200,138]. Misma cabeza ancha de ojos laterales
     que Bulbasaur: retrato −0,18. Sin bodySeam: su boca ya se
     lee (costura, colmillo y fosas) y su UV no comparte isla
     espejada como la de Bulbasaur; sin costura lavada medida
     no se pinta nada.
     #003 Venusaur: la prueba de golpe #003–#009 NO funcionó en
     el dispositivo de Nacho en ninguna de las siete (2026-12-11),
     así que el lote se deshace: #004–#009 salen del registro y
     vuelven a esperar su turno uno por uno; no se prueba lote
     #004–#006 hasta que Nacho valide #003. Revisión contra los
     aprobados #001/#002: mismo mecanismo (parche FaceGO, atlas
     Eye1 256×512 en fila neutra u 0,022–0,478 / v −0,987…−0,771
     con wrap, composición sobre piel), piel registrada igual al
     fondo real del atlas en regular y shiny, GLB con las
     texturas pm0003 embebidas e idle ba10_waitA01; en carga
     fresca la ficha compone la cara (ambos ojos enteros, sin
     hueco ni borde, espalda sin fragmentos, shiny correcto).
     La diferencia que sí puede explicar «ninguna de las siete»
     en su pantalla y ninguna en carga fresca es una versión
     servida/caché anterior al registro del lote: por eso los
     modelos inscritos llevan URL versionada (ver modelUrl) y
     esta entrega es solo #003 para su puerta. Ajustes de
     presentación medidos en ficha: retrato más frontal (−0,12,
     con −0,18 el ojo lejano vivía en la silueta) y escala 0,96
     (con 0,90 se presentaba pequeño para su flor; la huella
     sigue dentro de la placa). Piel regular exacta del fondo
     del atlas [107,209,225]. Nacho lo validó como perfecto el
     2026-12-11 y autorizó probar el lote #004–#006.
     Lote #004 Charmander, #005 Charmeleon, #006 Charizard
     (2026-12-11, pipeline revisada, URL versionada pipeline-4):
     fuentes pm0004/pm0005/pm0006 verificadas en los GLB locales
     (texturas embebidas con esos nombres; #004 sin idle en la
     fuente, pose de reposo GO; #005/#006 idle waitA01; #006
     cuerpo BodyA/BodyB). Cara parche de superficie en las tres:
     #004 material FaceGO, UV u 0,016–0,485 / v −0,969…−0,755
     con wrap (fila neutra); #005 material Eye, u 0,015–0,487 /
     v 0,042–0,185; #006 material Eye, u 0,023–0,477 /
     v 0,084–0,180. Piel = fondo real del atlas Eye1 medido en
     cada GLB, regular y shiny por separado. Llama de cola
     flame:true en las tres (degradado por la UV medida de la
     cáscara FireSten/FireCore, opaca). Retratos medidos en
     ficha en la pasada anterior: #004 −0,16, #005 −0,20 (con
     el giro general el ojo lejano quedaba en la silueta),
     #006 +0,30 (giro contrario: su idle gira la cabeza a su
     izquierda y con el general entraba de perfil; con +0,30
     entra frontal, alas abiertas). Escalas 0,92 / 0,98 / 1,0.
     Sin bodySeam: ninguna boca lavada medida. #007 no se toca.
     Nacho lo declaró perfecto el 2026-12-11: la pipeline
     funciona y autorizó ejecutarla para los siguientes diez.
     Lote #007–#016 (2026-12-11, pipeline revisada, URL
     versionada pipeline-5): fuentes pm0007–pm0016 verificadas
     en PokeMiners y en los GLB locales (regular y shiny, idle
     waitA01 en las diez). Cara parche de superficie compuesta
     sobre la piel medida en los vértices del cuerpo que
     rodean el parche, regular y shiny por separado:
     #007 Squirtle Eye 120 vértices (52 exactos), UV
     u 0,097–0,440 / v 0,008–0,243, piel [113,219,251] /
     [180,224,234]; #008 Wartortle Eye 60 (30 exactos),
     u 0,019–0,499 / v 0,030–0,224, [162,191,247] /
     [190,182,230]; #009 Blastoise Eye 160 (54 exactos),
     u 0,015–0,484 / v 0,022–0,228, cuerpo BodyA/BodyB,
     [141,175,218] / [170,161,203]; #011 Metapod Eye 202
     (42 exactos), u 0,016–0,483 / v 0,005–0,241, ojos
     blancos entrecerrados de su atlas, [182,216,118] /
     [255,116,51] (shiny naranja); #013 Weedle Eye 40
     (24 exactos), u 0,011–0,500 / v 0,047–0,214,
     [216,179,125] / [230,220,114] — ojo: el fondo del
     atlas shiny NO cambió con la variante y sigue canela
     [213,179,124]; la piel shiny se mide en el cuerpo
     amarillo, no en el atlas, o el parche saldría canela
     sobre la cabeza amarilla.
     Excepciones nombradas, diagnosticadas en la fuente:
     #010 Caterpie no trae Eye1 (solo Body1): ojos y boca
     viven en la textura del cuerpo, sin atlas que componer.
     #012 Butterfree no trae Eye1: ojos compuestos rojos en
     BodyB, cuerpo BodyA y alas BodyC (pm0012_00 y
     pm0012_01, una por ala; blancas regular, rosas shiny).
     #014 Kakuna: su Eye1 (128×128, material Bug, 64
     vértices exactos sobre el cuerpo, UV u 0,040–0,969 /
     v 0,116–0,698) es opaco entero (alfa 255 en todo el
     atlas, un solo ojo pintado con su piel alrededor):
     componerlo es la identidad, se inscribe con su piel
     medida [228,208,117] / [164,222,63] y se pinta entero
     como el cuerpo. #015 Beedrill no trae Eye1: ojos rojos
     en BodyC, cuerpo BodyA y alas BodyB (BLEND en la
     fuente, alfa de textura 255: se pintan opacas como
     manda la regla de opacidad verificada en píxel).
     #016 Pidgey: su Eye 16 vértices exactos, UV
     u 0,012–0,490 / v 0,083–0,188, es calcomanía de ojo
     sobre cabeza completa — la franja negra del ojo vive
     en la textura del cuerpo bajo el parche y el alfa del
     atlas solo marca el ojo; componerlo opaco sobre una
     piel única borraría la franja. Se inscribe como
     excepción decal: alphaTest, levantado un pelo, sin
     composición. Retratos medidos en ficha: #007 −0,28,
     #008 −0,30, #009 −0,28 (caparazones, pasadas previas);
     #010 −0,26 y #011 −0,22 (ojos laterales: con el giro
     general solo se veía un ojo y demasiado frontal ambos
     quedaban rebanados en la silueta); #012 −0,28,
     #013 −0,30, #014 −0,28,
     #015 −0,30, #016 −0,20. Escalas 0,90–0,94 y
     restLift 0,014 en las diez; #012/#015 se presentan
     suspendidas sobre la placa por anatomía (alas), con
     el contacto en la punta inferior del modelo. Sin
     bodySeam: ninguna boca lavada medida. #017 no se toca.
     Nacho confirmó el 2026-12-12 que funcionan todas ellas y
     pidió continuar desde #016 incluido hasta #026.
     Lote #016–#026 (2026-12-12, pipeline revisada, URL
     versionada pipeline-6): #016 Pidgey se reinscribe tal cual
     estaba aprobado (excepción decal sobre su franja negra).
     Fuentes pm0017–pm0026 verificadas en los GLB locales
     regular/shiny: #017 BodyA1+BodyB1 512×512 + Eye1; #018
     BodyA1+BodyB1 + Eye1; #019/#020 Body1 512×512 + Eye1;
     #021 BodyAll1 256×512 + Eye1, sin idle en la fuente;
     #022 BodyA1+BodyB1 + Eye1 256×256; #023 Body1 256×512 +
     Eye1, idle waitA01_euler; #024 BodyA1 512×512 + BodyB1
     256×512 + Eye1; #025 BodyA1 + BodyB1 128×512 (mejillas)
     + Face1 512×512, sin idle; #026 Body1 + BodyB1 128×512
     (mejillas) + Face 512×512, sin idle. El resto trae
     waitA01.
     Cara parche de superficie compuesta sobre la piel medida
     en los vértices del cuerpo coincidentes con el parche,
     regular y shiny por separado: #019 Eye 106 vértices
     (40 exactos), UV u 0,010–0,487 / v 0,011–0,218, piel
     [171,140,189] / [176,189,137]; #020 Eye 54 (32),
     u 1,021–1,479 / v −0,936…−0,803 con wrap, [208,159,68] /
     [208,97,66]; #021 FaceGO 58 (32), u 0,011–0,487 /
     v −0,961…−0,773 con wrap, [185,130,90] / [190,190,104];
     #022 Eye 36 (28), u 0,014–0,486 / v 0,014–0,236,
     [211,150,80] / [171,171,98]; #023 Eye 74 (28),
     u 0,011–0,490 / v 0,033–0,233, [191,142,190] /
     [165,179,131] — su atlas trae además la mandíbula crema
     con alfa, que la composición conserva; #024 Eye 48 (32),
     u 0,015–0,490 / v 0,055–0,204, [175,158,209] /
     [197,170,98]; #025 FaceGO 130 (42), u 0,006–0,707 /
     v −1,994…−0,766 con wrap, [255,228,103] / [251,174,16];
     #026 FaceGO 84 (46), u 0,010–0,742 / v −1,980…−0,786
     con wrap, [239,193,86] / [239,144,85].
     Excepciones nombradas: #017 Pidgeotto y #018 Pidgeot,
     como #016, calcomanía de ojo sobre la franja negra del
     plumaje (Eye 30/28 vértices, 24 exactos en ambas; el
     fondo del atlas regular es negro/gris y el cuerpo bajo
     el parche mezcla franja, cresta y crema: componer opaco
     sobre una piel única borraría la franja). Alas en
     BodyB, opacas. #025/#026 mejillas: el parche FaceBodyB
     (BodyB1, círculos rojo/amarillo) sigue como calcomanía
     levantada con alphaTest y el fondo recortado, nunca
     compuesto sobre la piel; la cara FaceGO sí se compone.
     Serpientes #023/#024 reposan sobre su propio cuerpo
     enrollado/capucha en la placa. Sin bodySeam: ninguna
     boca lavada medida. Ajustes tras ver la ficha real:
     #019/#020/#022 giro contrario (+0,10/+0,10/+0,15, como
     Charizard) porque su idle gira la cabeza a su izquierda
     y con giro negativo entraban de perfil con un solo ojo;
     #023 retrato más frontal (−0,12) y escala 0,96, ojos
     laterales pequeños sobre la rosca; #018/#022/#026
     escala 1,0 porque alas y cola encuadran y se presentaban
     pequeños sobre una placa enorme. #027 no se toca.
     Corrección tras la puerta de Nacho (2026-12-12, URL
     versionada pipeline-7): Pidgeot seguía mal, Fearow se
     quedaba por debajo de la placa y se cortaba, Ekans se
     veía muy grande y Pikachu/Raichu se veían mal en los
     mofletes. Diagnóstico medido en la ficha real durante
     todo el idle, no en un fotograma: #018 y #022 vuelan en
     su idle GO (alas que bajan bajo el nivel de las patas y
     raíz que desciende), pero el contacto se medía en el
     primer fotograma (mixer.update(0,001)): Fearow acababa
     medio cuerpo bajo el disco de la placa, cortado por él,
     y Pidgeot flotaba pegado a la placa con las puntas de
     ala rozándola y la cara baja, ojos como rendijas blancas
     bajo la cresta. Nueva opción cycleContact: el contacto
     y la altura de encuadre se miden muestreando el ciclo
     idle completo (25 fases), así ninguna fase baja de la
     placa; la especie se presenta en vuelo deliberado sobre
     su sombra, como en GO, no hundida ni rozando. #018
     además pitch −0,14 (levanta la cara: su cabeza entra
     baja y la cresta tapaba los ojos) y decalAlphaTest
     0,18 (el alfa de su ojo es degradado y con 0,32 la
     pupila y el contorno se erosionaban hasta dejar la
     rendija blanca); escala 1,12 y retrato −0,16. #022 escala 1,02, pitch −0,10 y
     retrato +0,08. #023 Ekans escala 0,96 → 0,74: su rosca
     tapaba la placa entera y se presentaba enorme; ahora
     reposa dentro de ella con margen. #025/#026 mofletes:
     el parche FaceBodyB NO es calcomanía, es parche de
     superficie (26/88 y 40/76 vértices exactos sobre el
     cuerpo, piel uniforme medida bajo él, alfa binario
     0/255 en el círculo): tratarlo como calcomanía
     levantada con alphaTest y material sin iluminar lo
     dejaba como óvalo duro flotante, recortado en la
     silueta y despegado del sombreado de la cabeza. Ahora
     se compone sobre la piel de cada variante igual que la
     cara (opción cheek, mismo composeFaceAtlas), opaco e
     iluminado como el cuerpo, sin levantarlo: el círculo
     queda pintado en la mejilla, entero en el retrato 3/4.
     Lote #027–#036 (2026-12-12, pipeline-7): fuentes
     pm0027–pm0036 verificadas en los GLB locales
     regular/shiny, idle waitA01 en las diez. Cara parche
     de superficie compuesta sobre la piel medida en los
     vértices del cuerpo coincidentes, regular y shiny:
     #027 Sandshrew Eye 128 (40 exactos), BodyA1+BodyB1,
     UV u 0,016–0,484 / v 0,039–0,242, piel [234,207,109] /
     [164,215,131] (shiny verde); #028 Sandslash Eye 104
     (34), BodyA1+BodyB1 (púas), u 0,015–0,500 /
     v 0,041–0,220, [236,207,109] / [204,195,127];
     #029 Nidoran♀ Eye 66 (36), u 0,012–0,488 /
     v 0,029–0,192, [188,204,244] / [232,192,242];
     #030 Nidorina Eye 102 (44), u 0,010–0,490 /
     v 0,013–0,208, [165,219,226] / [203,153,193];
     #031 Nidoqueen Eye 94 (40), u 0,013–0,488 /
     v 0,034–0,208, [139,175,204] / [147,165,123];
     #032 Nidoran♂ Eye 56 (32), u 0,019–0,479 /
     v 0,017–0,227, [195,155,193] / [180,207,241];
     #033 Nidorino Eye 80 (36), u 0,012–0,489 /
     v 0,043–0,207, [194,153,194] / [153,170,194];
     #034 Nidoking Eye 72 (36), BodyA1+BodyB1,
     u 0,010–0,490 / v 0,006–0,244, [184,132,177] /
     [103,145,210] — ojo: el fondo del atlas shiny NO
     cambió y sigue morado regular [183,130,178]; la piel
     shiny se mide en el cuerpo azul, como en Weedle.
     #035 Clefairy y #036 Clefable: material Face (no
     Eye/FaceGO) con su textura Face 512×512, alfa 0,994
     (ojos finos de su atlas GO, excepción conocida: es la
     fuente, no se engordan), Face 40 (30 exactos),
     u 0,006–0,737 / v 0,031–0,232, piel [239,206,211] /
     [253,233,231]; #036 Face 48 (26), u 0,008–0,748 /
     v 0,008–0,243, [248,220,211] / [253,233,231] (el
     fondo del atlas shiny tampoco cambió en #036).
     Sin bodySeam en ninguna. #037 no se toca.
     Corrección tras la puerta siguiente (2026-12-12, URL
     versionada pipeline-8): Nacho confirma que todo lo demás
     funciona, pero #018 Pidgeot sigue mal y #025 Pikachu /
     #026 Raichu tienen un modelo raro que no se mueve como el
     resto. Diagnóstico comparando con #016 Pidgey y #017
     Pidgeotto aprobados: la calcomanía de ojo de Pidgeot es
     la misma excepción sobre la franja (Eye 28 vértices, 24
     exactos, u 0,015–0,484 / v 0,107–0,216), pero su atlas
     trae el ojo como rendija blanca con la pupila al borde
     (alfa 255 solo en el 2,1 % del atlas, frente al 4,5 % de
     Pidgey y el 5,1 % de Pidgeotto) y el encuadre por
     envergadura de ciclo lo presentaba pequeño, flotando
     alto sobre una placa enorme y vacía: el ojo no se leía
     a tamaño de ficha. No se inventa un ojo mayor: se
     presenta como héroe (presentScaleDesk 1,34 con
     frameWidthDesk 0,85 — la envergadura ya no manda en el
     encuadre de escritorio — y 1,18 en móvil), retrato más
     frontal (−0,12, ambos ojos enteros), pitch −0,10,
     calcomanía levantada un pelo más (decalLiftFactor
     0,011: con el idle el parche se hundía en la mejilla) y
     alphaTest 0,12 para que pupila y contorno no se
     erosionen; restLift −0,045 baja el vuelo hacia la placa
     (las puntas de ala en la fase baja quedan fuera del
     radio del disco, pasan a su lado sin cortarse, y las
     garras ya no cuelgan sobre el vacío).
     #025/#026: su FBX de GO viene sin animación (entre las
     16 especies sin idle en la fuente; el GLB no trae
     ningún clip, verificado), así que se quedaban en pose
     de reposo mientras el resto respira con su idle. Vida
     procedural sobre el propio rig GO (proceduralIdle, ver
     buildProceduralIdle): respiración del pecho, cabeza que
     mira alrededor, orejas que se mueven con retraso por
     segmentos y un tic ocasional, cola que ondula por
     segmentos y brazos que acompañan; rotaciones pequeñas
     en ejes del modelo, pies plantados, sin deformar la
     malla ni tocar cara/mofletes ya aprobados.
     Lote #037–#046 (2026-12-12, pipeline-8): fuentes
     pm0037–pm0046 verificadas en los GLB locales regular/
     shiny, idle waitA01 en las diez. Cara parche de
     superficie compuesta sobre la piel medida en los
     vértices del cuerpo coincidentes, regular y shiny:
     #037 Vulpix Face 58 (34 exactos), BodyA1+BodyB1,
     u 0,016–0,750 / v 0,011–0,241, piel [202,143,109] /
     [219,201,118] (el fondo del atlas shiny no cambió);
     #038 Ninetales Eye 64 (36), u 0,060–0,456 /
     v 0,011–0,239, [239,228,131] / [189,185,196];
     #039 Jigglypuff Face 210 (54), Face 1024×512 con alfa
     parcial alto en el ojo, u 0,007–0,745 / v 0,013–0,237,
     [243,214,224] / [244,211,234]; #040 Wigglytuff Face
     132 (46), u 0,007–0,745 / v 0,006–0,244,
     [243,214,224] / [231,192,233]; #042 Golbat Eye 52
     (36), u 0,018–0,485 / v 0,033–0,206, [68,138,174] /
     [106,166,50] (fondo del atlas shiny sin cambiar);
     #043 Oddish Eye 40 (32, textura Face),
     u 0,025–0,750 / v 0,014–0,241, [82,126,159] /
     [105,183,70]; #044 Gloom Eye 66 (32) con atlas opaco
     entero (alfa 255 en todo el Eye1, como Kakuna:
     componer es la identidad), u 0,019–0,500 /
     v 0,027–0,226, [97,134,163] / [112,164,99];
     #045 Vileplume Face 30 (26), u 0,011–0,750 /
     v 0,014–0,238, [97,135,163] / [97,173,109].
     Excepciones nombradas: #041 Zubat sin primitiva de
     cara (sin ojos; boca y colmillos en la textura del
     cuerpo, alas en mallas propias) y #046 Paras con ojos
     Eye_MatCap sin textura (esfera MatCap de GO, ya
     reproducida: esclerótica blanca y pupila frontal).
     #044/#045 traen las dos formas de GO (_00/_01) como
     dos mallas solapadas de igual caja y esqueleto en el
     mismo GLB: dropDuplicateForm oculta la segunda forma
     para que no se peleen en z-fighting sobre la misma
     superficie. #041/#042 vuelan en su idle (alas que
     bajan bajo el cuerpo): cycleContact como Fearow.
     Sin bodySeam en ninguna. #047 no se toca.
     Ajustes tras ver el lote en ficha (pipeline-9):
     #038 entraba de perfil (su idle gira el cuerpo, cabeza
     a la izquierda y colas a la derecha): giro contrario
     +0,28 como Charizard para frontal 3/4. #041 con
     cycleContact quedaba diminuto y alto (su idle sube la
     raíz hasta el 47 % de su altura de ciclo): sin
     cycleContact, contacto en el fotograma inicial,
     escala 0,82 y restLift −0,32: el vuelo sube y baja
     sobre la placa como Butterfree sin tocar el número.
     #042 héroe de escritorio como Pidgeot
     (presentScaleDesk 1,28, frameWidthDesk 0,80,
     restLift −0,16). #045 pitch +0,10 para enseñar el
     haz de la flor. #044 shiny: la textura corporal
     shiny de la fuente trae labios y baba desplazados a
     otra zona del atlas (banda blanca y franja amarilla
     alrededor del cuerpo, baba tostada): reparada en el
     propio GLB shiny devolviendo labios/baba a las
     posiciones medidas en la textura regular y borrando
     los rectángulos desplazados; geometría, UV y colores
     shiny intactos.
     Revisión completa #001–#050 (2026-12-12, pipeline-10):
     Nacho reporta que la última iteración rompió #016 Pidgey
     y #017 Pidgeotto aprobados y que hasta #050 todo funciona
     medianamente, pero hay que revisar todos. Revisadas las
     cincuenta en ficha real, regular y shiny (100 capturas),
     cara/ojos, presentación, placa y movimiento. Causa de la
     regresión en la línea Pidgey: la corrección de #018
     (decalAlphaTest 0,12, decalLiftFactor 0,011, pitch y
     héroe de escritorio) se aplicó solo a Pidgeot; Pidgey y
     Pidgeotto quedaron con alphaTest genérico 0,32 que
     erosiona pupila y contorno hasta rendija, y Pidgeotto
     además vuela en su idle sin cycleContact (alas bajo la
     placa en fase baja, cuerpo pequeño por envergadura).
     Restauradas con el mismo tratamiento de calcomanía de
     #018 sin tocar #018: #016 pitch −0,06, retrato −0,16,
     escala 0,96; #017 pitch −0,08, retrato −0,16,
     cycleContact, héroe de escritorio 1,18/0,88 y vuelo bajo
     restLift −0,02. Correcciones de presentación donde el
     cuerpo se perdía por envergadura/cola o flotaba alto
     sobre placa enorme: #006 héroe 1,20/0,86; #010 retrato
     −0,14 pitch −0,06 escala 0,96 (ojos); #012 héroe
     1,16/0,86 restLift −0,08; #019 héroe 1,14/0,90; #022
     héroe 1,28/0,82 restLift −0,20; #023 giro frontal
     +0,02 (la cabeza entraba de perfil); #032/#033 pitch
     −0,16 (cabeza baja); #035/#036 retrato −0,10 (cara de
     perfil); #038 giro +0,12 (el idle lo ponía de espaldas);
     #041 escala 0,90 héroe 1,06/0,88 restLift −0,40; #042
     héroe 1,42/0,76 restLift −0,40; #043 escala 0,98
     retrato −0,16; #045 pitch −0,10 retrato −0,16 (la flor
     tapaba la cara). Movimiento: #004 y #021 tampoco traen
     idle en la fuente (como #025/#026): vida procedural de
     cuerpo entero anclada en el contacto (proceduralLife,
     respiración y balanceo mínimos, sin deformar). Lote
     #047–#050 inscrito: #047 Parasect sin Eye1, cara en el
     cuerpo bajo la seta (BodyB/BodyASpc00, idle waitA01);
     #048 Venonat sin Eye1, ojos compuestos en el cuerpo
     (BodyA/BodyB); #049 Venomoth ojos MatCap como #046,
     alas en BodyB, cycleContact y héroe 1,16/0,84; #050
     Diglett Eye 32 vértices (20 exactos), UV u 0,041–0,490 /
     v 0,009–0,239, piel medida en el cuerpo [185,153,125] /
     [191,156,117] (los vértices coincidentes caen en la zona
     gris de la textura; la piel es el color dominante del
     cuerpo y fondo del atlas, regular y shiny por separado).
     Sin cambios: #001–#003, #005, #007–#009, #011, #013–#015,
     #018, #020, #024–#031, #034, #037, #039, #040, #044,
     #046 (cara, placa y movimiento correctos en regular y
     shiny). Ninguna se declara ready: puerta de Nacho.
     Corrección línea Pidgey + lote #051–#060 (2026-12-12,
     pipeline-11): Nacho reporta #016/#017 siguen mal y ahora
     #018 también; #050 bien, de ahí en adelante mal. Causa
     raíz medida en la fuente GO pm0016–pm0018, no alpha a
     ciegas: el Eye1 (256×512) trae la cara entera pintada en
     RGB —cresta, franja negra, mejilla crema, ojo con
     contorno y pupila— y el alfa solo marca el ojo (alfa 255
     en el 4,5 %/5,1 %/2,1 % del atlas, degradado en el
     4,1 %/10,1 %/3,8 %). El parche Eye es superficie (16/16,
     24/30 y 24/28 vértices exactos sobre el cuerpo; UV
     u 0,012–0,490 v 0,083–0,188, u 0,014–0,485 v 0,078–0,178
     y u 0,015–0,484 v 0,107–0,216) y el cuerpo bajo él mezcla
     franja, cresta y crema sin el contorno del ojo alineado.
     Como calcomanía alphaTest solo se pintaba blanco/pupila:
     rendija sin contorno en las tres, regular y shiny (el
     atlas shiny sí trae sus colores: oliva, verde/dorado y
     dorado). Ahora face.opaqueRgb pinta el parche entero con
     su RGB de fuente, opaco e iluminado, polygonOffset −2,
     sin levantar ni componer sobre piel única. Además el
     héroe era solo de escritorio: en móvil la envergadura de
     ciclo encogía a #017/#018 y los hundía tras la placa;
     frameWidth móvil 0,80/0,82 y presentScale móvil
     1,14/1,24 (escritorio intacto), restLift #017 0,02 y
     #018 −0,02 con cycleContact en ambas.
     Lote #051–#060, fuentes pm0051–pm0060 verificadas en los
     GLB locales regular/shiny, idle waitA01 en las diez.
     Cara parche de superficie compuesta sobre la piel medida
     en los vértices del cuerpo coincidentes, regular y shiny:
     #051 Dugtrio material AEye (EyeA1 512×512) 84 vértices
     (54 exactos), u 0,013–0,237 / v 0,008–0,120,
     [185,153,125] / [191,156,117]; #052 Meowth LEye 126
     (44), u 0,034–0,490 / v 0,018–0,209, [239,235,207] /
     [223,208,163] (el fondo del atlas shiny no cambió: la
     piel shiny se mide en el cuerpo); #053 Persian Eye 86
     (32), u 0,017–0,484 / v 0,043–0,207, [240,224,181] /
     [242,238,194], giro contrario +0,05 (entraba de perfil);
     #054 Psyduck Eye 64 (38), u 0,050–0,490 / v 0,031–0,205,
     [243,209,125] / [150,223,224]; #055 Golduck Eye 60 (30),
     u 0,017–0,495 / v 0,033–0,224, [142,185,218] /
     [94,146,204]; #056 Mankey Eye 40 (24), u 0,011–0,499 /
     v 0,018–0,235, [234,218,203] / [198,226,176];
     #057 Primeape Eye 68 (32), u 0,013–0,250 /
     v 0,039–0,225, [235,219,204] / [233,202,167], pitch
     −0,10 (cabeza baja); #058 Growlithe Eye 48 (32),
     u 0,018–0,482 / v 0,025–0,222, [228,149,89] /
     [227,197,88], giro +0,10; #059 Arcanine Eye 112 (62),
     u 0,016–0,487 / v 0,069–0,187, [239,211,175] /
     [224,231,183], giro +0,10; #060 Poliwag Eye 242 (48),
     u 0,075–0,417 / v 0,034–0,224, [90,129,182] /
     [119,172,243]. Sin bodySeam en ninguna. #061 no se
     toca. Ninguna se declara ready: puerta de Nacho.
     Lote #060–#070 (2026-12-12, pipeline-12): Nacho aprueba
     la línea Pidgey (#016–#018, sin tocar) y pide seguir del
     60 al 70 exhaustivo. #060 Poliwag se reinscribe tal cual
     y se reverifica; se inscriben #061–#070. Fuentes
     pm0060–pm0070 verificadas en los GLB locales regular y
     shiny (Body/Eye con esos nombres), idle waitA01 en las
     once (1,0–2,67 s): ninguna necesita vida procedural.
     Cara parche de superficie compuesta sobre la piel medida
     en los vértices del cuerpo coincidentes, regular y
     shiny: #061 Poliwhirl Eye 110 vértices (40 exactos),
     u 0,018–0,482 / v 0,005–0,245, [90,129,182] /
     [103,179,226]; #062 Poliwrath Eye 110 (40),
     u 0,018–0,482 / v 0,016–0,234, [88,130,184] /
     [139,178,117] (shiny verde, sin parche azul); #064
     Kadabra Eye 88 (40), u 0,213–0,500 / v 0,016–0,238,
     [239,218,68] / [230,223,139], cuchara MetalSpoon y
     bigote en BodyB; #065 Alakazam Eye 80 (34),
     u 0,195–0,500 / v 0,010–0,241, [239,218,68] /
     [234,199,65]; los ojos de #064/#065 son rendijas
     blancas de su atlas GO (alfa 255 en el 1,0 %/0,4 %),
     no se engordan. #066 Machop Eye 116 (44),
     u 0,024–0,476 / v 0,009–0,225, [180,208,212] /
     [188,181,127], escala 0,90 (pies en el borde de la
     placa a 0,94); #067 Machoke Eye 60 (28),
     u 0,009–0,482 / v 0,043–0,228, [178,184,219] /
     [149,186,123]; #068 Machamp Eye 66 (36),
     u 0,011–0,488 / v 0,018–0,221, piel de la cara
     [159,182,206] / [149,184,86] — el anillo inferior del
     parche cae sobre la mandíbula crema [246,235,175] /
     [238,230,185] y componer sobre la mediana mezclada
     habría pintado la cara de crema; la mandíbula queda
     intacta en ficha regular y shiny. #069 Bellsprout
     Eye 24 (18), u 0,010–0,498 / v 0,020–0,236,
     [255,252,89] / [255,248,114] (el atlas shiny no
     cambió: la piel shiny se mide en el cuerpo).
     Excepciones: #063 Abra sin Eye1 en la fuente, ojos
     cerrados en la textura del cuerpo
     (face-in-body-closed-eyes), sentado sobre la placa,
     escala 1,0; #070 Weepinbell atlas Eye1 opaco entero
     (alfa 255 en el 100 %, discos de esclerótica blanca
     con pupila), componer es identidad, piel
     [239,239,239] / [240,240,240], restLift −0,10 porque
     la campana flotaba alta sobre la placa. Sin bodySeam
     en ninguna. Verificado en ficha real de escritorio:
     las once regular y shiny frontales 3/4, ambos ojos
     donde la anatomía lo permite, sin hueco ni parche de
     otro color, reposo en placa y movimiento idle por
     fases; espalda shiny de #070 sin fragmentos. Muestra
     móvil: #063/#064 frontales en placa. Regresión de
     aprobados sin cambios visibles: #001, #016, #017,
     #018 y #050. #071 no se toca. Ninguna se declara
     ready: puerta de Nacho, especie a especie.
     Lote #070–#080 (2026-12-12, pipeline-13): Nacho aprueba
     todo hasta #070 Weepinbell y pide la siguiente tanda de
     diez parándose uno en uno. #070 se reinscribe tal cual
     y se reverifica; se inscriben #071–#080. #081 no se
     toca. Fuentes pm0070–pm0080 verificadas en los GLB
     locales regular/shiny. Idle waitA01 en #071–#078
     (1,67–2,67 s); #079 Slowpoke y #080 Slowbro vienen sin
     animación en la fuente: vida procedural de cuerpo
     entero (proceduralLife), como #004/#021. Cara parche
     de superficie compuesta sobre la piel medida en los
     vértices del cuerpo coincidentes, regular y shiny:
     #071 Eye 28/48, u 0,016–0,500 / v 0,038–0,212,
     [255,250,88] / [191,233,118], restLift −0,20 (la
     campana flotaba alta; contacto en la punta de la
     liana); #072 Eye 38/76 (Eye1 256×256),
     u 0,011–0,489 / v 0,057–0,230, [155,207,235] /
     [197,183,228], escala 1,04; #073 Eye 26/36,
     u 0,016–0,485 / v 0,012–0,223, piel oscura de la cara
     bajo la cúpula [66,67,68] / [68,68,68] (el anillo
     superior coincide con la cúpula azul; el fondo del
     atlas es el oscuro); #074 Eye 40/86,
     u 0,012–0,488 / v 0,054–0,196, [183,182,169] /
     [241,197,80], héroe de escritorio 1,28/0,85 y
     restLift −0,12 (la envergadura de brazos lo encogía
     y flotaba sobre una placa enorme); #075 Eye 38/110,
     u 0,011–0,495 / v 0,020–0,188, [183,184,168] /
     [160,120,42]; #076 Eye 46/102, u 0,016–0,484 /
     v 0,008–0,240, [171,154,146] / [235,207,170];
     #077 Eye 32/100, u 0,009–0,491 / v 0,039–0,197,
     [240,227,163] / [237,226,164], retrato −0,55 de
     cuerpo (de frente el cuerpo desaparecía tras la
     cabeza), escala 1,02; #078 Eye 40/78,
     u 0,012–0,489 / v 0,039–0,216, misma piel, retrato
     −0,42; #079 FaceGO 36/58, u 0,021–0,481 /
     v −0,971…−0,792 con wrap, [228,173,185] /
     [220,199,206], retrato −0,60 de cuerpo, escala 1,02,
     hocico crema intacto; #080 FaceGO 58/124 con dos
     caras en un atlas EyeAll1 512×512: cabeza
     u 0,008–0,225 sobre piel [228,173,185] /
     [180,167,233] y Shellder de la cola u 0,506–0,741
     sobre la concha [197,213,220] / [186,162,99]
     (skinSplit por región UV; componer todo sobre la
     piel rosa pintaba una banda rosa sobre la concha).
     Excepción flame-mane-solid-shiny-blue (#077/#078): la
     crin/cola FireSten/FireCore no trae la máscara
     Fire*Combo embebida y su UV no recorre base→punta
     como la cola de #004–#006 (el degradado por UV salía
     un rombo amarillo pálido): llama sólida saturada
     como manda el paso 9, naranja en regular y azul en
     shiny (flameShinyBlue), que es su color GO. Sin
     bodySeam ni cycleContact en ninguna. Verificado en
     ficha real de escritorio especie a especie: las once
     regular y shiny, frontal 3/4 o cuerpo 3/4 según
     anatomía, ojos enteros donde la anatomía lo permite,
     sin hueco ni parche de otro color, reposo o vuelo
     bajo sobre la placa, espaldas sin fragmentos y
     movimiento por fases (idle GO o vida procedural en
     #079/#080). Ninguna se declara ready: puerta de
     Nacho, especie a especie.
     Lote #081–#090 (2026-12-12, pipeline-14): Nacho aprueba
     todo hasta #080 y dice que #081 Magnemite está correcto;
     se reverifica y se inscribe sin romper (conserva su
     presentación aprobada: retrato −0,34, escala 1,0,
     restLift 0,003; su Eye1 regular 128×512 es opaco entero,
     así que componer es identidad, y el shiny se compone
     sobre el amarillo pálido visible de su cuerpo
     [218,212,166]: el fondo alfa 0 de su atlas shiny es un
     oliva [105,106,90] que no es piel y componer sobre él
     pintaba un anillo oliva grueso alrededor del ojo) y se
     sigue la tanda
     #082 Magneton a #090 Shellder, uno en uno. #091 no se
     toca. Fuentes pm0081–pm0090 verificadas en los GLB
     locales regular/shiny, idle waitA01 en las diez
     (1,17–2,67 s): ninguna necesita vida procedural. Cara
     parche de superficie compuesta sobre la piel medida en
     los vértices del cuerpo coincidentes, regular y shiny:
     #081 Eye 30/93, u 1,047–1,495 / v −0,986…−0,765 con
     wrap; #082 Eye00 90/285 (tres caras en un parche),
     u 1,116–1,490 / v −0,971…−0,779 con wrap, piel del
     clúster dominante coincidente y fondo del atlas
     [170,198,207] / [210,202,168] (la mediana mezcla gris
     y puntas de imán); #083 Eye 36/84,
     u 0,023–0,468 / v 0,008–0,242,
     [183,164,154] / [227,167,153]; #084 AEye 68/116 (dos
     cabezas), u 0,011–0,489 / v 0,017–0,227,
     [216,160,113] / [181,213,111] (el fondo del atlas shiny
     no cambió: piel medida en el cuerpo verde); #085 AEye
     96/156 (tres cabezas), u 0,069–0,431 / v 0,004–0,246,
     [213,159,112] / [182,215,113]; #086 Eye 40/70,
     u 0,084–0,418 / v 0,010–0,240,
     [221,229,237] / [244,237,214]; #087 Eye 32/50,
     u 0,011–0,488 / v 0,023–0,239,
     [223,231,241] / [231,227,198]; #088 Eye1 44/90,
     u 0,010–0,490 / v 0,027–0,223,
     [191,162,199] / [160,199,170]; #089 Eye 44/84,
     u 0,010–0,490 / v 0,009–0,241,
     [175,157,181] / [145,163,137]; #090 Eye 32/48,
     u 0,046–0,462 / v 0,013–0,240,
     [61,48,101] en ambas variantes (el interior morado no
     cambia en shiny). En #088/#089 el material Beto viene
     sin primitiva en la conversión (cáscara fuera, paso 9).
     Las mallas de cabeza repetidas de #084/#085 (198 y 154
     vértices) no son forma duplicada: van en skins
     distintas, una por cabeza; sin dropDuplicateForm. Sin
     bodySeam ni cycleContact en ninguna. Ajustes tras ver
     la ficha: #082 parche expandido (face.expand 1,45 con
     UV expandida en proporción desde el centro del ojo
     [1,45, −0,875], UV espejada medida: sin expandir, el
     cuerpo asomaba junto a cada ojo con las cuñas roja/gris
     de su textura corporal, cuya UV se comparte con las
     puntas de imán y no se puede repintar) y #087 escala
     0,86 (las aletas se salían de la placa a 0,94).
     Verificado en ficha real de escritorio especie a
     especie: las diez regular y shiny, frontal 3/4, ojos
     enteros donde la anatomía lo permite (ojo ovalado
     shiny de #081/#082 tal como viene en su atlas shiny,
     sin el anillo del regular; ojos finos de #089),
     sin hueco ni parche de otro color, reposo o vuelo
     sobre la placa, espaldas de #082/#090 sin fragmentos
     y movimiento idle por fases. Regresión sin cambios
     visibles en #001, #017, #050 y #080. Límites: órbita
     manual a perfil no conducida y pin móvil no accionable
     en la sesión de prueba. Ninguna se declara ready:
     puerta de Nacho, especie a especie.
     Corrección #082 + lote #091–#100 (2026-12-12,
     pipeline-15): Nacho aprueba el resto y reporta
     Magneton mal en los ojos de sus tres cabezas. Causa
     raíz medida contra #081 aprobado y la fuente pm0082:
     cada esfera de Magneton trae un hueco rectangular en
     el frente tras el disco del ojo (la esfera de
     Magnemite es continua y su atlas regular opaco
     incluye el anillo oscuro; el de Magneton solo marca
     el blanco del ojo en alfa) y por el hueco se ven los
     imanes de detrás, cuñas roja y gris junto a cada
     ojo. El parche expandido plano de pipeline-14 lo
     tapaba de frente pero flotaba como placa sobre la
     esfera (borde a 0,00017 por delante de la superficie,
     levantado además un 1,2 % de la altura). Ahora el
     parche se expande 1,45 proyectado sobre la esfera
     medida de cada unidad (radio 0,00134, centro z≈0,
     holgura 0,00002, normal radial), sin levantar: la
     piel compuesta continúa la esfera y cada ojo queda
     entero con contorno y pupila en regular y shiny
     (óvalo shiny tal como viene en su atlas). El resto
     de #082 no se toca. Después, lote #091 Cloyster a
     #100 Voltorb incluidos, uno en uno; #101 no se toca.
     Fuentes pm0091–pm0100 verificadas en los GLB locales
     regular/shiny, idle en las diez (1,33–2,33 s):
     ninguna necesita vida procedural. Cara parche de
     superficie compuesta sobre la piel medida en los
     vértices del cuerpo coincidentes, regular y shiny:
     #091 Face 39/74, u 0,010–0,746 / v 0,012–0,238,
     [84,68,122] / [82,66,119] (cabeza interior oscura;
     la concha shiny azul no es la piel de la cara);
     #092 FaceGO 32/62, u 0,012–0,468 /
     v −0,958…−0,770 con wrap, atlas opaco entero
     (componer es identidad) y cáscara de gas Eye
     translúcida morada como excepción nombrada del
     catálogo, [61,55,66] en ambas; #093 FaceGO 38/78,
     u 1,000–1,489 / v −0,990…−0,762 con wrap,
     [130,121,162] / [128,121,164] (el GLB shiny solo
     cambia la boca a azul; el cuerpo viene igual que el
     regular en la fuente, no se inventa un tinte);
     #094 FaceGO 36/84, u 0,025–0,479 /
     v −0,959…−0,775 con wrap, [130,121,162] /
     [123,122,143] (su material Eye es el cuerpo, no la
     cara); #095 FaceGO 32/44, u 1,069–1,444 /
     v −0,969…−0,782 con wrap, [87,79,96] /
     [151,159,72] (shiny verde medido en el cuerpo, el
     fondo del atlas shiny es gris); #096 Eye 32/50,
     u 0,011–0,490 / v 0,005–0,243, [252,225,68] /
     [219,187,191]; #097 Eye 32/52 en cada una de sus
     dos primitivas de ojo (skins distintas, mitades
     izquierda y derecha del atlas, v 0,074–0,150),
     [251,226,68] / [236,146,181] (el fondo del atlas
     shiny no cambió: piel medida en el cuerpo rosa);
     #098 Eye 73/259, u 0,010–0,482 / v 0,011–0,225,
     atlas opaco entero, [146,102,67] / [132,128,82];
     #099 Eye 36/240, u 0,021–0,495 / v 0,035–0,202,
     [238,151,95] / [146,168,129]; #100 Eye 118/1245,
     u 0,013–0,487 / v 0,005–0,245, [213,111,136] /
     [73,131,235] (mitad superior de la esfera en cada
     variante). Sin bodySeam ni cycleContact en ninguna.
     Ninguna se declara ready: puerta de Nacho, especie
     a especie, primero #082 y después #091–#100.
     Tanda grande #101 Electrode a #125 Electabuzz
     incluidos (2026-12-12, pipeline-16): Nacho aprueba
     todo hasta #100, Magneton incluido; #126 no se toca.
     Fuentes pm0101–pm0125 verificadas en los GLB locales
     regular/shiny, idle waitA01 en 21 especies; #113
     Chansey, #114 Tangela, #116 Horsea y #117 Seadra
     vienen sin animación en la fuente y llevan vida
     procedural de cuerpo entero (proceduralLife). Cara
     parche de superficie compuesta sobre la piel medida
     en los vértices del cuerpo coincidentes, regular y
     shiny por separado, salvo excepciones nombradas:
     #101 Electrode muestrea una zona sin alfa de su
     atlas Face (ojos y boca viven en los componentes
     alfa x 269–492/y 140–319): desplazamiento UV medido
     por subparche (face.uvShift, ojos −0,5/+0,25 y boca
     0/+0,5) y doble piel partida por fila del atlas
     (skinSplit.vMin: blanco arriba, rojo/azul abajo);
     #102 Exeggcute tres materiales de cara (AFace/
     BFace/CFace, un atlas por huevo) y #103 Exeggutor
     dos (Face_ABEyeCombined/FaceCEyeAndMouth), misma
     piel medida en cada cabeza; #104 Cubone sin
     vértices exactos (distancia mediana 0,0001 al
     cráneo), piel del cráneo medida en el vértice
     corporal más cercano; #115 Kangaskhan dos caras en
     un parche (madre u<0,3 y cría u>=0,3) con
     skinSplit por región UV, la piel de la cría no
     cambia en shiny en la fuente; #120 Staryu y #121
     Starmie sin primitiva de cara, gema en la textura
     del cuerpo. Ajustes tras la primera pasada en
     ficha: #102 escala 1,04, #107 retrato −0,10 (ambos
     ojos), #109/#110 restLift −0,12 (flotaban sobre la
     placa), #111 pitch −0,12 (cabeza baja), #115 escala
     1,0, #118 pitch −0,12/escala 1,0/restLift −0,18,
     #119 restLift +0,10 (se hundía tras la placa),
     #122 restLift −0,10, #123 héroe de escritorio y
     #125 escala 0,98. Ninguna se declara ready: puerta
     de Nacho, especie a especie, del #101 al #125.
     Corrección de cinco + tanda #122–#151 (2026-12-12,
     pipeline-17): Nacho rechaza #082 Magneton (ojos en
     abanico radial), #101 Electrode (cara deformada,
     distinta del original), #109 Koffing (sin boca),
     #111 Rhyhorn y #118 Goldeen (sin ojos). Causas
     medidas en los GLB contra la fuente GO: #082, cada
     esfera trae un hueco tras el disco del ojo por el
     que se veían los imanes y el parche expandido
     estiraba la textura en triángulos convergentes;
     fuera el expand y anillo de piel horneado en ambos
     GLB tras el disco original, ojo con su geometría y
     UV de fuente. #101, el uvShift ponía los ojos sobre
     el sprite de sonrisa pequeña del atlas; UV
     horneadas en el GLB a los sprites reales (ojo
     enfadado x 409–489/y 276–316, sonrisa grande
     x 270–368/y 271–319), cara como el original; la
     doble piel pasa a partir por columna del atlas
     (skinSplit.uMin 0,75: ojos sobre blanco, boca sobre
     rojo/azul), porque ambos sprites viven en la misma
     fila y el split por fila pintaba rectángulos rosas
     tras los ojos.
     #109 y #122 Mr. Mime (hallado al reverificar
     #122–#125), el atlas de fuente no trae sprite de
     boca: ventana de boca vacía medida (alfa 0);
     sonrisa con colmillos y labios rojos pintados en
     esa ventana en ambos GLB, media boca espejada por
     la UV de fuente. #111/#118 y en la tanda #123
     Scyther, #129 Magikarp y #130 Gyarados: mallas
     variante de género/forma renderizándose a la vez,
     la variante de ojo compuesta opaca color piel
     tapaba los ojos reales; nodos variante retirados
     del GLB, se conserva la primera variante. #143
     Snorlax shiny traía el atlas de cara erróneo (solo
     líneas): sustituido por el regular con el fondo
     recoloreado a la piel shiny. Tanda #126–#151
     inscrita con piel medida en vértices coincidentes,
     regular y shiny por separado; excepciones
     nombradas: llamas sólidas #126/#146, atlas opacos
     #132/#137/#138/#139/#143, ojos neón con recorte
     alfa #140 (neonAlphaTest), sin idle en la fuente
     con vida procedural #131/#133/#134/#135/#136/#150,
     héroe de escritorio y contacto por ciclo en
     voladores #142/#144/#145/#146. URL de modelo
     versionada pipeline-17. Ninguna se declara ready:
     puerta de Nacho primero en los cinco corregidos y
     después #122–#151 especie a especie.
     Pipeline-18 (2026-12-12): Nacho rechaza #101
     (ojos deformados), #109 (boca inventada pixelada),
     #122 (labios enormes), #130 (cuerpo truncado),
     #140 (ojos puntos y parte inferior rara), #146
     (alas amarillas sin llamas) y #147 shiny (cara y
     franjas raras), y #150/#151 descentrados. Causa
     raíz de #101/#109/#122 medida en la fuente: el
     atlas Face de GO es una rejilla 4×4 pintada entera
     en RGB sobre la piel y el alfa solo marca parte de
     los rasgos; la conversión a WebP perdió el RGB con
     alfa 0 y componer por alfa borraba boca y mejillas.
     Textura de cara horneada en ambos GLB desde el PNG
     de fuente con el alfa reconstruido como máscara de
     rasgos: #101 ojos a la celda de ojo enfadado de la
     fila de la sonrisa y doble piel por columna, #109
     boca de fuente con colmillo sin tocar UV, #122
     banda de boca desplazada en v a mejilla y línea de
     boca de fuente; fuera toda pintura inventada.
     #130 cycleContact + frameDepth + centerComp para
     el cuerpo entero sobre la placa; #140 neonGlow
     aditivo suave como el shader GO y retrato 3/4;
     #146 flamePos + bodyFlame, degradado de llama por
     posición medida en cáscaras y ala del cuerpo; #147
     shiny con la textura regular recoloreada a su
     paleta medida (la suya era una página de franjas
     con otro layout); #150/#151 centerComp 0,15 y
     frameDepthDesk 0,5, cuerpo centrado en la placa en
     frontal y compensación completa en perfil. URL
     versionada pipeline-18. Ninguna se declara ready:
     puerta de Nacho en los siete corregidos y en
     Mewtwo y Mew centrados.
     Pipeline-19 (2026-12-12): Nacho rechaza solo #130
     (ojos incorrectos), #140 (parte inferior) y #146
     (llamas no reales, referencia foto GO). #130: su
     sprite Eye1 viene espejado respecto a la convención
     del catálogo y la blanca quedaba tras la cresta,
     solo asomaba el iris; face.mirrorU 1,25 espeja la U
     dentro de su celda, ojo original GO en regular y
     shiny. #140: el neón repetía el mapa en aditivo
     rosa y manchaba la parte inferior; sin repetición,
     dos ojos rojos de fuente con caída radial sobre la
     anatomía GO y pitch −0,08. #146: fuera degradado
     plano y bodyFlame; llama real con ruido fbm en
     scroll y descarte por lenguas en las cáscaras
     FireSten/FireCore de fuente (ala, cresta y cola),
     rampa blanco-amarillo→naranja→rojo, cuerpo con su
     textura pálida como la referencia. URL versionada
     pipeline-19. Ninguna se declara ready: puerta de
     Nacho en los tres.
     Pipeline-20 (2026-12-12): Nacho, solo queda que
     #140 no sea transparente ni se vea el interior.
     La placa Keikouo_Neon sella la abertura bajo el
     caparazón; pintada transparente salvo los ojos se
     veía la cara interna tostada del caparazón. Ahora
     la placa entera es opaca en el oscuro de fuente
     de la parte inferior con los ojos rojos encima,
     regular y shiny, anatomía intacta. URL versionada
     pipeline-20. Ninguna se declara ready: puerta de
     Nacho en #140. */
  /* Reloj compartido de los shaders de llama real (#146):
     un solo uniform para todas las cáscaras Fire; el bucle
     de la ficha lo actualiza cada fotograma. */
  var flameTimeUniform={value:0};
  var MODEL_PIPELINE={
    1:{yaw:-0.18,presentScale:0.80,restLift:0.014,
       face:{material:/^facego$/i,
             skinRegular:[127,226,177],skinShiny:[160,218,144]},
       bodySeam:{material:/^eye$/i,minWidth:512,atlas:[1024,512],
             pts:[[672,207],[642,209],[615,204],[590,200],[570,189],[549,177],[532,162]],
             passes:[[5,'rgba(34,78,54,0.20)'],[2.6,'rgba(34,78,54,0.58)']]}},
    2:{yaw:-0.18,presentScale:0.92,restLift:0.014,
       face:{material:/^facego$/i,
             skinRegular:[105,212,228],skinShiny:[167,200,138]}},
    3:{yaw:-0.12,presentScale:0.96,restLift:0.014,
       face:{material:/^facego$/i,
             skinRegular:[107,209,225],skinShiny:[155,188,127]}},
    4:{yaw:-0.16,presentScale:0.92,restLift:0.014,flame:true,proceduralLife:true,
       face:{material:/^facego$/i,
             skinRegular:[255,175,106],skinShiny:[255,225,112]}},
    5:{yaw:-0.20,presentScale:0.98,restLift:0.014,flame:true,
       face:{material:/^eye$/i,
             skinRegular:[238,139,120],skinShiny:[238,199,119]}},
    6:{yaw:0.30,presentScale:1.0,presentScaleDesk:1.20,frameWidthDesk:0.86,restLift:0.014,flame:true,
       face:{material:/^eye$/i,
             skinRegular:[254,170,82],skinShiny:[100,100,100]}},
    7:{yaw:-0.28,presentScale:0.92,restLift:0.014,
       face:{material:/^eye$/i,
             skinRegular:[113,219,251],skinShiny:[180,224,234]}},
    8:{yaw:-0.30,presentScale:0.92,restLift:0.014,
       face:{material:/^eye$/i,
             skinRegular:[162,191,247],skinShiny:[190,182,230]}},
    9:{yaw:-0.28,presentScale:0.90,restLift:0.014,
       face:{material:/^eye$/i,
             skinRegular:[141,175,218],skinShiny:[170,161,203]}},
    10:{yaw:-0.14,pitch:-0.06,presentScale:0.96,restLift:0.014,
        exception:'face-in-body'},
    11:{yaw:-0.22,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[182,216,118],skinShiny:[255,116,51]}},
    12:{yaw:-0.28,presentScale:0.94,presentScaleDesk:1.16,frameWidthDesk:0.86,restLift:-0.08,
        exception:'face-in-body-wings'},
    13:{yaw:-0.30,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[216,179,125],skinShiny:[230,220,114]}},
    14:{yaw:-0.28,presentScale:0.92,restLift:0.014,
        face:{material:/^bug$/i,
              skinRegular:[228,208,117],skinShiny:[164,222,63]}},
    15:{yaw:-0.30,presentScale:0.94,restLift:0.014,
        exception:'face-in-body-wings'},
    16:{yaw:-0.16,pitch:-0.06,presentScale:0.98,restLift:0.014,
        exception:'face-rgb-complete-atlas',
        face:{material:/^eye$/i,opaqueRgb:true}},
    17:{yaw:-0.16,pitch:-0.08,presentScale:1.14,presentScaleDesk:1.18,
        frameWidth:0.80,frameWidthDesk:0.88,restLift:0.02,cycleContact:true,
        exception:'face-rgb-complete-atlas-wings-flight',
        face:{material:/^eye$/i,opaqueRgb:true}},
    18:{yaw:-0.12,pitch:-0.10,presentScale:1.24,presentScaleDesk:1.34,
        frameWidth:0.82,frameWidthDesk:0.85,restLift:-0.02,
        cycleContact:true,
        exception:'face-rgb-complete-atlas-wings-flight',
        face:{material:/^eye$/i,opaqueRgb:true}},
    19:{yaw:0.10,presentScale:0.92,presentScaleDesk:1.14,frameWidthDesk:0.90,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[171,140,189],skinShiny:[176,189,137]}},
    20:{yaw:0.10,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[208,159,68],skinShiny:[208,97,66]}},
    21:{yaw:-0.22,pitch:-0.04,presentScale:0.92,restLift:0.014,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[185,130,90],skinShiny:[190,190,104]}},
    22:{yaw:0.08,pitch:-0.10,presentScale:1.06,presentScaleDesk:1.28,frameWidthDesk:0.82,restLift:-0.20,cycleContact:true,
        face:{material:/^eye$/i,
              skinRegular:[211,150,80],skinShiny:[171,171,98]}},
    23:{yaw:0.02,presentScale:0.74,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[191,142,190],skinShiny:[165,179,131]}},
    24:{yaw:-0.18,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[175,158,209],skinShiny:[197,170,98]}},
    25:{yaw:-0.10,presentScale:0.92,restLift:0.014,proceduralIdle:true,
        exception:'cheek-surface-patch-bodyb',
        face:{material:/^facego$/i,
              skinRegular:[255,228,103],skinShiny:[251,174,16]},
        cheek:{material:/^facebodyb$/i,
               skinRegular:[255,228,103],skinShiny:[251,174,16]}},
    26:{yaw:-0.12,presentScale:1.0,restLift:0.014,proceduralIdle:true,
        exception:'cheek-surface-patch-bodyb',
        face:{material:/^facego$/i,
              skinRegular:[239,193,86],skinShiny:[239,144,85]},
        cheek:{material:/^facebodyb$/i,
               skinRegular:[239,193,86],skinShiny:[239,144,85]}},
    27:{yaw:-0.14,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[234,207,109],skinShiny:[164,215,131]}},
    28:{yaw:-0.26,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[236,207,109],skinShiny:[204,195,127]}},
    29:{yaw:-0.24,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[188,204,244],skinShiny:[232,192,242]}},
    30:{yaw:-0.14,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[165,219,226],skinShiny:[203,153,193]}},
    31:{yaw:0.10,presentScale:0.90,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[139,175,204],skinShiny:[147,165,123]}},
    32:{yaw:-0.16,pitch:-0.16,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[195,155,193],skinShiny:[180,207,241]}},
    33:{yaw:-0.16,pitch:-0.16,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[194,153,194],skinShiny:[153,170,194]}},
    34:{yaw:-0.22,presentScale:0.90,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[184,132,177],skinShiny:[103,145,210]}},
    35:{yaw:-0.10,presentScale:0.92,restLift:0.014,
        exception:'thin-eyes-go-atlas',
        face:{material:/^face$/i,
              skinRegular:[239,206,211],skinShiny:[253,233,231]}},
    36:{yaw:-0.10,pitch:-0.04,presentScale:0.92,restLift:0.014,
        exception:'thin-eyes-go-atlas',
        face:{material:/^face$/i,
              skinRegular:[248,220,211],skinShiny:[253,233,231]}},
    37:{yaw:-0.22,presentScale:0.92,restLift:0.014,
        face:{material:/^face$/i,
              skinRegular:[202,143,109],skinShiny:[219,201,118]}},
    38:{yaw:0.12,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[239,228,131],skinShiny:[189,185,196]}},
    39:{yaw:-0.18,presentScale:0.92,restLift:0.014,
        face:{material:/^face$/i,
              skinRegular:[243,214,224],skinShiny:[244,211,234]}},
    40:{yaw:-0.18,presentScale:0.92,restLift:0.014,
        face:{material:/^face$/i,
              skinRegular:[243,214,224],skinShiny:[231,192,233]}},
    41:{yaw:-0.22,presentScale:0.90,presentScaleDesk:1.06,frameWidthDesk:0.88,restLift:-0.40,
        exception:'face-in-body-wings-flight'},
    42:{yaw:-0.22,pitch:-0.06,presentScale:1.02,presentScaleDesk:1.42,
        frameWidthDesk:0.76,restLift:-0.40,cycleContact:true,
        face:{material:/^eye$/i,
              skinRegular:[68,138,174],skinShiny:[106,166,50]}},
    43:{yaw:-0.16,presentScale:0.98,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[82,126,159],skinShiny:[105,183,70]}},
    44:{yaw:-0.22,presentScale:0.92,restLift:0.014,
        exception:'opaque-atlas-duplicate-form-shiny-mouth-displaced',dropDuplicateForm:true,
        face:{material:/^eye$/i,
              skinRegular:[97,134,163],skinShiny:[112,164,99]}},
    45:{yaw:-0.16,pitch:-0.10,presentScale:0.90,restLift:0.014,
        exception:'duplicate-form',dropDuplicateForm:true,
        face:{material:/^face$/i,
              skinRegular:[97,135,163],skinShiny:[97,173,109]}},
    46:{yaw:-0.22,presentScale:0.92,restLift:0.014,
        exception:'matcap-eyes'},
    47:{yaw:-0.22,presentScale:0.94,restLift:0.014,
        exception:'face-in-body-mushroom'},
    48:{yaw:-0.22,presentScale:0.94,restLift:0.014,
        exception:'face-in-body-compound-eyes'},
    49:{yaw:-0.22,presentScale:0.94,presentScaleDesk:1.16,
        frameWidthDesk:0.84,restLift:-0.06,cycleContact:true,
        exception:'matcap-eyes-wings-flight'},
    50:{yaw:-0.18,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[185,153,125],skinShiny:[191,156,117]}},
    51:{yaw:-0.18,presentScale:1.02,restLift:0.014,
        face:{material:/^aeye$/i,
              skinRegular:[185,153,125],skinShiny:[191,156,117]}},
    52:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^leye$/i,
              skinRegular:[239,235,207],skinShiny:[223,208,163]}},
    53:{yaw:0.05,pitch:-0.06,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[240,224,181],skinShiny:[242,238,194]}},
    54:{yaw:-0.16,presentScale:0.96,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[243,209,125],skinShiny:[150,223,224]}},
    55:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[142,185,218],skinShiny:[94,146,204]}},
    56:{yaw:-0.18,presentScale:1.0,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[234,218,203],skinShiny:[198,226,176]}},
    57:{yaw:-0.16,pitch:-0.10,presentScale:0.96,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[235,219,204],skinShiny:[233,202,167]}},
    58:{yaw:0.10,presentScale:0.96,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[228,149,89],skinShiny:[227,197,88]}},
    59:{yaw:0.10,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[239,211,175],skinShiny:[224,231,183]}},
    60:{yaw:-0.18,presentScale:0.96,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[90,129,182],skinShiny:[119,172,243]}},
    61:{yaw:-0.18,presentScale:0.96,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[90,129,182],skinShiny:[103,179,226]}},
    62:{yaw:-0.18,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[88,130,184],skinShiny:[139,178,117]}},
    63:{yaw:-0.20,presentScale:1.0,restLift:0.014,
        exception:'face-in-body-closed-eyes'},
    64:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[239,218,68],skinShiny:[230,223,139]}},
    65:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[239,218,68],skinShiny:[234,199,65]}},
    66:{yaw:-0.20,presentScale:0.90,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[180,208,212],skinShiny:[188,181,127]}},
    67:{yaw:-0.20,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[178,184,219],skinShiny:[149,186,123]}},
    68:{yaw:-0.18,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[159,182,206],skinShiny:[149,184,86]}},
    69:{yaw:-0.20,presentScale:0.96,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[255,252,89],skinShiny:[255,248,114]}},
    70:{yaw:-0.20,presentScale:0.94,restLift:-0.10,
        exception:'opaque-atlas',
        face:{material:/^eye$/i,
              skinRegular:[239,239,239],skinShiny:[240,240,240]}},
    71:{yaw:-0.16,presentScale:0.94,restLift:-0.20,
        face:{material:/^eye$/i,
              skinRegular:[255,250,88],skinShiny:[191,233,118]}},
    72:{yaw:-0.20,presentScale:1.04,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[155,207,235],skinShiny:[197,183,228]}},
    73:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[66,67,68],skinShiny:[68,68,68]}},
    74:{yaw:-0.20,presentScale:1.0,presentScaleDesk:1.28,frameWidthDesk:0.85,restLift:-0.12,
        face:{material:/^eye$/i,
              skinRegular:[183,182,169],skinShiny:[241,197,80]}},
    75:{yaw:-0.20,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[183,184,168],skinShiny:[160,120,42]}},
    76:{yaw:-0.20,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[171,154,146],skinShiny:[235,207,170]}},
    77:{yaw:-0.55,presentScale:1.02,restLift:0.014,flameShinyBlue:true,
        exception:'flame-mane-solid-shiny-blue',
        face:{material:/^eye$/i,
              skinRegular:[240,227,163],skinShiny:[237,226,164]}},
    78:{yaw:-0.42,presentScale:1.0,restLift:0.014,flameShinyBlue:true,
        exception:'flame-mane-solid-shiny-blue',
        face:{material:/^eye$/i,
              skinRegular:[240,227,163],skinShiny:[237,226,164]}},
    79:{yaw:-0.60,presentScale:1.02,restLift:0.014,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[228,173,185],skinShiny:[220,199,206]}},
    80:{yaw:-0.18,presentScale:0.94,restLift:0.014,proceduralLife:true,
        exception:'two-faces-one-atlas-shellder',
        face:{material:/^facego$/i,
              skinRegular:[228,173,185],skinShiny:[180,167,233],
              skinSplit:{uMin:0.5,
                         skinRegular:[197,213,220],skinShiny:[186,162,99]}}},
    81:{yaw:-0.34,presentScale:1.0,restLift:0.003,
        exception:'opaque-atlas-regular-approved',
        face:{material:/^eye$/i,
              skinRegular:[58,69,72],skinShiny:[218,212,166]}},
    82:{yaw:-0.20,presentScale:0.96,restLift:0.014,
        exception:'three-faces-skin-cap-annulus-glb',
        face:{material:/^eye00$/i,
              skinRegular:[170,198,207],skinShiny:[210,202,168]}},
    83:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[183,164,154],skinShiny:[227,167,153]}},
    84:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^aeye$/i,
              skinRegular:[216,160,113],skinShiny:[181,213,111]}},
    85:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^aeye$/i,
              skinRegular:[213,159,112],skinShiny:[182,215,113]}},
    86:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[221,229,237],skinShiny:[244,237,214]}},
    87:{yaw:-0.20,presentScale:0.86,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[223,231,241],skinShiny:[231,227,198]}},
    88:{yaw:-0.18,presentScale:0.96,restLift:0.014,
        face:{material:/^eye1$/i,
              skinRegular:[191,162,199],skinShiny:[160,199,170]}},
    89:{yaw:-0.18,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[175,157,181],skinShiny:[145,163,137]}},
    90:{yaw:-0.18,presentScale:0.98,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[61,48,101],skinShiny:[61,48,101]}},
    91:{yaw:-0.18,presentScale:0.94,restLift:0.014,
        face:{material:/^face$/i,
              skinRegular:[84,68,122],skinShiny:[82,66,119]}},
    92:{yaw:-0.18,presentScale:0.96,restLift:0.014,
        exception:'gas-shell-opaque-face-atlas',
        face:{material:/^facego$/i,
              skinRegular:[61,55,66],skinShiny:[61,55,66]}},
    93:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^facego$/i,
              skinRegular:[130,121,162],skinShiny:[128,121,164]}},
    94:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^facego$/i,
              skinRegular:[130,121,162],skinShiny:[123,122,143]}},
    95:{yaw:-0.28,presentScale:1.06,restLift:-0.10,
        face:{material:/^facego$/i,
              skinRegular:[87,79,96],skinShiny:[151,159,72]}},
    96:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[252,225,68],skinShiny:[219,187,191]}},
    97:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        exception:'two-eye-primitives',
        face:{material:/^eye$/i,
              skinRegular:[251,226,68],skinShiny:[236,146,181]}},
    98:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        exception:'opaque-atlas',
        face:{material:/^eye$/i,
              skinRegular:[146,102,67],skinShiny:[132,128,82]}},
    99:{yaw:-0.20,presentScale:0.92,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[238,151,95],skinShiny:[146,168,129]}},
    100:{yaw:-0.18,presentScale:0.96,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[213,111,136],skinShiny:[73,131,235]}},
    101:{yaw:-0.18,presentScale:0.96,restLift:0.014,
        exception:'face-rgb-mask-baked-glb',
        face:{material:/^facego$/i,
              skinRegular:[222,225,233],skinShiny:[223,226,234],
              skinSplit:{uMin:0.5,
                         skinRegular:[213,111,136],skinShiny:[73,131,235]}}},
    102:{yaw:-0.20,presentScale:1.04,restLift:0.014,
        exception:'three-face-materials-eggs',
        face:{material:/^[abc]face$/i,
              skinRegular:[234,209,211],skinShiny:[238,196,105]}},
    103:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        exception:'two-face-materials-three-heads',
        face:{material:/^face/i,
              skinRegular:[239,234,183],skinShiny:[236,233,182]}},
    104:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[219,219,219],skinShiny:[219,219,219]}},
    105:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[219,219,219],skinShiny:[225,216,217]}},
    106:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[176,157,148],skinShiny:[154,180,117]}},
    107:{yaw:-0.10,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[200,177,146],skinShiny:[173,181,119]}},
    108:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[242,181,190],skinShiny:[224,205,112]}},
    109:{yaw:-0.20,presentScale:0.96,restLift:-0.12,
        exception:'face-rgb-mask-baked-glb',
        face:{material:/^eye$/i,
              skinRegular:[130,112,201],skinShiny:[159,194,194]}},
    110:{yaw:-0.20,presentScale:0.94,restLift:-0.12,
        face:{material:/^eye$/i,
              skinRegular:[141,113,163],skinShiny:[132,186,173]}},
    111:{yaw:-0.28,pitch:-0.12,presentScale:0.94,restLift:0.014,
        exception:'gender-variant-meshes-removed-glb',
        face:{material:/^eye$/i,
              skinRegular:[154,167,186],skinShiny:[205,149,117]}},
    112:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[154,167,186],skinShiny:[187,182,148]}},
    113:{yaw:-0.20,presentScale:0.94,restLift:0.014,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[238,197,213],skinShiny:[227,219,185]}},
    114:{yaw:-0.20,presentScale:0.94,restLift:0.014,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[76,76,76],skinShiny:[76,76,76]}},
    115:{yaw:-0.20,presentScale:1.0,restLift:0.014,
        exception:'two-faces-one-atlas-baby',
        face:{material:/^face$/i,
              skinRegular:[182,143,115],skinShiny:[169,161,155],
              skinSplit:{uMin:0.3,
                         skinRegular:[188,177,201],skinShiny:[188,177,201]}}},
    116:{yaw:-0.40,presentScale:0.96,restLift:-0.06,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[148,212,238],skinShiny:[75,189,178]}},
    117:{yaw:-0.40,presentScale:0.94,restLift:-0.06,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[148,211,240],skinShiny:[124,137,183]}},
    118:{yaw:-0.40,pitch:-0.12,presentScale:1.0,restLift:-0.18,
        exception:'gender-variant-meshes-removed-glb',
        face:{material:/^eye$/i,
              skinRegular:[239,239,239],skinShiny:[239,239,239]}},
    119:{yaw:-0.40,presentScale:0.94,restLift:0.10,
        face:{material:/^eye$/i,
              skinRegular:[227,117,79],skinShiny:[233,143,53]}},
    120:{yaw:-0.20,presentScale:0.96,restLift:-0.06,
        exception:'face-in-body-gem'},
    121:{yaw:-0.20,presentScale:0.94,restLift:-0.06,
        exception:'face-in-body-gem'},
    122:{yaw:-0.20,presentScale:0.94,restLift:-0.10,
        exception:'face-rgb-mask-baked-glb-mouth-uv-shift',
        face:{material:/^face$/i,
              skinRegular:[238,209,213],skinShiny:[237,209,214]}},
    123:{yaw:-0.20,presentScale:1.02,presentScaleDesk:1.16,frameWidthDesk:0.86,restLift:0.014,
        exception:'gender-variant-meshes-removed-glb',
        face:{material:/^eye$/i,
              skinRegular:[164,207,136],skinShiny:[127,195,124]}},
    124:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[170,118,200],skinShiny:[169,120,196]}},
    125:{yaw:-0.20,presentScale:0.98,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[239,218,118],skinShiny:[242,158,116]}},
    126:{yaw:-0.20,presentScale:0.94,restLift:0.014,flame:true,
        face:{material:/^facego$/i,
              skinRegular:[233,101,43],skinShiny:[231,106,114]}},
    127:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[171,137,121],skinShiny:[144,144,185]}},
    128:{yaw:-0.45,presentScale:0.96,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[222,172,103],skinShiny:[211,221,104]}},
    129:{yaw:-0.40,presentScale:0.96,restLift:-0.06,
        exception:'gender-variant-mesh-removed-glb',
        face:{material:/^facego$/i,
              skinRegular:[235,118,84],skinShiny:[242,198,94]}},
    130:{yaw:-0.62,presentScale:0.96,presentScaleMob:1.08,restLift:-0.04,cycleContact:true,
        centerComp:0.2,frameDepthDesk:0.55,frameDepth:0.6,
        exception:'gender-variant-meshes-removed-glb',
        face:{material:/^facego$/i,mirrorU:1.25,
              skinRegular:[47,142,178],skinShiny:[179,55,63]}},
    131:{yaw:-0.35,presentScale:0.94,restLift:-0.04,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[96,180,224],skinShiny:[176,139,243]}},
    132:{yaw:-0.18,presentScale:0.96,restLift:0.014,
        exception:'opaque-atlas-regular',
        face:{material:/^face$/i,
              skinRegular:[207,186,218],skinShiny:[134,203,241]}},
    133:{yaw:-0.25,presentScale:0.94,restLift:0.014,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[201,148,81],skinShiny:[217,213,196]}},
    134:{yaw:-0.30,presentScale:0.94,restLift:0.014,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[128,204,228],skinShiny:[198,147,207]}},
    135:{yaw:-0.25,presentScale:0.94,restLift:0.014,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[240,208,96],skinShiny:[199,231,120]}},
    136:{yaw:-0.25,presentScale:0.94,restLift:0.014,proceduralLife:true,
        face:{material:/^facego$/i,
              skinRegular:[233,127,63],skinShiny:[223,166,69]}},
    137:{yaw:-0.35,presentScale:0.94,restLift:0.06,cycleContact:true,
        exception:'opaque-atlas',
        face:{material:/^eye$/i,
              skinRegular:[230,217,212],skinShiny:[230,217,212]}},
    138:{yaw:-0.55,presentScale:0.98,restLift:0.014,
        exception:'opaque-atlas',
        face:{material:/^eye$/i,
              skinRegular:[238,240,244],skinShiny:[238,240,244]}},
    139:{yaw:-0.45,presentScale:0.96,restLift:0.014,
        exception:'opaque-atlas',
        face:{material:/^eye$/i,
              skinRegular:[255,247,186],skinShiny:[242,239,174]}},
    140:{yaw:-0.45,pitch:-0.08,presentScale:0.98,restLift:0.014,
        exception:'face-in-body-neon-eyes',neonGlow:true},
    141:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^eye$/i,
              skinRegular:[179,137,82],skinShiny:[162,200,65]}},
    142:{yaw:-0.25,presentScale:1.0,presentScaleDesk:1.28,
        frameWidthDesk:0.90,restLift:-0.06,cycleContact:true,
        face:{material:/^eye$/i,
              skinRegular:[211,205,228],skinShiny:[212,163,207]}},
    143:{yaw:-0.18,presentScale:0.96,restLift:0.014,
        exception:'opaque-atlas-shiny-face-repaired-glb',
        face:{material:/^facego$/i,
              skinRegular:[235,226,211],skinShiny:[229,222,195]}},
    144:{yaw:-0.20,presentScale:1.0,presentScaleDesk:1.28,
        frameWidthDesk:0.90,restLift:-0.06,cycleContact:true,
        face:{material:/^facego$/i,
              skinRegular:[128,185,227],skinShiny:[188,218,240]}},
    145:{yaw:-0.20,presentScale:1.0,presentScaleDesk:1.05,
        frameWidthDesk:0.74,restLift:-0.06,cycleContact:true,
        face:{material:/^facego$/i,
              skinRegular:[242,208,110],skinShiny:[241,202,73]}},
    146:{yaw:-0.20,presentScale:1.0,presentScaleDesk:1.02,presentScaleMob:1.1,
        frameWidthDesk:0.90,restLift:-0.02,cycleContact:true,
        flameReal:true,
        face:{material:/^facego$/i,
              skinRegular:[237,196,96],skinShiny:[244,140,163]}},
    147:{yaw:-0.25,presentScale:0.94,restLift:-0.04,
        exception:'shiny-body-recolored-glb',
        face:{material:/^facego$/i,
              skinRegular:[159,192,242],skinShiny:[231,169,223]}},
    148:{yaw:-0.25,presentScale:0.94,restLift:-0.04,
        face:{material:/^facego$/i,
              skinRegular:[129,171,221],skinShiny:[219,128,186]}},
    149:{yaw:-0.20,presentScale:0.94,restLift:0.014,
        face:{material:/^facego$/i,
              skinRegular:[237,188,97],skinShiny:[129,175,132]}},
    150:{yaw:-0.20,presentScale:0.88,presentScaleMob:1.3,restLift:0.014,proceduralLife:true,
        centerComp:0.15,frameDepthDesk:0.5,frameDepth:0.55,
        face:{material:/^facego$/i,
              skinRegular:[229,225,233],skinShiny:[229,229,229]}},
    151:{yaw:-0.20,presentScale:0.94,presentScaleMob:1.3,restLift:-0.02,
        centerComp:0.15,frameDepthDesk:0.5,frameDepth:0.55,
        face:{material:/^facego$/i,
              skinRegular:[238,197,213],skinShiny:[169,222,231]}}
  };
  function modelCfg(p){return (p&&MODEL_PIPELINE[p.id])||null}
  function modelYawFor(p){var c=modelCfg(p);return c&&c.yaw!=null?c.yaw:MODEL_YAW}
  /* Pitch de retrato del pipeline: solo si la anatomía lo pide
     (Pidgeot entra con la cabeza baja y la cresta le tapa los
     ojos; pitch negativo levanta la cara hacia la cámara). */
  function modelPitchFor(p){var c=modelCfg(p);return c&&c.pitch!=null?c.pitch:0}
  var modelYaw=MODEL_YAW,modelTargetYaw=MODEL_YAW,modelPitch=0,modelVisible=false,modelLoading=false,modelSeq=0,modelCache={},modelCacheOrder=[];
  var modelBox=null,modelScaleCur=0,modelPromiseCache={};
  var modelAbort=null,modelStatusTimer=0,modelForceRegular=false;
  /* Shiny 3D real: el mismo modelo de Pokémon GO con las
     texturas shiny del juego aplicadas sobre su misma malla,
     en /models/shiny/. Las texturas salen de los bundles
     addressables oficiales de Niantic (catalog_pkmn_20 en
     pgorelease-assets.nianticstatic.com): cada bundle trae la
     variante regular y la shiny (materiales *_SHINY), y la
     shiny se aplica página a página sobre el GLB GO. Nunca un
     filtro de color sobre el normal. Cobertura: las 151. */
  var SHINY_MODELS={};
  for(var shinyId=1;shinyId<=151;shinyId++)SHINY_MODELS[shinyId]=1;

  /* ================= TOMA CINEMATOGRÁFICA =================
     Acercamiento al rostro, arco a la izquierda en ángulo
     bajo, arco a la derecha en ángulo alto con el fondo
     desenfocado (foco en el Pokémon), alejamiento amplio y
     asentamiento. Cada capa se mueve a su ritmo: fondo,
     número, sprite y cámara WebGL con parallax real. */
  var SWEEP_DUR=reduced?1800:6200, sweepStart=-1, sweepBgFilter='';
  var fxEl=document.getElementById('hab-fx');
  var SW_NEUTRAL={z:1,px:0,py:0,bs:1.06,bx:0,by:0,blur:0,orbit:0,cy:0,cz:8.2,fov:55,tilt:0,fgx:0};
  /* Toma en seis tiempos: acercamiento al rostro, arco bajo a un
     lado, arco alto al otro con el fondo desenfocado, alejamiento
     amplio que revela el hábitat, empuje de héroe y asentamiento.
     Cada capa viaja a su ritmo (fondo, número, primer plano,
     sprite y la cámara WebGL orbitando el pedestal), así que el
     parallax es real y el Pokémon nunca gira como una carta. */
  var SW_KEYS=[
    [0,   {z:1,   px:0,  py:0,  bs:1.06,bx:0,  by:0,  blur:0,  orbit:0,    cy:0,   cz:8.2,fov:55,tilt:0,    fgx:0}],
    [0.13,{z:1.30,px:18, py:-14,bs:1.20,bx:-26,by:10, blur:2,  orbit:0.34, cy:0.25,cz:5.6,fov:44,tilt:0.16, fgx:-30}],
    [0.30,{z:1.24,px:52, py:10, bs:1.24,bx:44, by:-8, blur:3,  orbit:-0.52,cy:-0.5,cz:5.9,fov:46,tilt:-0.30,fgx:46}],
    [0.47,{z:1.36,px:-44,py:-22,bs:1.28,bx:-48,by:16, blur:3.6,orbit:0.58, cy:0.85,cz:5.1,fov:42,tilt:0.32, fgx:-52}],
    [0.62,{z:0.90,px:0,  py:14, bs:1.01,bx:0,  by:-6, blur:0.4,orbit:-0.18,cy:0.1, cz:9.6,fov:58,tilt:-0.06,fgx:10}],
    [0.80,{z:1.10,px:-16,py:-6, bs:1.10,bx:14, by:4,  blur:1.2,orbit:0.22, cy:0.35,cz:7.2,fov:50,tilt:0.10, fgx:-18}],
    [1,   {z:1,   px:0,  py:0,  bs:1.06,bx:0,  by:0,  blur:0,  orbit:0,    cy:0,   cz:8.2,fov:55,tilt:0,    fgx:0}]
  ];
  function sweepAt(k){
    var i=0;while(i<SW_KEYS.length-2&&k>SW_KEYS[i+1][0])i++;
    var a=SW_KEYS[i],b=SW_KEYS[i+1];
    var t=clamp((k-a[0])/(b[0]-a[0]),0,1);t=easeIO(t);
    var out={},rf=reduced?0.3:1;
    for(var f in SW_NEUTRAL){
      var v=lerp(a[1][f],b[1][f],t);
      out[f]=SW_NEUTRAL[f]+(v-SW_NEUTRAL[f])*rf;
    }
    return out;
  }
  var swingBtn=document.getElementById('poke-spin-btn');
  var backBtn=document.getElementById('poke-back-btn');
  function mobScene(){return hv.clientWidth<=820||hv.clientHeight<=520}
  function sweepLabel(){if(swingBtn){swingBtn.innerHTML=ico('camera');swingBtn.setAttribute('aria-label','Barrido de cámara');swingBtn.setAttribute('data-tip','Barrido de cámara')}}
  function updateBackBtn(){
    if(!backBtn)return;
    backBtn.classList.toggle('on',backView);
    backBtn.setAttribute('aria-pressed',backView?'true':'false');
    backBtn.innerHTML=ico('flip');
    backBtn.setAttribute('aria-label',backView?'Vista frontal':'Vista trasera');
    backBtn.setAttribute('data-tip',backView?'Vista frontal':'Vista trasera');
  }
  function endSweep(announce){
    if(sweepStart<0)return;
    sweepStart=-1;
    hv.classList.remove('sweeping');
    if(bgEl){bgEl.style.transform='';bgEl.style.filter='';bgEl.style.transition='';bgEl.style.animation=''}
    if(fxEl)fxEl.style.transform='';
    if(swingBtn){swingBtn.classList.remove('sweeping');swingBtn.setAttribute('aria-pressed','false');sweepLabel()}
    if(announce&&window.showToast)showToast('Toma detenida');
  }
  function startSweep(){
    if(turnStart>=0)return;
    sweepStart=performance.now();burst=1.5;
    hv.classList.add('sweeping');
    if(bgEl){sweepBgFilter=window.getComputedStyle(bgEl).filter||'none';bgEl.style.transition='none';bgEl.style.animation='none'}
    if(swingBtn){swingBtn.classList.add('sweeping');swingBtn.setAttribute('aria-pressed','true');swingBtn.innerHTML=ico('stop');swingBtn.setAttribute('aria-label','Detener la toma');swingBtn.setAttribute('data-tip','Detener la toma')}
    if(window.showToast)showToast('Toma cinematográfica · la cámara orbita alrededor de '+(curP?curP.name:'la especie'));
  }
  if(swingBtn)swingBtn.addEventListener('click',function(){
    if(sweepStart>=0)endSweep(true);else startSweep();
  });
  sweepLabel();updateBackBtn();

  /* ================= GIRO FRONTAL ⇄ TRASERA =================
     El Pokémon se gira sobre su eje hacia el lado al que mira:
     rota hasta ponerse casi de perfil (con su arco, su
     alejamiento y un punto de desenfoque de movimiento), en el
     punto de perfil cambia al sprite real de la otra vista —
     precargado, sin parpadeo — y completa el giro entrando por
     el otro lado. La cámara WebGL acompaña con un balanceo de
     órbita. También se puede arrastrar la escena hasta el tope
     y soltar: el Pokémon se da la vuelta. */
  var turnStart=-1, turnDur=reduced?260:780, turnSwapped=false, turnDir=-1;
  var turnRy=0, turnX=0, turnS=1, turnBlur=0, turnOrbit=0;
  function doTurn(){
    if(turnStart>=0||!curP)return;
    if(sweepStart>=0)endSweep(false);
    turnStart=performance.now();turnSwapped=false;
    turnDir=backView?1:-1;
    dragTilt=0;burst=1.5;
  }
  function turnStep(now){
    turnRy=0;turnX=0;turnS=1;turnBlur=0;turnOrbit=0;
    if(turnStart<0)return;
    var k=(now-turnStart)/turnDur;
    if(k>=1){turnStart=-1;if(mainImg)mainImg.style.filter='';return}
    var sway=Math.sin(k*Math.PI);
    turnX=-36*sway*(reduced?0.3:1);
    turnS=1-0.10*sway;
    /* v42: ningún blur sobre el héroe, tampoco de movimiento: el
       giro se lee por el arco y el cambio de vista, no difuminando
       al protagonista. */
    turnBlur=0;
    turnOrbit=turnDir*-0.42*sway;
    if(k<0.5){
      turnRy=turnDir*1.32*easeIO(k*2);
    }else{
      if(!turnSwapped){
        turnSwapped=true;
        backView=!backView;
        updateBackBtn();
        loadSprite(curP,{appear:false});
        if(window.showToast)showToast(backView?curP.name+' de espaldas · así se le ve alejarse':curP.name+' de frente otra vez');
      }
      turnRy=-turnDir*1.32*(1-easeIO((k-0.5)*2));
    }
    if(mainImg&&mainImg.style.filter)mainImg.style.filter='';
  }

  hv.addEventListener('pointermove',function(e){var r=hv.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;
    if(dragging){
      if(modelMode&&modelVisible){
        modelYaw+=(e.clientX-lastDragX)*0.012;modelTargetYaw=modelYaw;
        modelPitch=clamp(modelPitch+(e.clientY-lastDragY)*0.004,-0.38,0.38);
        backView=Math.cos(modelYaw)<0;updateBackBtn();
      }else dragTilt=clamp(dragBase+(e.clientX-dragX)*0.0032,-0.58,0.58);
      lastDragX=e.clientX;lastDragY=e.clientY;
    }});
  hv.addEventListener('pointerdown',function(e){if(e.target.closest('.hab-data')||e.target.closest('button')||e.target.closest('.poke-3d-bar'))return;if(sweepStart>=0)endSweep(false);dragging=true;dragX=e.clientX;dragY=e.clientY;lastDragX=e.clientX;lastDragY=e.clientY;dragBase=dragTilt});
  window.addEventListener('pointerup',function(){if(dragging&&!(modelMode&&modelVisible)&&Math.abs(dragTilt)>0.40)doTurn();dragging=false});

  /* Vista trasera: giro completo sobre su eje (ver doTurn). */
  if(backBtn)backBtn.addEventListener('click',function(){
    if(modelVisible||modelLoading){
      backView=!backView;modelTargetYaw+=Math.PI;updateBackBtn();burst=1.4;
      if(window.showToast)showToast(backView?curP.name+' de espaldas · el modelo gira sobre su eje':curP.name+' de frente otra vez');
    }else doTurn();
  });
  /* Sin toggle sprite/modelo: el modelo 3D de Pokémon GO es el
     protagonista de la ficha siempre (entrada, barrido, ataques,
     captura y órbita). El sprite 2D vive en las miniaturas de
     evoluciones, equipo, pins y listas, y aquí solo aparece como
     reserva honesta si el modelo no pudiera cargar. */
  function animLabel(){
    if(liveEl){
      liveEl.classList.toggle('model-loading',!!modelLoading);
      /* Con el modelo 3D de protagonista, el resplandor DOM de
         tipo (pensado para el sprite) se atenúa: vivía sobre el
         canvas y velaba el cuerpo como si fuera translúcido. */
      liveEl.classList.toggle('model-on',!!(modelVisible||modelLoading));
    }
  }
  animLabel();

  /* ---------- Escena WebGL de alrededor ---------- */
  var renderer=null,scene=null,camera=null,rings=[],totem=null,pMat=null,particleLayers=[],keyL=null,built=false,glFailed=false,pedestal=null,trimRing=null,pedMat=null,contactShadow=null;
  function build(){
    scene=new THREE.Scene();
    camera=new THREE.PerspectiveCamera(55,1.6,0.1,100);camera.position.set(0,0.3,8.2);
    /* Iluminación de Pokémon GO: color plano, saturado y sólido,
       como en el juego. Verificado en píxeles contra la textura:
       la suma anterior (hemisférica con suelo verdoso +
       direccional + puntuales de color de tipo de frente) teñía
       y apagaba el cuerpo — Venusaur (109,208,224) salía
       (93,174,155) y Charizard (255,171,81) salía (163,108,48):
       como translúcido. Y pasarse de luz lo quema y amarillea.
       Como el shader de GO: base ambiental neutra y plana (la
       textura manda, sin tinte de suelo ni de tipo) + un
       direccional frontal suave que modela. Total ~1,0 de frente
       y ~0,9 en el lomo: el color renderizado es el de la
       textura GO, saturado y sólido, sin quemar los claros ni
       amarillear el naranja de Charizard. El color de tipo solo
       recorta por detrás, tenue. */
    scene.add(new THREE.AmbientLight(0xffffff,0.8));
    var dirL=new THREE.DirectionalLight(0xffffff,0.28);dirL.position.set(3,4,8);scene.add(dirL);
    keyL=new THREE.PointLight(hex,0.12,50);keyL.position.set(-5,3,-4);scene.add(keyL);
    var fill=new THREE.PointLight(0xdfe8ff,0.05,50);fill.position.set(-6,1,6);scene.add(fill);
    /* Decoración en segundo plano de verdad: anillos y wireframe
       pequeños, tenues y detrás del Pokémon, nunca compitiendo
       con él por la escena. */
    /* Sin anillos ni icosaedro wireframe tras el héroe: esa
       silueta de portal competía con el Pokémon. El fondo lo
       ponen el hábitat, el resplandor suave y las partículas. */
    rings=[];totem=null;
    function particleTexture(kind){
      var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d');
      if(kind==='star'){
        var g=x.createRadialGradient(32,32,0,32,32,30);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');
        x.fillStyle=g;x.beginPath();x.moveTo(32,1);x.quadraticCurveTo(37,27,63,32);x.quadraticCurveTo(37,37,32,63);x.quadraticCurveTo(27,37,1,32);x.quadraticCurveTo(27,27,32,1);x.fill();
      }else if(kind==='petal'){
        var g2=x.createLinearGradient(8,56,56,8);g2.addColorStop(0,'rgba(255,255,255,.25)');g2.addColorStop(.55,'rgba(255,255,255,.95)');g2.addColorStop(1,'rgba(255,255,255,.35)');
        x.fillStyle=g2;x.beginPath();x.moveTo(10,54);x.bezierCurveTo(8,24,28,8,56,8);x.bezierCurveTo(56,38,38,56,10,54);x.fill();
      }else{
        var g3=x.createRadialGradient(32,32,0,32,32,31);g3.addColorStop(0,'rgba(255,255,255,1)');g3.addColorStop(.28,'rgba(255,255,255,.72)');g3.addColorStop(.68,'rgba(255,255,255,.16)');g3.addColorStop(1,'rgba(255,255,255,0)');
        x.fillStyle=g3;x.fillRect(0,0,64,64);
      }
      var tex=new THREE.CanvasTexture(c);return tex;
    }
    particleLayers=[];
    [{n:300,size:.085,tex:'orb',op:.5,speed:.026},{n:170,size:.15,tex:'star',op:.42,speed:-.018},{n:110,size:.21,tex:'petal',op:.30,speed:.012}].forEach(function(spec,li){
      var pos=new Float32Array(spec.n*3),col=new Float32Array(spec.n*3);
      for(var i=0;i<spec.n;i++){
        /* Partículas SIEMPRE detrás del Pokémon (z<0): en esfera
           completa, las de delante sumaban un velo aditivo sobre
           el cuerpo que lo hacía parecer translúcido. La capa
           oscila en vez de girar entera para no traerlas al frente. */
        var rad=3.0+Math.random()*5.6,th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1);
        pos[i*3]=rad*Math.sin(ph)*Math.cos(th);pos[i*3+1]=rad*Math.sin(ph)*Math.sin(th)*0.72;pos[i*3+2]=-2.4-Math.random()*4.1;
        var shade=.55+Math.random()*.45;col[i*3]=shade;col[i*3+1]=shade;col[i*3+2]=shade;
      }
      var pg=new THREE.BufferGeometry();
      pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
      pg.setAttribute('color',new THREE.BufferAttribute(col,3));
      var mat=new THREE.PointsMaterial({color:hex,size:spec.size,map:particleTexture(spec.tex),transparent:true,opacity:spec.op,depthWrite:false,blending:THREE.AdditiveBlending,vertexColors:true,sizeAttenuation:true});
      var pts=new THREE.Points(pg,mat);pts.name='pts'+li;pts.userData.speed=spec.speed;scene.add(pts);particleLayers.push(pts);
      if(li===0)pMat=mat;
    });
    modelGroup=new THREE.Group();modelGroup.position.set(0,-2.5,0);scene.add(modelGroup);
    pedMat=new THREE.MeshStandardMaterial({color:0x2b3324,roughness:1,metalness:0});
    pedestal=new THREE.Mesh(new THREE.CylinderGeometry(2.05,2.4,0.24,56),pedMat);pedestal.position.y=-2.62;scene.add(pedestal);
    trimRing=new THREE.Mesh(new THREE.TorusGeometry(2.22,0.045,10,72),new THREE.MeshBasicMaterial({color:hex,transparent:true,opacity:0.85}));
    trimRing.rotation.x=Math.PI/2;trimRing.position.y=-2.5;scene.add(trimRing);
    /* Sombra de contacto dentro de la escena, sobre el pedestal
       y bajo los pies: el modelo descansa con peso. La sombra
       DOM vivía en una capa sobre el canvas y lavaba los pies
       como si fueran translúcidos. Centro denso, borde suave;
       se escala con la huella del modelo y respira con su
       balanceo (apoyado: oscura y definida; en alto: menor y
       tenue). */
    var sc=document.createElement('canvas');sc.width=sc.height=256;
    var sx=sc.getContext('2d');
    var sg=sx.createRadialGradient(128,128,10,128,128,126);
    sg.addColorStop(0,'rgba(0,0,0,0.62)');
    sg.addColorStop(0.55,'rgba(0,0,0,0.42)');
    sg.addColorStop(0.82,'rgba(0,0,0,0.16)');
    sg.addColorStop(1,'rgba(0,0,0,0)');
    sx.fillStyle=sg;sx.fillRect(0,0,256,256);
    contactShadow=new THREE.Mesh(
      new THREE.CircleGeometry(1,48),
      new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc),transparent:true,depthWrite:false,toneMapped:false}));
    contactShadow.rotation.x=-Math.PI/2;
    contactShadow.position.y=-2.49;
    contactShadow.renderOrder=1;
    scene.add(contactShadow);
    built=true;
  }
  function applyColors(){if(!built)return;particleLayers.forEach(function(l){l.material.color.setHex(hex)});rings.forEach(function(r){r.material.color.setHex(hex)});if(totem)totem.material.color.setHex(hex);if(keyL)keyL.color.setHex(hex);if(trimRing)trimRing.material.color.setHex(hex);if(pedMat)pedMat.color.setHex(hex).lerp(new THREE.Color(0x141c12),(hv.clientWidth>820&&hv.clientHeight>520)?0.97:0.92)}
  function ensure(){
    if(renderer||glFailed)return;
    if(typeof THREE!=='undefined'){
      try{build();
        try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true,premultipliedAlpha:false})}
        catch(e1){renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:false,alpha:true,premultipliedAlpha:false,powerPreference:'low-power'})}
        /* Móvil: DPR 2 en canvas pantalla completa + mapa gigante
           presiona la memoria de Safari y pierde el contexto. */
        var dprCap=(window.innerWidth<=820||window.matchMedia('(pointer:coarse)').matches)?1.5:2;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,dprCap));
        renderer.setClearColor(0x000000,0);if(THREE.sRGBEncoding)renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.NoToneMapping;applyColors();resize();
        if(canvas&&!canvas._ctxGuard){canvas._ctxGuard=true;
          canvas.addEventListener('webglcontextlost',function(ev){ev.preventDefault();
            if(curP)fallbackModel(curP,'El contexto 3D se perdió en este dispositivo · sprite animado');
          });
          canvas.addEventListener('webglcontextrestored',function(){glFailed=false;renderer=null;ensure();if(curP)loadModel(curP,{appear:true})});
        }
      }
      catch(err){renderer=null;glFailed=true}
    }else{glFailed=true}
  }

  /* ---------- El sprite: modelo 3D animado, con reserva ordenada ----------
     1) Ultra Sol / Ultra Luna (el render animado del modelo 3D,
     el más limpio), 2) Showdown (el mismo render, más ligero),
     3) la misma vista sin shiny, 4) la vista frontal, 5) el GIF
     de la Generación V, 6) sprites fijos. La vista pedida nunca
     cae en silencio a otra: cada paso conserva vista y variante
     lo máximo posible. */
  var SPR='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
  function showdownUrl(p,shiny,back){return SPR+'other/showdown/'+(back?'back/':'')+(shiny?'shiny/':'')+p.id+'.gif'}
  function usumUrl(p,shiny,back){return SPR+'versions/generation-vii/ultra-sun-ultra-moon/'+(back?'back/':'')+(shiny?'shiny/':'')+p.id+'.gif'}
  function genvUrl(p,shiny,back){return SPR+'versions/generation-v/black-white/animated/'+(back?'back/':'')+(shiny?'shiny/':'')+p.id+'.gif'}
  /* El protagonista es el sprite animado de los juegos, por
     defecto, grande y con el píxel nítido (image-rendering:
     pixelated en .anim-mode): aunque se note el píxel, nunca
     se difumina al ampliarlo. El render grande de 512px
     (HOME de frente, Escarlata/Púrpura de espaldas) queda
     como modo alternativo tras el botón «Ver render». */
  function homeUrl(p,shiny){return SPR+'other/home/'+(shiny?'shiny/':'')+p.id+'.png'}
  function svBackUrl(p,shiny){return SPR+'versions/generation-ix/scarlet-violet/back/'+(shiny?'shiny/':'')+p.id+'.webp'}
  function artUrl2(p,shiny){return SPR+'other/official-artwork/'+(shiny?'shiny/':'')+p.id+'.png'}
  /* Métricas del sprite animado USUM precalculadas al construir la
     página (151 especies × frontal/trasera × normal/shiny):
     [ejeX, x0, y0, x1, y1] en permille del archivo, promediando
     fotogramas de la animación. ejeX es el CENTRO DE MASA visible
     (alfa ponderada), no el centro del bounding box: la cola de
     Mewtwo o Pikachu estira la caja a un lado y centrar por la
     caja dejaba el cuerpo —y un pie— fuera de la base. Al venir
     precalculadas, el centrado no depende de poder leer el canvas
     (CORS) en el runtime del artefacto. */
  var SPRITE_METRICS={1:[[511,16,15,989,1000],[455,3,7,982,1000],[511,16,15,989,1000],[455,4,11,984,1000]],2:[[455,8,7,965,1000],[539,16,13,974,1000],[456,8,7,963,1000],[538,18,11,972,1000]],3:[[501,7,9,992,1000],[506,0,7,994,1000],[501,7,9,994,1000],[506,0,6,993,1000]],4:[[488,24,10,936,1000],[611,72,23,995,1000],[487,27,8,933,1000],[611,67,23,993,1000]],5:[[477,26,18,903,998],[607,159,85,980,1000],[477,24,17,902,998],[608,161,84,982,1000]],6:[[423,58,229,902,974],[628,70,249,960,962],[424,57,228,904,973],[627,65,235,960,959]],7:[[473,0,0,894,1000],[536,83,7,989,1000],[474,0,0,897,1000],[537,87,8,988,1000]],8:[[531,0,9,996,988],[510,47,15,1000,1000],[531,0,9,996,988],[509,42,17,1000,1000]],9:[[547,9,7,998,1000],[498,14,5,988,1000],[547,10,6,997,1000],[499,13,5,989,1000]],10:[[432,48,34,868,1000],[569,101,30,970,1000],[433,43,34,876,1000],[568,86,31,972,1000]],11:[[405,18,9,998,1000],[601,0,13,987,1000],[406,16,6,997,1000],[600,0,11,987,1000]],12:[[582,160,93,942,931],[392,104,178,779,879],[584,165,94,944,932],[404,117,175,781,862]],13:[[476,84,48,930,1000],[589,36,71,961,988],[477,88,47,928,1000],[588,40,68,961,990]],14:[[514,92,0,932,1000],[435,40,0,925,1000],[514,94,0,927,1000],[433,35,0,923,1000]],15:[[538,59,112,986,936],[465,30,112,976,944],[552,116,88,979,935],[454,19,87,975,937]],16:[[447,0,9,998,1000],[592,12,16,1000,987],[447,0,9,996,1000],[592,11,14,1000,988]],17:[[529,110,218,907,962],[417,17,236,861,979],[528,104,229,911,961],[420,19,236,859,974]],18:[[585,213,234,904,892],[377,23,233,728,915],[585,213,234,904,892],[379,19,217,738,912]],19:[[530,11,19,982,1000],[435,0,19,991,1000],[531,14,19,980,1000],[455,111,71,901,971]],20:[[423,18,121,853,1000],[592,195,216,922,1000],[422,23,129,843,1000],[592,204,203,923,986]],21:[[453,0,18,987,1000],[617,15,26,1000,993],[453,0,17,986,1000],[617,15,26,1000,993]],22:[[553,153,194,904,754],[447,105,254,857,800],[552,143,193,909,756],[451,101,245,865,797]],23:[[503,0,36,996,1000],[533,84,53,1000,1000],[503,0,36,997,1000],[533,81,56,1000,1000]],24:[[444,175,46,889,992],[616,88,26,867,977],[440,172,45,878,992],[610,89,28,861,980]],25:[[520,243,4,972,1000],[639,44,7,994,1000],[520,244,5,972,1000],[639,46,8,993,1000]],26:[[437,59,26,962,993],[624,19,73,986,1000],[437,59,60,962,993],[618,52,83,962,1000]],27:[[397,0,26,975,1000],[627,31,26,1000,997],[397,0,24,973,1000],[627,30,26,1000,997]],28:[[465,12,20,999,1000],[535,42,31,984,1000],[465,12,20,1000,1000],[534,42,31,983,1000]],29:[[511,32,21,984,1000],[495,2,26,1000,1000],[511,21,21,986,1000],[495,2,24,1000,1000]],30:[[496,23,4,988,1000],[524,31,13,988,1000],[496,23,4,987,1000],[524,30,19,988,985]],31:[[489,7,19,970,1000],[618,33,10,1000,1000],[489,6,18,972,1000],[619,37,11,1000,1000]],32:[[505,33,40,972,993],[469,15,26,979,984],[505,36,40,972,993],[470,11,24,979,982]],33:[[499,18,14,976,1000],[466,0,13,986,1000],[500,19,14,976,1000],[467,0,14,986,1000]],34:[[460,38,34,897,992],[603,21,33,986,1000],[460,38,35,897,992],[603,20,34,985,1000]],35:[[524,29,21,950,1000],[479,18,26,982,1000],[524,25,22,951,1000],[478,17,24,980,1000]],36:[[474,26,35,948,1000],[480,14,58,976,995],[475,27,36,952,1000],[479,14,53,976,994]],37:[[457,14,17,993,1000],[515,7,20,992,1000],[457,15,21,994,1000],[515,7,22,992,1000]],38:[[489,6,9,991,1000],[528,40,6,1000,1000],[489,6,9,991,1000],[528,38,5,1000,1000]],39:[[493,25,22,973,1000],[456,0,16,989,1000],[493,25,20,973,1000],[456,0,17,991,1000]],40:[[439,31,32,921,1000],[509,75,41,978,1000],[438,31,30,919,1000],[509,75,41,978,1000]],41:[[486,219,224,753,741],[532,265,182,788,732],[482,217,208,757,721],[518,252,171,776,727]],42:[[500,265,260,745,756],[471,237,263,691,779],[500,265,260,745,756],[477,222,287,726,789]],43:[[472,67,32,967,1000],[619,75,13,993,1000],[471,64,27,963,1000],[616,75,19,991,1000]],44:[[454,20,26,973,1000],[543,90,123,912,983],[453,17,28,973,1000],[562,22,32,986,1000]],45:[[498,10,41,996,986],[521,11,39,1000,1000],[498,11,41,996,986],[497,21,126,949,973]],46:[[498,5,8,1000,1000],[513,0,0,996,1000],[498,4,9,1000,1000],[513,0,0,996,1000]],47:[[517,48,15,977,988],[461,17,15,955,985],[517,49,15,976,988],[461,17,15,955,985]],48:[[505,155,74,879,996],[479,107,85,852,1000],[504,156,74,877,997],[479,112,85,855,1000]],49:[[556,134,131,938,964],[416,123,173,784,956],[554,134,129,932,962],[411,116,176,786,955]],50:[[477,0,33,1000,1000],[503,0,33,1000,1000],[476,0,31,1000,1000],[503,0,33,1000,1000]],51:[[510,0,63,1000,1000],[466,0,68,1000,1000],[510,0,63,1000,1000],[461,0,63,1000,1000]],52:[[510,4,15,984,1000],[521,90,11,982,1000],[510,3,13,985,1000],[521,92,12,982,1000]],53:[[441,0,9,887,1000],[599,114,6,1000,1000],[440,0,10,881,1000],[597,100,6,1000,1000]],54:[[490,5,0,988,1000],[489,20,5,1000,1000],[490,5,0,988,1000],[489,18,4,1000,1000]],55:[[539,19,21,984,1000],[547,24,30,976,1000],[539,20,21,982,1000],[548,28,29,978,1000]],56:[[540,12,47,999,1000],[525,59,54,977,986],[540,14,48,1000,1000],[525,59,54,977,986]],57:[[547,61,9,929,1000],[443,64,15,963,989],[544,56,7,926,1000],[444,65,17,961,988]],58:[[440,0,20,961,1000],[550,13,11,1000,1000],[440,0,19,963,1000],[550,12,11,1000,1000]],59:[[451,0,0,952,1000],[587,33,11,1000,1000],[451,0,0,953,1000],[587,31,13,1000,1000]],60:[[373,35,27,793,1000],[659,178,33,958,996],[373,35,27,793,1000],[661,177,30,960,995]],61:[[493,45,11,914,1000],[470,79,24,971,1000],[493,43,12,917,1000],[472,87,22,973,1000]],62:[[546,34,18,978,1000],[416,15,14,981,1000],[546,31,19,976,1000],[417,15,15,982,1000]],63:[[470,14,51,905,973],[537,84,45,990,964],[471,13,49,909,972],[537,78,45,990,959]],64:[[579,13,13,1000,999],[485,65,14,989,1000],[579,14,12,1000,999],[486,68,11,988,1000]],65:[[510,17,7,994,1000],[464,13,9,984,1000],[510,15,7,995,1000],[464,12,8,984,1000]],66:[[537,0,6,1000,1000],[454,12,3,977,1000],[537,0,6,1000,1000],[453,12,4,974,1000]],67:[[484,8,8,1000,1000],[510,8,16,992,1000],[484,8,8,1000,1000],[510,11,15,991,1000]],68:[[547,35,35,977,1000],[413,17,32,963,999],[546,35,35,978,1000],[414,19,35,965,998]],69:[[482,114,15,880,1000],[495,85,23,891,1000],[481,114,16,881,1000],[495,85,19,894,1000]],70:[[508,42,42,1000,936],[505,44,61,935,936],[508,43,42,1000,937],[506,46,59,941,931]],71:[[465,75,44,977,918],[436,56,42,866,901],[466,76,44,978,915],[436,56,42,866,901]],72:[[619,122,46,985,959],[379,12,52,880,947],[619,121,46,987,958],[379,13,47,880,947]],73:[[440,21,52,903,963],[559,124,37,981,958],[442,19,53,908,962],[559,124,38,981,959]],74:[[536,64,171,939,930],[437,37,165,951,928],[536,64,165,939,927],[438,38,156,949,925]],75:[[527,15,12,987,1000],[403,0,11,997,1000],[527,16,13,986,1000],[402,0,9,996,1000]],76:[[552,19,14,987,998],[417,0,10,985,1000],[553,18,15,987,997],[417,0,10,985,1000]],77:[[440,12,21,959,1000],[570,68,27,992,994],[440,14,24,964,1000],[570,71,23,994,991]],78:[[361,4,38,882,1000],[650,81,48,994,1000],[360,4,39,880,1000],[648,79,50,994,1000]],79:[[546,0,9,1000,1000],[436,1,10,1000,1000],[546,0,9,1000,1000],[436,1,10,1000,1000]],80:[[405,0,19,990,996],[565,11,10,991,1000],[405,0,19,990,996],[565,11,9,992,1000]],81:[[488,10,68,1000,922],[499,34,72,990,924],[489,10,69,1000,923],[499,32,69,990,918]],82:[[484,21,40,975,975],[477,42,37,945,978],[484,21,42,976,978],[478,46,35,945,978]],83:[[386,28,5,960,1000],[489,51,14,970,1000],[385,27,6,956,1000],[489,48,14,970,1000]],84:[[556,87,20,992,1000],[347,18,10,916,1000],[556,87,20,992,1000],[405,137,68,856,961]],85:[[540,29,37,952,1000],[463,34,29,963,969],[540,30,36,953,1000],[459,14,30,973,1000]],86:[[506,24,20,944,993],[542,38,34,988,980],[506,21,21,944,993],[542,37,33,988,981]],87:[[483,69,113,917,879],[568,47,133,956,916],[482,68,110,917,883],[568,46,132,955,917]],88:[[496,48,52,979,980],[498,24,55,959,1000],[496,51,55,981,980],[498,26,51,958,1000]],89:[[479,38,82,926,995],[545,64,86,979,994],[480,36,81,932,995],[545,70,88,980,993]],90:[[482,16,0,989,1000],[520,20,0,1000,1000],[483,16,0,990,1000],[520,19,0,1000,1000]],91:[[466,0,56,982,938],[496,26,54,990,942],[466,0,56,981,936],[496,28,55,990,943]],92:[[471,36,107,942,910],[509,61,74,970,912],[470,40,98,938,905],[509,60,78,962,906]],93:[[572,58,33,980,868],[463,79,42,942,903],[572,58,33,980,868],[463,74,42,946,899]],94:[[493,50,18,961,991],[498,74,31,934,1000],[493,49,17,962,991],[500,75,27,937,1000]],95:[[534,52,57,982,995],[450,27,62,964,997],[534,55,59,980,994],[449,24,60,963,997]],96:[[507,41,31,950,1000],[456,53,33,916,1000],[507,41,31,950,1000],[456,53,33,915,1000]],97:[[544,43,20,980,1000],[418,70,45,934,1000],[543,44,20,979,1000],[418,71,45,930,987]],98:[[497,0,41,1000,1000],[541,1,54,991,1000],[499,0,38,1000,1000],[536,1,59,987,1000]],99:[[504,0,200,1000,1000],[550,6,157,964,986],[505,0,199,1000,1000],[549,6,174,960,986]],100:[[492,15,0,985,1000],[494,15,0,999,1000],[492,16,0,985,1000],[494,15,0,997,1000]],101:[[496,100,10,902,990],[480,91,11,881,988],[497,103,10,904,990],[483,95,12,887,988]],102:[[495,14,0,992,1000],[502,16,0,984,1000],[495,14,0,993,1000],[503,11,0,992,1000]],103:[[478,52,70,955,998],[508,33,79,948,996],[478,54,71,952,998],[508,33,76,945,996]],104:[[559,25,17,992,1000],[467,9,0,993,1000],[559,25,18,992,1000],[467,12,0,990,1000]],105:[[517,17,12,979,1000],[554,13,0,1000,1000],[517,17,12,979,1000],[554,13,0,1000,1000]],106:[[522,37,8,976,1000],[391,0,16,989,1000],[522,37,8,976,1000],[391,0,15,990,1000]],107:[[477,26,33,963,999],[548,68,35,984,989],[479,28,31,964,999],[543,62,31,981,988]],108:[[541,46,45,992,1000],[439,13,48,957,1000],[541,44,43,992,1000],[439,15,44,954,1000]],109:[[468,112,139,865,855],[462,114,137,854,843],[468,108,132,871,856],[461,104,123,874,856]],110:[[502,108,156,908,857],[482,89,188,882,870],[505,120,139,901,843],[483,98,176,868,844]],111:[[499,23,16,989,1000],[484,0,0,992,1000],[499,25,15,988,1000],[483,0,0,990,1000]],112:[[469,5,7,926,1000],[553,70,15,993,1000],[469,5,7,926,1000],[553,73,15,993,1000]],113:[[514,52,12,962,1000],[492,30,9,945,1000],[515,49,11,964,1000],[492,29,9,944,1000]],114:[[495,42,54,970,1000],[498,24,47,976,1000],[495,42,54,970,1000],[499,26,49,977,1000]],115:[[431,9,8,963,1000],[636,7,9,1000,993],[431,9,9,964,1000],[636,7,10,1000,993]],116:[[482,8,102,992,918],[517,79,93,980,930],[482,9,105,991,919],[518,86,84,982,925]],117:[[415,7,60,942,940],[570,46,62,993,937],[415,7,60,938,941],[570,46,56,993,935]],118:[[493,77,235,902,937],[508,119,217,930,894],[493,80,241,906,937],[542,183,199,909,793]],119:[[463,152,150,793,909],[498,123,113,889,846],[462,147,150,791,908],[493,122,124,880,860]],120:[[488,0,0,1000,1000],[500,8,3,1000,1000],[488,0,0,1000,1000],[490,11,3,982,1000]],121:[[498,0,8,1000,1000],[496,10,10,1000,1000],[498,0,7,1000,1000],[496,8,9,1000,1000]],122:[[514,83,73,920,1000],[437,74,74,938,1000],[514,83,72,927,1000],[454,83,70,912,1000]],123:[[529,31,28,845,979],[398,27,83,968,976],[538,30,156,973,979],[386,12,19,964,975]],124:[[513,82,15,953,1000],[498,36,24,953,985],[513,82,14,953,1000],[499,34,24,955,986]],125:[[538,16,38,983,1000],[572,143,32,978,989],[538,16,39,977,1000],[573,144,35,978,990]],126:[[500,34,38,907,1000],[553,60,34,979,1000],[500,35,40,906,1000],[555,63,34,978,1000]],127:[[546,49,22,971,1000],[376,17,25,932,1000],[547,53,21,970,1000],[377,20,28,932,1000]],128:[[383,70,158,888,991],[618,82,173,963,1000],[383,70,159,889,991],[617,83,166,961,1000]],129:[[488,18,217,956,980],[588,63,178,986,973],[483,15,212,961,976],[593,49,167,991,977]],130:[[369,50,44,805,934],[643,165,38,972,855],[369,50,44,806,936],[643,155,38,969,854]],131:[[423,3,10,993,1000],[616,0,3,991,990],[423,3,10,993,1000],[616,0,3,991,991]],132:[[475,10,19,979,1000],[510,0,11,985,1000],[475,9,17,980,1000],[511,0,11,985,1000]],133:[[510,4,45,959,1000],[564,111,41,972,1000],[510,4,45,959,1000],[562,95,38,976,1000]],134:[[365,26,34,842,1000],[644,100,27,977,991],[365,25,32,842,1000],[645,104,28,980,993]],135:[[463,0,30,971,998],[530,38,30,990,1000],[463,0,29,972,998],[530,37,28,990,1000]],136:[[493,21,22,955,1000],[469,25,23,993,993],[493,24,19,953,1000],[470,26,22,992,993]],137:[[534,89,90,973,869],[504,79,106,908,863],[533,86,93,972,869],[504,79,106,908,863]],138:[[590,19,0,1000,995],[432,9,0,970,1000],[590,19,0,1000,997],[432,9,0,968,1000]],139:[[529,22,13,977,1000],[430,18,10,942,999],[530,23,13,981,1000],[430,19,9,940,998]],140:[[488,0,5,995,1000],[501,0,10,982,1000],[488,0,6,993,1000],[501,0,10,982,1000]],141:[[490,19,17,990,1000],[488,7,21,980,1000],[490,18,17,989,1000],[488,7,21,980,1000]],142:[[496,187,201,825,779],[449,86,187,780,755],[499,193,187,823,773],[451,86,196,781,751]],143:[[492,9,9,987,1000],[477,12,0,984,991],[493,8,9,988,1000],[477,12,0,984,991]],144:[[550,185,219,871,809],[450,20,207,770,826],[551,194,212,863,808],[450,19,204,774,820]],145:[[530,115,126,923,935],[452,113,154,877,931],[529,115,125,925,941],[444,101,143,863,926]],146:[[480,151,229,833,831],[459,148,267,790,865],[474,153,231,817,833],[457,130,253,806,848]],147:[[490,54,17,996,1000],[588,9,16,985,1000],[490,54,19,995,1000],[588,10,16,985,1000]],148:[[499,92,22,1000,997],[624,0,7,998,1000],[499,92,22,1000,997],[623,0,9,998,1000]],149:[[450,82,14,864,961],[656,31,23,989,970],[450,82,13,867,963],[656,33,21,988,969]],150:[[518,306,7,803,1000],[698,148,2,1000,989],[517,306,6,803,1000],[700,158,3,1000,989]],151:[[587,54,30,1000,959],[565,19,49,967,968],[586,50,29,998,956],[564,19,48,963,968]]};
  function measureSpriteBBox(im,url){
    if(spriteCache[url]&&spriteCache[url]._bbox)return spriteCache[url]._bbox;
    var bbox={x0:0,y0:0,x1:1,y1:1,axis:.5};
    var m=/ultra-sun-ultra-moon\/(back\/)?(shiny\/)?(\d+)\.gif/.exec(url||'');
    if(m&&SPRITE_METRICS[m[3]]){
      var v=SPRITE_METRICS[m[3]][(m[1]?1:0)+(m[2]?2:0)];
      bbox={axis:v[0]/1000,x0:v[1]/1000,y0:v[2]/1000,x1:v[3]/1000,y1:v[4]/1000};
    }else{
      /* Reserva (Showdown/Gen V/render): medir el alfa real a
         tamaño natural, centro de masa incluido. */
      try{
        var c=document.createElement('canvas');
        c.width=im.naturalWidth;c.height=im.naturalHeight;
        var ctx=c.getContext('2d');ctx.drawImage(im,0,0);
        var data=ctx.getImageData(0,0,c.width,c.height).data;
        var minX=c.width,minY=c.height,maxX=-1,maxY=-1,mass=0,mx=0;
        for(var y=0;y<c.height;y++)for(var x=0;x<c.width;x++){
          var a=data[(y*c.width+x)*4+3];
          if(a>16){if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;mass+=a;mx+=a*(x+.5)}
        }
        if(maxX>=0&&mass>0)bbox={x0:minX/c.width,y0:minY/c.height,x1:(maxX+1)/c.width,y1:(maxY+1)/c.height,axis:(mx/mass)/c.width};
      }catch(e){}
    }
    if(spriteCache[url])spriteCache[url]._bbox=bbox;
    return bbox;
  }
  /* ===== LA ESCENA SE MIDE, NO SE ADIVINA =====
     La zona protagonista es el hueco libre real de la ficha: entre el
     panel de identidad y el de datos, bajo el número monumental y
     sobre la navegación anterior/siguiente (en móvil, entre la
     identidad y la hoja de datos). El sprite —y el modelo 3D— se
     encaja entero dentro de esa zona, apoyado en su base, con
     máximo duro: ni hundido tras los controles, ni recortado por
     los paneles, ni exageradamente enorme. El pedestal WebGL se
     coloca desde estas mismas medidas, justo bajo sus pies y a su
     escala, para que sprite y base sean una sola composición. */
  var ST={cx:0,top:0,bottom:0,zoneBottom:0,zoneW:0,zoneH:0,contentW:0,contentH:0};
  /* Posición de un panel dentro de la ficha por offsets: inmune a las
     transformaciones de la animación de entrada, que con
     getBoundingClientRect desplazarían la zona medida y hundirían
     el sprite tras la hoja de datos. */
  function relBox(el){
    var x=0,y=0,w=el.offsetWidth,h=el.offsetHeight;
    while(el&&el!==hv){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}
    return{left:x,top:y,right:x+w,bottom:y+h};
  }
  function layoutStage(){
    var W=hv.clientWidth,H=hv.clientHeight;
    if(!W||!H)return false;
    var mobile=W<=820||(W<=960&&H<=520),left,right,top,bottom;
    if(mobile){
      /* v51: la zona del héroe usa casi todo el ancho (los
         controles ya no son raíles laterales que la estrechen). */
      left=10;right=W-10;
      var tabs=hv.querySelector('.deck-tabs'),mHead=hv.querySelector('.deck-head');
      /* Bajo la identidad y sobre la fila de controles de escena
         que corona la hoja: el hueco libre real. Con la hoja en
         su snap de estudio el héroe se encoge, nunca se recorta
         ni queda tapado por la hoja o los controles. */
      bottom=tabs?relBox(tabs).top-(hv.classList.contains('combat-on')?238:52):H-360; /* v52: en combate el héroe deja sitio al abanico de ataques */
      top=mHead?relBox(mHead).bottom+2:150;
      /* Medidas imposibles (hoja a medio montar, toolbar de
         Safari cambiando el alto): acotar a la pantalla real
         para que modelo y pedestal nunca nazcan hundidos. */
      bottom=clamp(bottom,240,H-120);
      top=clamp(top,90,bottom-130);
      if(bottom-top<130)top=Math.max(90,bottom-130);
    }else{
      /* v43 escritorio: la zona protagonista es el arco libre entre
         identidad y datos. Su techo queda bajo el número que corona
         el arco y su suelo muy por encima del dock: la base real del
         héroe se calcula después según su alto (centro óptico), así
         nunca queda hundido en el borde inferior. */
      var head=hv.querySelector('.deck-head'),panels=hv.querySelector('.deck-panels');
      left=head?relBox(head).right+20:332;
      right=panels?relBox(panels).left-20:W-396;
      if(right-left<340){var mid=(left+right)/2;left=mid-170;right=mid+170}
      top=Math.round(clamp(H*0.175,140,202));
      bottom=Math.round(H-clamp(H*0.165,132,184));
      if(bottom-top<330)top=Math.max(118,bottom-330);
    }
    ST.cx=(left+right)/2;ST.top=top;ST.bottom=bottom;ST.zoneBottom=bottom;
    ST.zoneW=Math.max(120,right-left);ST.zoneH=Math.max(120,bottom-top);
    /* Un solo eje para toda la composición (arco, rayos, iris,
       haz y, vía ST.cx, número/sombra/pedestal/modelo). */
    hv.style.setProperty('--stage-cx',Math.round(ST.cx)+'px');
    if(liveEl){
      liveEl.style.left=ST.cx+'px';liveEl.style.top=top+'px';
      liveEl.style.width=ST.zoneW+'px';liveEl.style.height=ST.zoneH+'px';
      liveEl.style.bottom='auto';
    }
    var wrap=document.getElementById('hab-poke-wrap');
    if(wrap){
      wrap.style.left=ST.cx+'px';wrap.style.top=top+'px';
      wrap.style.width=ST.zoneW+'px';wrap.style.height=ST.zoneH+'px';
    }
    /* Número, anillo de entrada y navegación comparten el eje del
       héroe en escritorio (los paneles no son simétricos); en móvil
       se limpia el estilo en línea y manda su CSS propio. */
    var deskStage=!mobile;
    [ghostEl,hv.querySelector('.hab-ringburst'),hv.querySelector('.hab-nav'),
     document.getElementById('model-status')].forEach(function(el){
      if(el)el.style.left=deskStage?ST.cx+'px':'';
    });
    return true;
  }
  function sizeSprite(){
    if(!layoutStage())return;
    if(!natW||!natH)return;
    /* Normalización por bounding box real del contenido, sin el
       margen transparente del GIF: frontal y trasera encajan en
       la misma caja protagonista —la zona libre medida—, con
       máximo duro de alto y ancho. El tamaño de la especie solo
       modula dentro de la zona (±10%): ninguna sale enorme ni
       diminuta, y la vista trasera mide igual que la frontal. */
    var meters=1.4;
    if(curP&&curP.meta){var mm=parseFloat(String(curP.meta).split('·')[0].replace(',','.'));if(mm>0)meters=mm}
    var factor=clamp(Math.pow(meters/1.4,0.13),0.9,1.03);
    /* Máximo duro v42: aunque la zona libre crezca (hoja en
       vistazo, pantalla alta), el héroe nunca pasa de su caja
       protagonista — ni desproporcionado ni tapando la escena. */
    var mobCap=hv.clientWidth<=820||hv.clientHeight<=520;
    /* v43: en escritorio el héroe domina el arco (hasta 690px de
       ancho y el 86% del alto de la zona) con máximo duro: grande
       y protagonista, sin tapar número ni paneles. */
    var capW=mobCap?Math.min(ST.zoneW,hv.clientWidth*0.96):Math.min(ST.zoneW*0.92,690);
    var capH=mobCap?Math.min(ST.zoneH*(hv.classList.contains('sheet-open')?0.9:1),hv.clientHeight*(hv.classList.contains('sheet-open')?0.36:0.64)):Math.min(ST.zoneH*0.86,hv.clientHeight*0.58);
    var boxW=Math.min(capW,ST.zoneW*factor),boxH=Math.min(capH,ST.zoneH*factor);
    var bb=spriteBBox||{x0:0,y0:0,x1:1,y1:1,axis:.5};
    var axis=(bb.axis==null?.5:bb.axis);
    var contentW=Math.max(1,natW*(bb.x1-bb.x0)),contentH=Math.max(1,natH*(bb.y1-bb.y0));
    /* Ancho que hay que encajar alrededor del eje del cuerpo: la
       cola puede sobresalir más de un lado que el cuerpo del otro,
       y aun así el sprite entero debe caber sin tapar paneles. */
    var fitW=2*Math.max(axis-bb.x0,bb.x1-axis)*natW;
    var rawScale=Math.min(boxH/contentH,boxW/Math.max(1,fitW));
    /* Escala entera en píxeles de dispositivo: cada píxel del GIF
       se pinta con el mismo tamaño (6×6, no 6/7 alternando), que
       es lo que hacía que el sprite se viera «raro» a tamaño
       héroe. En pantallas retina el paso es 1/DPR. Si redondear
       hacia arriba apenas rebasa la caja (≤4%), se prefiere el
       tamaño protagonista; la zona libre real lo absorbe. */
    var dpr=Math.min(window.devicePixelRatio||1,2),step=1/dpr;
    var scale=rawScale;
    if(rawScale>=1.5){
      scale=Math.max(step,Math.floor(rawScale/step)*step);
      var up=scale+step;
      if(up<=rawScale*1.04&&rawScale-scale>step*0.55)scale=up;
    }
    /* Con escala <1,5 (render estático de reserva, más grande que
       la caja) no se redondea: forzar 1× lo sacaría de la escena. */
    var dispW=natW*scale,dispH=natH*scale;
    ST.contentW=contentW*scale;ST.contentH=contentH*scale;
    /* Centrado por centro de masa: el eje del cuerpo cae sobre el
       eje de la escena (base, arco y número), no el centro de la
       caja del archivo con su relleno transparente y su cola. */
    var dx=-(axis-.5)*dispW;
    var dy=(1-bb.y1)*dispH;
    mainImg.style.width=(Math.round(dispW/step)*step)+'px';
    mainImg.style.height=(Math.round(dispH/step)*step)+'px';
    /* Desplazamientos en la rejilla de píxel de dispositivo: un
       desplazamiento fraccionario re-muestrea el sprite. */
    mainImg.style.transform='translate('+(Math.round(dx/step)*step)+'px,'+(Math.round(dy/step)*step)+'px)';
    if(true){
      /* Centro óptico (también móvil v51): la base se coloca para que el cuerpo del
         Pokémon presida el arco, no para que caiga al fondo de la
         zona. Especies bajas y anchas suben con su claro de suelo;
         las altas apoyan en el suelo del arco. */
      var opticalY=ST.top+ST.zoneH*0.50;
      ST.bottom=Math.round(clamp(opticalY+ST.contentH/2,ST.top+ST.contentH+10,ST.zoneBottom));
      if(liveEl)liveEl.style.height=(ST.bottom-ST.top)+'px';
      var wrap2=document.getElementById('hab-poke-wrap');
      if(wrap2)wrap2.style.height=(ST.bottom-ST.top)+'px';
    }
    var shadow=hv.querySelector('.hab-shadow');
    if(shadow){
      shadow.style.left=ST.cx+'px';
      shadow.style.top=(ST.bottom-(mobCap?14:16))+'px';
      shadow.style.bottom='auto';
      shadow.style.width=Math.round(mobCap
        ?Math.min(ST.zoneW,Math.max(180,ST.contentW*0.84))
        :clamp(ST.contentW*0.90,240,560))+'px';
    }
  }
  var spriteCache={};
  function preloadSprite(url){
    if(!spriteCache[url]){var im=new Image();im.crossOrigin='anonymous';im.decoding='async';im.src=url;spriteCache[url]=im}
    return spriteCache[url];
  }
  function spriteUrls(p,shiny,back){
    var urls=[usumUrl(p,shiny,back),showdownUrl(p,shiny,back),genvUrl(p,shiny,back)];
    if(shiny)urls.push(usumUrl(p,false,back),showdownUrl(p,false,back));
    if(back)urls.push(usumUrl(p,shiny,false),showdownUrl(p,shiny,false));
    urls.push(back?svBackUrl(p,shiny):homeUrl(p,shiny));
    urls.push(SPR+'versions/generation-v/black-white/'+(back?'back/':'')+p.id+'.png');
    urls.push(SPR+p.id+'.png');
    if(p.img)urls.push(p.img);
    var seen={},uniq=[];
    urls.forEach(function(u){if(!seen[u]){seen[u]=1;uniq.push(u)}});
    return uniq;
  }
  function loadSprite(p,opts){
    var seq=++loadSeq;
    var shiny=!!window.shinyOn;
    var appear=!opts||opts.appear!==false;
    var uniq=spriteUrls(p,shiny,backView);
    var tried=0;
    function apply(url,im){
      if(seq!==loadSeq)return;
      natW=im.naturalWidth;natH=im.naturalHeight;spriteBBox=measureSpriteBBox(im,url);
      /* Tamaño y centrado ANTES de asignar el src y revelar: el
         primer fotograma visible ya está en su sitio, sin salto
         de centrado ni un frame con la caja de la especie anterior. */
      sizeSprite();
      mainImg.src=url;
      if(!modelVisible&&!captureHide)mainImg.style.visibility='visible';
      mainImg.alt=p.name+(shiny?' shiny':'')+(backView?' de espaldas':'')+' en su hábitat';
      if(appear)appearStart=performance.now();
      var warm=function(){preloadSprite(usumUrl(p,shiny,!backView));preloadSprite(usumUrl(p,!shiny,backView));if(p.id>1)preloadSprite(usumUrl({id:p.id-1},shiny,false));if(p.id<151)preloadSprite(usumUrl({id:p.id+1},shiny,false))};
      if(window.requestIdleCallback)requestIdleCallback(warm,{timeout:4000});else setTimeout(warm,1500);
    }
    function next(){
      if(seq!==loadSeq)return;
      if(tried>=uniq.length){if(mainImg&&!modelVisible&&!captureHide)mainImg.style.visibility='visible';return}
      var url=uniq[tried++];
      var im=preloadSprite(url);
      if(im.complete&&im.naturalWidth){apply(url,im);return}
      if(im.complete&&!im.naturalWidth){next();return}
      im.onload=function(){apply(url,im)};
      im.onerror=function(){if(seq===loadSeq)next()};
    }
    if(liveEl)liveEl.classList.toggle('shiny',shiny);
    /* Mientras el GIF llega, el héroe no se pinta con la posición
       de la especie anterior: se revela ya centrado en apply().
       Si está precargado, apply es síncrono y no hay parpadeo. */
    if(mainImg&&!modelVisible)mainImg.style.visibility='hidden';
    next();
  }

  /* ================= MODELO 3D DE POKÉMON GO =================
     Los modelos de Pokémon GO (PokeMiners/pogo_assets) para las
     151 especies, convertidos a GLB local con sus texturas y
     su idle del juego; el shiny 3D usa las texturas shiny GO
     de los bundles oficiales de Niantic sobre la misma malla
     (ver SHINY_MODELS). El modelo se
     normaliza por su caja medida, orbita 360° al arrastrar y
     reproduce su animación idle si el GLB la trae. Detalle de
     la conversión junto a modelUrl. */
  /* Estado visible de la carga: texto + barra de progreso +
     acción (reintentar / ver modelo normal) cuando hace falta.
     El botón nunca «no hace nada» en silencio. */
  function modelStatus(msg,opts){
    opts=opts||{};
    var el=document.getElementById('model-status');if(!el)return;
    clearTimeout(modelStatusTimer);
    el.innerHTML='';
    el.classList.toggle('has-action',!!opts.action);
    if(!msg){el.hidden=true;return}
    el.hidden=false;
    var line=document.createElement('span');line.className='model-status-line';line.textContent=msg;el.appendChild(line);
    if(opts.progress!=null){
      var bar=document.createElement('span');bar.className='model-status-bar';bar.setAttribute('aria-hidden','true');
      var fill=document.createElement('i');fill.style.width=Math.round(clamp(opts.progress,0,1)*100)+'%';
      bar.appendChild(fill);el.appendChild(bar);
    }
    if(opts.action){
      var btn=document.createElement('button');btn.type='button';btn.textContent=opts.action;
      btn.addEventListener('click',function(){if(opts.onAction)opts.onAction()});
      el.appendChild(btn);
    }
    if(opts.hideAfter)modelStatusTimer=setTimeout(function(){if(!modelLoading)modelStatus('')},opts.hideAfter);
  }
  /* Placeholder breve y diseñado (ver .model-loading): solo si la
     carga supera ~140 ms; con el modelo en caché ni aparece. */
  var modelLoadingTimer=0;
  function showModelLoading(p,progress){
    var el=document.getElementById('model-loading');if(!el)return;
    var name=document.getElementById('model-loading-name');
    if(name)name.textContent=p.name;
    var fill=document.getElementById('model-loading-fill');
    if(fill)fill.style.width=Math.round(clamp(progress==null?0.04:progress,0.04,1)*100)+'%';
    if(el.hidden){
      clearTimeout(modelLoadingTimer);
      modelLoadingTimer=setTimeout(function(){
        if(modelLoading)el.hidden=false;
      },140);
    }
  }
  function hideModelLoading(){
    clearTimeout(modelLoadingTimer);
    var el=document.getElementById('model-loading');
    if(el)el.hidden=true;
  }
  function abortModelFetch(reason){
    if(modelAbort){modelAbort._reason=reason||'cancel';try{modelAbort.abort()}catch(e){}modelAbort=null}
  }
  function hideModel(){
    abortModelFetch('cancel');
    modelVisible=false;modelLoading=false;modelForceRegular=false;modelSeq++;
    if(modelObj&&modelGroup)modelGroup.remove(modelObj);
    modelObj=null;modelMixer=null;modelAction=null;modelKeyApplied='';
    if(mainImg)mainImg.style.visibility='hidden';
    hideModelLoading();
    modelStatus('');
    animLabel();
  }
  function disposeModelEntry(entry){
    if(!entry||!entry.root)return;
    entry.root.traverse(function(o){
      if(o.geometry)o.geometry.dispose();
      if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){
        ['map','normalMap','roughnessMap','metalnessMap','emissiveMap','aoMap'].forEach(function(k){if(m[k])m[k].dispose()});
        m.dispose();
      })}
    });
  }
  /* Encuadre según el ángulo de órbita. Auditoría visual de las
     151 especies (hojas de contacto): el fallo de Nidoking era
     este — de frente encajaba, pero al girar a perfil su
     profundidad (la cola, 2,5× su alto) se convertía en ancho de
     pantalla sin que nadie reencuadrara: modelo enorme, fuera
     del pedestal y descentrado. Ahora el ancho efectivo mezcla
     ancho y profundidad según el giro y la escala se ajusta en
     continuo al orbitar, como en el visor de Pokémon GO. De
     frente, la profundidad ya no encoge al héroe (Gyarados,
     Dewgong, Mewtwo salían pequeños por su cola), y el ancho
     usa todo el hueco libre entre paneles, no un tope de 600 px
     que dejaba diminutos a los de gran envergadura (aves,
     Moltres, Geodude, hojas de Exeggutor). */
  function modelFrame(yaw){
    if(!modelSize)return null;
    if(!ST.zoneH)layoutStage();
    var wpp=8.54/Math.max(1,hv.clientHeight);
    var meters=1.4;
    if(curP&&curP.meta){var mm=parseFloat(String(curP.meta).split('·')[0].replace(',','.'));if(mm>0)meters=mm}
    var factor=clamp(Math.pow(meters/1.4,0.13),0.9,1.03);
    var desk=hv.clientWidth>820&&hv.clientHeight>520;
    var boxH=(desk?Math.min(ST.zoneH*0.92,hv.clientHeight*0.64):ST.zoneH)*wpp*factor;
    var boxW=(desk?ST.zoneW*0.98:ST.zoneW)*wpp*factor;
    var fitW=modelFitW||modelSize.x,fitD=modelFitD||modelSize.z;
    /* Encuadre por el cuerpo, no por la envergadura: en
       escritorio la especie inscrita puede declarar
       frameWidthDesk para que las alas de ciclo (Pidgeot) no
       encogan al héroe hasta hacerlo ilegible; las puntas
       pueden asomar del hueco entre paneles sin salirse de
       pantalla. En móvil manda el ancho real: nada se corta. */
    var frameCfg=modelCfg(curP);
    if(desk&&frameCfg&&frameCfg.frameWidthDesk)fitW*=frameCfg.frameWidthDesk;
    /* En móvil la misma idea con frameWidth: sin él la
       envergadura de ciclo encogía a Pidgeotto/Pidgeot hasta
       hacerlos ilegibles y hundirlos tras la placa, mientras
       en escritorio el héroe ya estaba corregido. */
    if(!desk&&frameCfg&&frameCfg.frameWidth)fitW*=frameCfg.frameWidth;
    /* Cola trasera larga (#130 Gyarados, #150 Mewtwo, #151
       Mew): la profundidad de la caja es la cola alejándose,
       no ancho de escena; contarla entera encogía al héroe y
       la compensación de centro lo sacaba de la placa. La
       especie declara frameDepthDesk/frameDepth para encuadrar
       por el cuerpo; en perfil la escala sigue reencuadrando
       en continuo con el giro. */
    if(desk&&frameCfg&&frameCfg.frameDepthDesk)fitD*=frameCfg.frameDepthDesk;
    if(!desk&&frameCfg&&frameCfg.frameDepth)fitD*=frameCfg.frameDepth;
    var c=Math.abs(Math.cos(yaw)),s=Math.abs(Math.sin(yaw));
    var effW=fitW*c+fitD*s,effD=fitD*c+fitW*s;
    var scale=Math.min(boxH/Math.max(.001,modelSize.y),boxW/Math.max(.001,effW));
    /* Perspectiva: lo que se acerca a la cámara se magnifica;
       sin este término, en perfil la cabeza se salía del encuadre. */
    var front=effD*scale/2;
    if(front>0.4)scale*=8.2/(8.2+front*0.55);
    /* Escala de presentación del pipeline (ver MODEL_PIPELINE):
       la especie inscrita puede presentarse un poco más pequeña
       que el encuadre máximo para reposar dentro de la placa sin
       que la parte baja se meta en ella. Sin entrada, 1. */
    var cfg=modelCfg(curP);
    if(cfg&&cfg.presentScale)scale*=cfg.presentScale;
    if(desk&&cfg&&cfg.presentScaleDesk)scale*=cfg.presentScaleDesk/cfg.presentScale;
    if(!desk&&cfg&&cfg.presentScaleMob)scale*=cfg.presentScaleMob/cfg.presentScale;
    return {scale:scale,effW:effW,wpp:wpp};
  }
  function resizeModel(){
    if(!modelObj||!modelSize)return;
    var fr=modelFrame(modelYaw);if(!fr)return;
    modelBaseScale=fr.scale;
    if(!modelScaleCur)modelScaleCur=fr.scale;
    ST.contentW=Math.min(ST.zoneW,fr.effW*fr.scale/fr.wpp);
    ST.contentH=Math.min(ST.zoneH,modelSize.y*fr.scale/fr.wpp);
    var desk=hv.clientWidth>820&&hv.clientHeight>520;
    if(desk){
      /* Centro óptico algo más bajo que el del sprite: las
         especies altas (Ekans, Dragonair) escondían la cabeza
         tras el número grande. */
      var opticalY=ST.top+ST.zoneH*0.54;
      ST.bottom=Math.round(clamp(opticalY+ST.contentH/2,ST.top+ST.contentH+10,ST.zoneBottom||ST.bottom));
      var shadow=hv.querySelector('.hab-shadow');
      if(shadow){shadow.style.left=ST.cx+'px';shadow.style.top=(ST.bottom-16)+'px';shadow.style.bottom='auto';
        shadow.style.width=Math.round(clamp(ST.contentW*0.90,240,560))+'px'}
    }
  }
  function chooseModelClip(clips){
    if(!clips||!clips.length)return null;
    var prefs=[/battlewait/i,/defaultwait/i,/defaultidle/i,/\bidle\b/i,/wait/i,/stand/i];
    for(var i=0;i<prefs.length;i++){
      for(var j=0;j<clips.length;j++)if(prefs[i].test(clips[j].name||''))return clips[j];
    }
    return clips[0];
  }
  function applyModel(entry,p,seq,opts){
    opts=opts||{};
    if(seq!==modelSeq||!curP||curP.id!==p.id)return;
    ensure();
    if(!scene||!modelGroup){fallbackModel(p,'WebGL no disponible en este navegador');return}
    if(modelObj&&modelGroup)modelGroup.remove(modelObj);
    modelObj=entry.root;modelSize=entry.size;modelFitW=entry.fitW||0;modelFitD=entry.fitD||0;
    modelBox={dx:entry.dx||0,dz:entry.dz||0};
    modelGroup.add(modelObj);
    modelMixer=entry.mixer||null;modelAction=entry.action||null;modelSway=entry.sway||null;modelLife=!!entry.life;
    if(modelAction){modelAction.reset();modelAction.play()}
    /* Si la vista trasera se pidió mientras cargaba, el modelo
       nace ya girado: nunca entra de frente contra lo pedido. */
    if(backView&&Math.cos(modelTargetYaw)>0){modelYaw=Math.PI+modelYawFor(p);modelTargetYaw=Math.PI+modelYawFor(p)}
    if(!backView&&Math.cos(modelTargetYaw)<0){modelYaw=modelYawFor(p);modelTargetYaw=modelYawFor(p)}
    resizeModel();
    modelVisible=true;modelLoading=false;modelKeyApplied=entry.key||'';
    if(mainImg)mainImg.style.visibility='hidden';
    if(opts.appear)appearStart=performance.now();
    var shinyNow=!!window.shinyOn&&!modelForceRegular;
    hideModelLoading();
    modelStatus(shinyNow?p.name+' shiny · arrastra para orbitarlo'
      :'Modelo 3D de '+p.name+' · arrastra para orbitarlo',{hideAfter:2200});
    animLabel();
    burst=shinyNow?2.2:1.5;
    if(shinyNow&&!reduced){
      /* Destello shiny como en los juegos, sobre el modelo. */
      var hc={x:ST.cx,y:ST.bottom-(ST.contentH||ST.zoneH*0.7)/2};
      for(var si=0;si<7;si++){
        var ang=(si/7)*Math.PI*2;
        popFx('shine',hc.x+Math.cos(ang)*(ST.contentW||220)*0.42,hc.y+Math.sin(ang)*(ST.contentH||300)*0.36,54+si*7,ang,'screen',760);
      }
    }
    preloadNeighbors(p);
  }
  /* Vecinas y variante contraria precargadas YA PARSEADAS en
     segundo plano (antes solo bytes en caché HTTP: al navegar
     aún había que parsear y se veía la espera). Anterior,
     siguiente y shiny/normal entran al instante, sin placeholder
     ni sprite intermedio. Secuencial y en idle para no competir
     con el modelo en pantalla. */
  function preloadNeighbors(p){
    try{
      if(typeof THREE==='undefined'||!THREE.GLTFLoader)return;
      /* En móvil no parsear 3 modelos extra: memoria y contexto
         WebGL de Safari primero; la navegación carga bajo demanda. */
      if(window.innerWidth<=820||window.matchMedia('(pointer:coarse)').matches)return;
      if(navigator.connection&&navigator.connection.saveData)return;
      var jobs=[];
      var shinyNow=!!window.shinyOn&&!modelForceRegular;
      if(p.id<151)jobs.push({id:p.id+1,shiny:shinyNow});
      if(p.id>1)jobs.push({id:p.id-1,shiny:shinyNow});
      jobs.push({id:p.id,shiny:!shinyNow});
      var run=function(){
        var chain=Promise.resolve();
        jobs.forEach(function(j){
          chain=chain.then(function(){
            if(modelLoading)return;
            return getModelEntry({id:j.id,name:''},j.shiny,null,1).catch(function(){});
          });
        });
      };
      if(window.requestIdleCallback)requestIdleCallback(run,{timeout:2500});else setTimeout(run,700);
    }catch(e){}
  }
  function fallbackModel(p,reason,opts){
    opts=opts||{};
    abortModelFetch('cancel');
    modelVisible=false;modelLoading=false;modelForceRegular=false;animLabel();
    if(modelObj&&modelGroup)modelGroup.remove(modelObj);
    modelObj=null;modelKeyApplied='';
    if(mainImg)mainImg.style.visibility='visible';
    hideModelLoading();
    loadSprite(p,{appear:false});
    modelStatus(reason,{
      action:opts.action||'Reintentar 3D',
      onAction:opts.onAction||function(){animLabel();loadModel(p,{appear:true})},
      hideAfter:opts.hideAfter||12000
    });
  }
  /* Carga local con progreso real y fallo rápido: 25 s en total
     y 8 s sin recibir datos. El GLB GO optimizado pesa ~200 KB
     y entra de sobra; si algo se atasca, se detecta en segundos
     y se ofrece reintento, no se espera un minuto. Con seq null
     es precarga de vecinas: sin pintar progreso ni abortar la
     carga en pantalla. */
  function fetchModelBytes(url,p,seq,attempt){
    return new Promise(function(resolve,reject){
      var ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
      if(seq!=null)modelAbort=ctrl;
      var started=performance.now(),lastPaint=0,received=0,total=0;
      var totalTimer=setTimeout(function(){if(ctrl){ctrl._reason='total';ctrl.abort()}},25000);
      var stallTimer=null;
      function armStall(){
        clearTimeout(stallTimer);
        stallTimer=setTimeout(function(){if(ctrl){ctrl._reason='stall';ctrl.abort()}},8000);
      }
      function done(fn,val){clearTimeout(totalTimer);clearTimeout(stallTimer);if(modelAbort===ctrl)modelAbort=null;fn(val)}
      function paint(force){
        var now=performance.now();
        if(!force&&now-lastPaint<120)return;
        lastPaint=now;
        if(seq==null||seq!==modelSeq)return;
        showModelLoading(p,total>0?received/total:0.04);
      }
      armStall();paint(true);
      fetch(url,{signal:ctrl?ctrl.signal:undefined,cache:attempt>1?'reload':'default',
        priority:seq!=null?'high':'low'}).then(function(res){
        if(!res.ok)throw new Error('HTTP '+res.status);
        total=parseInt(res.headers.get('content-length')||'0',10)||0;
        if(!res.body||!res.body.getReader)return res.arrayBuffer();
        var reader=res.body.getReader(),chunks=[];
        function pump(){
          return reader.read().then(function(r){
            if(r.done){
              var out=new Uint8Array(received),off=0;
              chunks.forEach(function(c){out.set(c,off);off+=c.length});
              return out.buffer;
            }
            chunks.push(r.value);received+=r.value.length;armStall();paint(false);
            return pump();
          });
        }
        return pump();
      }).then(function(buf){
        if(seq!=null&&seq!==modelSeq){done(reject,new Error('cancel'));return}
        paint(true);
        done(resolve,buf);
      }).catch(function(err){
        var reason=ctrl&&ctrl._reason;
        if(reason==='stall')done(reject,new Error('La carga se quedó sin datos durante 8 s'));
        else if(reason==='total')done(reject,new Error('La carga superó los 25 s'));
        else if(reason==='cancel'||(seq!=null&&seq!==modelSeq))done(reject,new Error('cancel'));
        else done(reject,err);
      });
    });
  }
  /* Parseo directo, sin Draco ni worker: los GLB GO del
     artefacto van optimizados (texturas WebP embebidas, pesos y
     normales cuantizados, ~200 KB por especie), así que
     GLTFLoader los interpreta en el hilo principal en
     milisegundos. Si algo falla, falla rápido (12 s) y se cae al
     sprite animado con reintento visible, nunca colgado. */
  function parseModelBytes(buf,p,seq,url){
    return new Promise(function(resolve,reject){
      var loader=new THREE.GLTFLoader();
      var settled=false;
      var timer=setTimeout(function(){
        if(settled)return;settled=true;
        reject(new Error('La preparación del modelo tardó demasiado'));
      },12000);
      if(seq!=null&&seq===modelSeq)showModelLoading(p,1);
      try{
        loader.parse(buf,url?url.slice(0,url.lastIndexOf('/')+1):'',function(gltf){
          if(settled)return;settled=true;clearTimeout(timer);
          if(seq!=null&&seq!==modelSeq){reject(new Error('cancel'));return}
          try{
            var inner=gltf.scene;
            /* Un modelo sin colores no está cargado: si la fuente
               declara texturas y ninguna llegó, se falla rápido y
               se reintenta, en vez de mostrar la silueta blanca. */
            var expectedTex=0,loadedTex=0;
            try{
              (gltf.parser.json.materials||[]).forEach(function(m){
                if(m.pbrMetallicRoughness&&m.pbrMetallicRoughness.baseColorTexture)expectedTex++;
              });
            }catch(e){}
            /* Fracción de píxeles casi transparentes de una textura,
               medida sobre la imagen real: distingue la calcomanía
               de cara/ojos (alfa ~0 salvo ojos y boca) de la textura
               de cuerpo (alfa 255 o máscara del shader GO). */
            function texAlphaFrac(map){
              if(!map||!map.image)return 0;
              if(map.userData._alphaFrac!=null)return map.userData._alphaFrac;
              var frac=0;
              try{
                var c=document.createElement('canvas');c.width=c.height=48;
                var x=c.getContext('2d');x.drawImage(map.image,0,0,48,48);
                var d=x.getImageData(0,0,48,48).data,low=0;
                for(var i=3;i<d.length;i+=4)if(d[i]<128)low++;
                frac=low/(d.length/4);
              }catch(e){}
              map.userData._alphaFrac=frac;
              return frac;
            }
            /* LA CARA NO SE TOCA: transform de fuente, tal cual
               viene en el GLB de GO. Causa raíz probada del ojo
               «sin geometría» (auditoría uno por uno, órbita
               completa): la calcomanía de ojos/boca NO es una
               cáscara separada del cuerpo; en 116 de las 139
               primitivas de cara del catálogo sus vértices
               coinciden con la superficie del cuerpo (distancia
               mediana 0) o distan menos del 1,4% de la altura.
               La versión anterior hundía esa primitiva un 1,4%
               de la altura a lo largo de su normal y la pintaba
               solo por la cara frontal: el parche quedaba DENTRO
               de la cabeza, el cuerpo lo ocluía y al orbitar a
               perfil/espalda solo asomaba un fragmento rebanado
               en el borde de la silueta (Gengar, Vileplume,
               Diglett, Dugtrio, Meowth, Alakazam); de frente el
               ojo se encogía y se desplazaba. Revertido: ni
               hundido, ni encogido, ni recorte de reverso. La
               máscara flotante que se quiso arreglar hundiendo
               era otro fallo (material transparente sin escribir
               depth: el ojo lejano se veía a través de la
               cabeza); con material opaco y depthTest, el ojo
               lejano lo ocluye la propia cabeza, como en GO. */
            var decalMatCache={};
            /* PIPELINE, paso cara: componer el atlas de expresiones
               sobre el color de piel de la variante en el espacio
               de textura, como hace el shader de GO. Probado en
               #001 Bulbasaur y aprobado por Nacho: su atlas Eye1
               (256×512) trae varias expresiones; las UV de la
               primitiva FaceGO (u 0,037–0,472, v −0,975…−0,769,
               con wrap) caen en la fila superior, la expresión
               neutra — la región UV no se toca, se verifica. El
               alfa marca solo los ojos: el fondo es alfa 0 pero su
               RGB no es limpio, lleva el contorno verde oscuro
               dentado que se veía al pintar el parche opaco tal
               cual. Y recortar con alphaTest abría un hueco,
               porque el parche es un trozo de la superficie de la
               cabeza, no una calcomanía sobre una cabeza completa.
               La composición píxel a píxel (piel donde alfa=0, ojo
               donde alfa=1, mezcla suave en el borde) deja el
               parche opaco e iluminado como el cuerpo, sin borde
               verde y sin hueco; la boca, que vive en la geometría
               del cuerpo bajo el parche, no se toca aquí.
               Filtrado lineal con mipmaps y anisotropía: el ojo se
               lee suave a tamaño final, no a bloques. El color de
               piel sale del registro MODEL_PIPELINE, medido en la
               textura de cuerpo de cada variante (regular y
               shiny por separado, nunca un tinte calculado). */
            function composeFaceAtlas(map,url,faceCfg){
              if(!map||!map.image||!faceCfg)return map;
              if(map.userData._faceAtlas)return map.userData._faceAtlas;
              try{
                var img=map.image;
                var w=img.width||img.naturalWidth,h=img.height||img.naturalHeight;
                if(!w||!h)return map;
                var shinyVar=!!(url&&url.indexOf('/shiny/')>=0);
                var skin=shinyVar?faceCfg.skinShiny:faceCfg.skinRegular;
                /* Doble piel en un atlas (#080 Slowbro): la cara
                   de la cabeza muestrea u<0,25 y la del Shellder
                   de la cola u>0,50, sobre la concha gris/dorada.
                   Componer todo sobre la piel rosa pintaba una
                   banda rosa sobre la concha; cada región UV se
                   compone sobre su piel medida. */
                var split=faceCfg.skinSplit||null;
                var splitSkin=split?(shinyVar?split.skinShiny:split.skinRegular):null;
                var splitX=split&&split.uMin!=null?Math.floor(split.uMin*w):w+1;
                /* #101 Electrode parte por fila: ojos sobre la
                   mitad blanca (v<0,5 del atlas) y boca sobre la
                   roja/azul (v>=0,5). */
                var splitY=split&&split.vMin!=null?Math.floor(split.vMin*h):h+1;
                var c=document.createElement('canvas');c.width=w;c.height=h;
                var x=c.getContext('2d');x.drawImage(img,0,0,w,h);
                var data=x.getImageData(0,0,w,h),d=data.data;
                for(var py=0;py<h;py++)for(var px=0;px<w;px++){
                  var i=(py*w+px)*4;
                  var sk=((px>=splitX||py>=splitY)&&splitSkin)?splitSkin:skin;
                  var a=d[i+3]/255;
                  d[i]=sk[0]+(d[i]-sk[0])*a;
                  d[i+1]=sk[1]+(d[i+1]-sk[1])*a;
                  d[i+2]=sk[2]+(d[i+2]-sk[2])*a;
                  d[i+3]=255;
                }
                x.putImageData(data,0,0);
                var tex=new THREE.CanvasTexture(c);
                tex.wrapS=THREE.RepeatWrapping;
                tex.wrapT=THREE.RepeatWrapping;
                tex.flipY=map.flipY;
                tex.magFilter=THREE.LinearFilter;
                tex.minFilter=THREE.LinearMipmapLinearFilter;
                tex.generateMipmaps=true;
                tex.anisotropy=8;
                if(THREE.sRGBEncoding)tex.encoding=THREE.sRGBEncoding;
                tex.needsUpdate=true;
                map.userData._faceAtlas=tex;
                return tex;
              }catch(e){return map}
            }
            /* PIPELINE, paso costura: solo si la boca es una
               costura real de la geometría que la luz de la ficha
               lava. En #001 Bulbasaur es la unión entre la cabeza
               y la mandíbula inferior (el interior malva vive en
               la geometría, tras los labios) y no se leía. Se
               refuerza esa costura, y solo esa, en la textura del
               cuerpo: la polilínea del registro sigue las UV
               medidas de los vértices del labio en el atlas
               BodyAll1 (1024×512); ningún otro vértice del modelo
               muestrea esa región, y el lado espejado comparte UV,
               así que la línea sale en ambas comisuras y se cierra
               en el centro. Sin costura medida, no se pinta nada:
               nunca se inventa una boca. */
            function reinforceBodySeam(map,seamCfg){
              if(!map||!map.image||!seamCfg)return map;
              if(map.userData._bodySeam)return map.userData._bodySeam;
              try{
                var img=map.image;
                var w=img.width||img.naturalWidth,h=img.height||img.naturalHeight;
                if(!w||!h)return map;
                var c=document.createElement('canvas');c.width=w;c.height=h;
                var x=c.getContext('2d');x.drawImage(img,0,0,w,h);
                var pts=seamCfg.pts,aw=seamCfg.atlas[0],ah=seamCfg.atlas[1];
                x.lineCap='round';x.lineJoin='round';
                seamCfg.passes.forEach(function(pass){
                  x.beginPath();
                  pts.forEach(function(pt,i){
                    var px=pt[0]*w/aw,py=pt[1]*h/ah;
                    if(i===0)x.moveTo(px,py);else x.lineTo(px,py);
                  });
                  x.lineWidth=pass[0]*w/aw;
                  x.strokeStyle=pass[1];
                  x.stroke();
                });
                var tex=new THREE.CanvasTexture(c);
                tex.wrapS=map.wrapS;tex.wrapT=map.wrapT;
                tex.flipY=map.flipY;
                tex.magFilter=THREE.LinearFilter;
                tex.minFilter=THREE.LinearMipmapLinearFilter;
                tex.generateMipmaps=true;
                tex.anisotropy=8;
                if(THREE.sRGBEncoding)tex.encoding=THREE.sRGBEncoding;
                tex.needsUpdate=true;
                map.userData._bodySeam=tex;
                return tex;
              }catch(e){return map}
            }
            /* LA CALCOMANÍA SE LEVANTA, NO SE HUNDE. Revisión uno
               por uno en la ficha real (entrada frontal 3/4 y
               órbita a perfil/espalda): de frente la cara se lee
               entera, pero al orbitar el parche coplanar con la
               cabeza se rebanaba contra la silueta —Mew, Meowth y
               Psyduck de perfil con el ojo truncado, Vileplume y
               Diglett de espaldas con un fragmento asomando—.
               Los triángulos del parche cortan la superficie
               curva de la cabeza entre vértice y vértice, y con el
               idle el parche (rígido al hueso de la cabeza) se
               hunde en el cuerpo (pesos suaves). En GO el shader
               de la calcomanía lleva sesgo de profundidad; aquí
               el equivalente geométrico es levantar cada vértice
               del parche a lo largo de su normal un 0,6% de la
               altura del modelo: el ojo queda entero en toda la
               órbita y el borde del parche no se ve porque el
               alphaTest solo deja pintar ojos y boca. Hundir era
               el error contrario (ver causa raíz arriba); levantar
               un pelo es lo que hace el juego. */
            var bindMinY=Infinity,bindMaxY=-Infinity;
            inner.traverse(function(o){
              if(o.isMesh&&o.geometry&&o.geometry.attributes.position){
                var pa=o.geometry.attributes.position;
                var stride=Math.max(1,Math.floor(pa.count/800));
                for(var vi=0;vi<pa.count;vi+=stride){
                  var y=pa.getY(vi);
                  if(y<bindMinY)bindMinY=y;
                  if(y>bindMaxY)bindMaxY=y;
                }
              }
            });
            var liftCfg=modelCfg(p);
            var decalLift=(isFinite(bindMaxY-bindMinY)?(bindMaxY-bindMinY):0)
              *((liftCfg&&liftCfg.decalLiftFactor)||0.006);
            function liftDecal(o){
              var g=o.geometry;
              if(!g||g.userData._decalLift||!decalLift)return;
              var pos=g.attributes.position,nor=g.attributes.normal;
              if(!pos||!nor)return;
              g.userData._decalLift=true;
              for(var vi=0;vi<pos.count;vi++){
                var nx=nor.getX(vi),ny=nor.getY(vi),nz=nor.getZ(vi);
                var nl=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
                pos.setXYZ(vi,
                  pos.getX(vi)+nx/nl*decalLift,
                  pos.getY(vi)+ny/nl*decalLift,
                  pos.getZ(vi)+nz/nl*decalLift);
              }
              pos.needsUpdate=true;
              g.boundingBox=null;g.boundingSphere=null;
            }
            /* PIPELINE, forma duplicada (#044 Gloom, #045
               Vileplume): el GLB trae las dos formas de GO
               (_00/_01, diferencia de manchas de pétalo) como
               dos mallas solapadas de igual caja, vértices y
               esqueleto. Pintadas ambas, se pelean en
               z-fighting sobre la misma superficie. La
               especie inscrita con dropDuplicateForm conserva
               la primera forma y oculta las mallas repetidas
               (mismo número de vértices y misma caja). */
            var dupCfg=modelCfg(p);
            if(dupCfg&&dupCfg.dropDuplicateForm){
              var seenForm={};
              inner.traverse(function(o){
                if(!o.isMesh||!o.geometry||!o.geometry.attributes.position)return;
                o.geometry.computeBoundingBox();
                var bb=o.geometry.boundingBox;
                var key=o.geometry.attributes.position.count+'|'
                  +[bb.min.x,bb.min.y,bb.min.z,bb.max.x,bb.max.y,bb.max.z]
                    .map(function(v){return v.toFixed(5)}).join(',');
                if(seenForm[key])o.visible=false;else seenForm[key]=1;
              });
            }
            inner.traverse(function(o){
              if(o.isMesh)(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){
                if(m&&m.map&&m.map.image)loadedTex++;
              });
              if(o.isMesh){o.frustumCulled=false;
                (Array.isArray(o.material)?o.material:[o.material]).forEach(function(m,mi){
                  if(!m)return;
                  /* Los modelos GO no traen contorno inverted-hull:
                     todo a doble cara (alas, aletas, hojas). Un
                     material negro sin textura es pupila (Venonat),
                     no contorno: no se le da la vuelta. */
                  m.side=THREE.DoubleSide;
                  /* OPACO DE VERDAD, también en el píxel final.
                     transparent=false no basta: el canvas es alfa y
                     el fragmento escribe diffuseColor.a, que es el
                     alfa de la textura GO (máscara del shader del
                     juego: 0 en la calcomanía de cara, parcial en
                     cuerpos como Gyarados o Caterpie). Al componer
                     la página, ese alfa<1 dejaba ver el hábitat a
                     través del Pokémon: translúcido pese a los
                     flags. Por eso todo material que no es llama
                     fuerza gl_FragColor.a=1 en el shader, y la
                     calcomanía de cara/ojos (textura casi toda con
                     alfa 0) se recorta con alphaTest para que solo
                     pinte ojos y boca sobre el cuerpo sólido.
                     Solo la llama (fire/flame) conserva su mezcla,
                     y aun así casi sólida y sin escribir depth. */
                  var isFlame=/fire|flame/i.test(m.name||'');
                  /* Gas de Gastly: su cáscara «Eye» es la nube de gas
                     que en GO es translúcida morada; forzada opaca
                     era una bola negra que tapaba la cara. Es la
                     única translucidez deliberada del catálogo. */
                  var isGas=p.id===92&&/^eye$/i.test(m.name||'');
                  if(isGas){
                    m.transparent=true;m.opacity=0.55;m.depthWrite=false;m.depthTest=true;
                    if(m.color)m.color.setHex(0xE9D5FF);
                    if(m.emissive){m.emissive.setHex(0x7C3AED);m.emissiveIntensity=0.72}
                  }else if(isFlame&&(modelCfg(p)||{}).flameReal){
                    /* Llama real (#146 Moltres, referencia foto
                       GO de Nacho): alas, cresta y cola son
                       fuego dentado amarillo→naranja→rojo con
                       lenguas que lamen, no un degradado plano
                       sobre la silueta (puerta de Nacho dos
                       veces: alas amarillas planas y después
                       degradado sin fuego). Las cáscaras
                       FireSten/FireCore de fuente ya envuelven
                       ala, cresta y cola más allá del cuerpo;
                       el shader de GO las recorta con ruido en
                       scroll y eso se reproduce aquí: ruido
                       fbm por posición de reposo medida (ala
                       |x|→0,0266, cresta y→0,0239, cola
                       z→−0,0176), descarte por lenguas según
                       la distancia a la punta, rampa de calor
                       blanco-amarillo→ámbar→naranja→rojo,
                       núcleo Core más sólido y caliente que la
                       cáscara Sten, y scroll temporal hacia las
                       puntas. El cuerpo conserva su textura de
                       fuente (ala pálida, como la referencia):
                       fuera el degradado bodyFlame que pintaba
                       el ala entera de naranja plano. Sin
                       iluminar (la llama emite), alfa real con
                       depthTest y sin escribir depth. */
                    var isCoreReal=/core/i.test(m.name||'');
                    m.transparent=true;m.opacity=1;
                    m.blending=THREE.NormalBlending;
                    m.depthWrite=false;m.depthTest=true;
                    m.toneMapped=false;
                    /* Solo la superficie exterior de la cáscara:
                       a doble cara, la pared trasera se mezclaba
                       sobre la frontal y dejaba manchas oscuras
                       dentro del ala. */
                    m.side=THREE.FrontSide;
                    o.renderOrder=isCoreReal?5:6;
                    /* La cáscara envuelve el ala: en reposo su
                       cara frontal queda tras el ala del cuerpo
                       (z 0,001 frente a 0,002+) y de frente solo
                       asomaba un fleco en la silueta, ala amarilla
                       plana otra vez. Se levanta la cáscara sobre
                       su normal ~0,0016 (6 % de la envergadura
                       de reposo) para que el volumen de fuego
                       rodee ala, cresta y cola como en GO, con
                       depthTest: el cuerpo sigue ocluyendo lo
                       que queda detrás. Una sola vez por
                       geometría. */
                    if(o.geometry&&!o.geometry.userData._flameLift){
                      o.geometry.userData._flameLift=true;
                      var fpos=o.geometry.attributes.position,
                          fnor=o.geometry.attributes.normal;
                      if(fpos&&fnor){
                        var liftAmt=/head/i.test(m.name||'')
                          ?0.0007:0.0008;
                        for(var fvi=0;fvi<fpos.count;fvi++){
                          var fnx=fnor.getX(fvi),fny=fnor.getY(fvi),
                              fnz=fnor.getZ(fvi);
                          var fnl=Math.sqrt(fnx*fnx+fny*fny+fnz*fnz)||1;
                          fpos.setXYZ(fvi,
                            fpos.getX(fvi)+fnx/fnl*liftAmt,
                            fpos.getY(fvi)+fny/fnl*liftAmt,
                            fpos.getZ(fvi)+fnz/fnl*liftAmt);
                        }
                        fpos.needsUpdate=true;
                        o.geometry.boundingBox=null;
                        o.geometry.boundingSphere=null;
                      }
                    }
                    if(m.color)m.color.setRGB(1,1,1);
                    if(m.emissive){m.emissive.setHex(0x000000);
                      m.emissiveIntensity=0}
                    if(!m.userData._flameRealShader){
                      m.userData._flameRealShader=true;
                      m.userData._opaqueShader=true;
                      var flameKind=/head/i.test(m.name||'')?1
                        :(/tail/i.test(m.name||'')?2:0);
                      var coreRealFlag=isCoreReal;
                      m.onBeforeCompile=function(sh){
                        sh.uniforms.uFlameTime=flameTimeUniform;
                        sh.vertexShader='varying vec3 vFlamePos;\n'
                          +sh.vertexShader.replace(
                            '#include <begin_vertex>',
                            '#include <begin_vertex>\n'
                            +' vFlamePos = position;');
                        sh.fragmentShader=
                          'varying vec3 vFlamePos;\n'
                          +'uniform float uFlameTime;\n'
                          +'vec3 gFlameCol; float gFlameA;\n'
                          +'float flameHash(vec2 p){'
                          +' return fract(sin(dot(p, vec2(127.1, 311.7)))'
                          +' * 43758.5453); }\n'
                          +'float flameNoise(vec2 p){'
                          +' vec2 i = floor(p); vec2 f = fract(p);'
                          +' vec2 u = f * f * (3.0 - 2.0 * f);'
                          +' return mix(mix(flameHash(i),'
                          +' flameHash(i + vec2(1.0, 0.0)), u.x),'
                          +' mix(flameHash(i + vec2(0.0, 1.0)),'
                          +' flameHash(i + vec2(1.0, 1.0)), u.x), u.y); }\n'
                          +'float flameFbm(vec2 p){'
                          +' return 0.55 * flameNoise(p)'
                          +' + 0.28 * flameNoise(p * 2.13 + vec2(5.2, 1.3))'
                          +' + 0.17 * flameNoise(p * 4.41 + vec2(9.1, 3.7)); }\n'
                          +'vec3 flameRamp(float h){'
                          +' vec3 c = mix(vec3(0.96, 0.22, 0.02),'
                          +'   vec3(1.0, 0.42, 0.04), smoothstep(0.0, 0.35, h));'
                          +' c = mix(c, vec3(1.0, 0.70, 0.12),'
                          +'   smoothstep(0.35, 0.65, h));'
                          +' c = mix(c, vec3(1.0, 0.90, 0.40),'
                          +'   smoothstep(0.65, 0.88, h));'
                          +' c = mix(c, vec3(1.0, 0.98, 0.85),'
                          +'   smoothstep(0.88, 1.0, h));'
                          +' return c; }\n'
                          +sh.fragmentShader
                          .replace('#include <color_fragment>',
                            '#include <color_fragment>\n'
                            +(flameKind===1
                              ?' float fh = clamp((vFlamePos.y - 0.0145)'
                               +' / 0.0095, 0.0, 1.0);\n'
                               +' vec2 fnp = vec2(vFlamePos.x * 700.0,'
                               +' vFlamePos.y * 380.0 - uFlameTime * 1.7);\n'
                              :flameKind===2
                              ?' float fh = clamp((-vFlamePos.z - 0.002)'
                               +' / 0.015, 0.0, 1.0);\n'
                               +' vec2 fnp = vec2(vFlamePos.x * 520.0,'
                               +' -vFlamePos.z * 330.0 - uFlameTime * 1.5);\n'
                              :' float fh = clamp((abs(vFlamePos.x) - 0.004)'
                               +' / 0.021, 0.0, 1.0);\n'
                               +' vec2 fnp = vec2(abs(vFlamePos.x) * 270.0'
                               +' - uFlameTime * 1.25,'
                               +' vFlamePos.y * 270.0);\n')
                            +' float fn = flameFbm(fnp);\n'
                            +' float ff = fn * 0.75 + (1.0 - fh) * 0.85'
                            +' - 0.25;\n'
                            +(coreRealFlag
                              ?' gFlameA = smoothstep(0.16, 0.38, ff + 0.16)'
                               +' * 0.97;\n'
                              :' gFlameA = smoothstep(0.30, 0.44, ff)'
                               +' * 0.95;\n')
                            +' if (gFlameA < 0.03) discard;\n'
                            +' float heat = clamp(0.46 - fh * 0.36'
                            +' + (ff - 0.50) * 0.25'
                            +(coreRealFlag?' + 0.08':'')
                            +' + 0.04 * sin(uFlameTime * 11.0 + fh * 14.0'
                            +' + fn * 6.0), 0.0, 1.0);\n'
                            +' gFlameCol = flameRamp(heat);')
                          .replace('#include <output_fragment>',
                            '#include <output_fragment>\n'
                            +' gl_FragColor = vec4(gFlameCol, gFlameA);');
                      };
                      m.customProgramCacheKey=function(){
                        return 'go-flame-real-v2-'
                          +(coreRealFlag?'core-':'sten-')+flameKind};
                    }
                  }else if(isFlame){
                    /* Llama sólida y saturada (auditoría: crin de
                       Ponyta/Rapidash y alas de Moltres salían
                       amarillo pálido quemado por luz+emisivo
                       sumando >1). Núcleo claro, borde rojo-naranja,
                       emisivo bajo y alfa 1 como el resto. */
                    m.transparent=false;m.opacity=1;m.depthWrite=true;m.depthTest=true;
                    var isCore=/core/i.test(m.name||'');
                    /* Crin shiny azul (#077/#078): en GO la llama
                       shiny de Ponyta/Rapidash es azul, no naranja.
                       La especie inscrita con flameShinyBlue pinta
                       su llama sólida azul solo en la variante
                       shiny; la regular conserva el naranja. */
                    var flameCfg0=modelCfg(p);
                    var blueFlame=!!(flameCfg0&&flameCfg0.flameShinyBlue
                      &&url&&url.indexOf('/shiny/')>=0);
                    if(m.color)m.color.setHex(blueFlame
                      ?(isCore?0x60A5FA:0x2563EB)
                      :(isCore?0xFF8A00:0xE83E04));
                    if(m.emissive){m.emissive.setHex(blueFlame
                      ?(isCore?0x3B82F6:0x1D4ED8)
                      :(isCore?0xFF6A00:0xB91C02));m.emissiveIntensity=0.32}
                    m.toneMapped=false;
                    /* PIPELINE, llama de cola inscrita (#004–#006):
                       la geometría FireSten/FireCore es la cáscara
                       que en GO recorta su shader con las máscaras
                       Fire*Combo; pintada de un solo color era un
                       globo naranja. Sin inventar textura: la UV
                       de la cáscara ya recorre la llama de base
                       (v≈0,97) a punta (v≈0,02, correlación −1 con
                       la altura), así que el degradado amarillo →
                       naranja → rojo y las lenguas de la punta
                       salen de esa UV medida. Opaca, alfa 1. */
                    var flameCfg=modelCfg(p);
                    if(flameCfg&&flameCfg.flame&&!m.userData._flameShader){
                      m.userData._flameShader=true;
                      m.userData._opaqueShader=true;
                      if(m.emissive)m.emissiveIntensity=0.18;
                      var coreFlag=isCore;
                      /* Llama por posición (#146 Moltres): la UV de
                         sus cáscaras Fire es máscara de scroll del
                         shader GO, sin correlación con la altura
                         (medido: corr v-y ≈ 0 en alas), y el
                         degradado por UV salía en franjas y las
                         alas de frente eran amarillo plano, puerta
                         de Nacho. La especie declara flamePos: el
                         degradado sale de la posición de reposo
                         medida —punta de ala |x| 0,0266, cresta
                         y 0,0239, cola z −0,0176— amarillo en la
                         base, naranja y rojo en las puntas, sin
                         descarte: la silueta ya es la llama. */
                      var flamePos=!!flameCfg.flamePos;
                      m.onBeforeCompile=function(sh){
                        sh.vertexShader='varying vec2 vFlameUv; varying vec3 vFlamePos;\n'
                          +sh.vertexShader.replace('#include <begin_vertex>',
                            '#include <begin_vertex>\n vFlameUv = uv; vFlamePos = position;');
                        sh.fragmentShader='varying vec2 vFlameUv; varying vec3 vFlamePos;\n'
                          +sh.fragmentShader
                          .replace('#include <color_fragment>',
                            '#include <color_fragment>\n'
                            +(flamePos
                              ?' float fh = clamp(max(max((abs(vFlamePos.x) - 0.006) / 0.019,'
                               +' (vFlamePos.y - 0.0155) / 0.0085),'
                               +' (-vFlamePos.z - 0.004) / 0.013), 0.0, 1.0);\n'
                              :' float fh = clamp(1.0 - fract(vFlameUv.y), 0.0, 1.0);\n'
                               +' float tongue = 0.84 + 0.16 * sin(vFlameUv.x * 44.0 + fh * 9.0);\n'
                               +' if (fh > tongue) discard;\n')
                            +' vec3 flameBase = '+(coreFlag?'vec3(1.0, 0.86, 0.38)':'vec3(1.0, 0.64, 0.10)')+';\n'
                            +' vec3 flameTip = '+(coreFlag?'vec3(1.0, 0.55, 0.05)':'vec3(0.92, 0.22, 0.02)')+';\n'
                            +' diffuseColor.rgb = mix(flameBase, flameTip, smoothstep(0.12, 0.95, fh));')
                          .replace('#include <output_fragment>',
                            '#include <output_fragment>\n gl_FragColor.a = 1.0;');
                      };
                      m.customProgramCacheKey=function(){return (flamePos?'go-flame-pos-':'go-flame-')+(coreFlag?'core-v1':'sten-v1')};
                    }else if(!m.userData._opaqueShader){
                      m.userData._opaqueShader=true;
                      m.onBeforeCompile=function(sh){
                        sh.fragmentShader=sh.fragmentShader.replace(
                          '#include <output_fragment>',
                          '#include <output_fragment>\n gl_FragColor.a = 1.0;');
                      };
                      m.customProgramCacheKey=function(){return 'go-opaque-v1'};
                    }
                  }else{
                    m.transparent=false;m.opacity=1;m.depthWrite=true;m.depthTest=true;
                    var isDecal=/face|eye|mouth|iris/i.test(m.name||'')&&texAlphaFrac(m.map)>0.25;
                    /* PIPELINE, cara inscrita (MODEL_PIPELINE): el
                       parche es un trozo de la propia superficie de
                       la cabeza, no una calcomanía sobre una cabeza
                       completa. Pintarlo opaco tal cual expone el
                       RGB de los píxeles con alfa 0 del atlas de
                       expresiones (en Bulbasaur, el contorno verde
                       oscuro dentado); recortarlo con alphaTest
                       abre un hueco. La especie inscrita compone su
                       atlas sobre su piel (ver composeFaceAtlas) y
                       el parche se pinta entero, opaco e iluminado
                       como el cuerpo, en su transform de fuente y
                       SIN levantarlo ni hundirlo: ojos neutros
                       enteros, borde suave, sin hueco. Las especies
                       no inscritas conservan el mecanismo anterior
                       hasta su turno en la lista uno por uno. */
                    var pipeCfg=modelCfg(p);
                    var isPipeFace=!!(pipeCfg&&pipeCfg.face
                      &&pipeCfg.face.material.test(m.name||''));
                    /* Mofletes de Pikachu/Raichu inscritos: el
                       parche FaceBodyB es parche de superficie
                       (vértices exactos sobre el cuerpo, piel
                       uniforme bajo él, alfa binario en el
                       círculo), no calcomanía. Se compone sobre
                       la piel de la variante como la cara y se
                       pinta opaco e iluminado, sin levantarlo:
                       como calcomanía levantada con alphaTest
                       salía un óvalo duro flotante recortado
                       en la silueta (puerta de Nacho). */
                    var isPipeCheek=!!(pipeCfg&&pipeCfg.cheek
                      &&pipeCfg.cheek.material.test(m.name||''));
                    if(isPipeFace||isPipeCheek){
                      isDecal=false;
                      /* Cara RGB completa (#016–#018, línea
                         Pidgey): el atlas Eye1 de GO trae la cara
                         entera pintada en RGB —cresta, franja
                         negra, mejilla crema y ojo con su
                         contorno— y el alfa solo marca el ojo.
                         Tratarla como calcomanía alphaTest
                         pintaba solo el blanco/pupila y dejaba
                         el contorno y la franja a la textura del
                         cuerpo, que no los trae alineados: ojo
                         rendija sin contorno en las tres, puerta
                         de Nacho dos veces. La especie inscrita
                         con opaqueRgb pinta el parche entero con
                         su RGB de fuente (regular y shiny, el
                         atlas shiny trae sus colores), opaco e
                         iluminado como el cuerpo, con
                         polygonOffset para desempatar el depth
                         contra la superficie coincidente. */
                      if(isPipeFace&&pipeCfg.face.opaqueRgb){
                        m.polygonOffset=true;
                        m.polygonOffsetFactor=-2;
                        m.polygonOffsetUnits=-2;
                      }else if(m.map&&!m.userData._faceAtlasDone){
                        m.map=composeFaceAtlas(m.map,url,
                          isPipeCheek?pipeCfg.cheek:pipeCfg.face);
                        m.userData._faceAtlasDone=true;
                        m.needsUpdate=true;
                      }
                      /* Desplazamiento UV medido, solo si la
                         especie lo declara (#101 Electrode): su
                         parche muestrea una zona del atlas Face
                         sin alfa (ojos u 1,016–1,234 / v fract
                         0,01–0,24; boca u 0,522–0,728 / v fract
                         0,01–0,24) y la cara real vive en los
                         componentes alfa x 269–492, y 140–319:
                         ojos en x 274–365/y 140–168 y boca en
                         x 269–370/y 270–319. El shader GO
                         desplaza cada subparche a su expresión;
                         aquí se aplica ese desplazamiento medido
                         (ojos −0,5/+0,25, boca 0/+0,5) y la piel
                         se parte por fila del atlas. */
                      if(isPipeFace&&pipeCfg.face.uvShift
                         &&!o.geometry.userData._faceUvShift){
                        o.geometry.userData._faceUvShift=true;
                        var guv=o.geometry.attributes.uv;
                        if(guv){
                          var shU=pipeCfg.face.uvShift.upper,
                              shL=pipeCfg.face.uvShift.lower;
                          for(var uvi=0;uvi<guv.count;uvi++){
                            var sh=guv.getX(uvi)>1?shU:shL;
                            guv.setXY(uvi,guv.getX(uvi)+sh[0],
                              guv.getY(uvi)+sh[1]);
                          }
                          guv.needsUpdate=true;
                        }
                      }
                      /* Ojo espejado en el atlas (#130 Gyarados):
                         su sprite Eye1 viene dibujado al revés
                         que la convención del catálogo (punta a
                         la izquierda, esclerótica blanca a la
                         derecha; en Charizard/Aerodactyl
                         aprobados es al contrario) y la UV del
                         parche crece hacia el centro, así que la
                         blanca quedaba tras la cresta central y
                         solo asomaba una rendija de iris rojo,
                         puerta de Nacho. La especie declara
                         face.mirrorU con el centro de su celda
                         (u 1,019–1,481, centro 1,25): la U se
                         espeja dentro de la celda y el ojo sale
                         como el original GO, punta hacia la
                         nariz, iris rojo y blanca hacia fuera,
                         en regular y shiny (mismo atlas). */
                      if(isPipeFace&&pipeCfg.face.mirrorU!=null
                         &&!o.geometry.userData._faceMirrorU){
                        o.geometry.userData._faceMirrorU=true;
                        var muv=o.geometry.attributes.uv;
                        if(muv){
                          for(var mui=0;mui<muv.count;mui++){
                            muv.setX(mui,2*pipeCfg.face.mirrorU
                              -muv.getX(mui));
                          }
                          muv.needsUpdate=true;
                        }
                      }
                      /* Parche compuesto levantado un pelo, solo
                         si la especie lo declara con face.lift.
                         El parche expandido de #082 Magneton no
                         se levanta (flotaba como placa): se
                         proyecta sobre su esfera, abajo, y solo
                         lleva polygonOffset para desempatar el
                         depth contra la superficie coincidente. */
                      if(isPipeFace&&(pipeCfg.face.lift
                         ||pipeCfg.face.expand)){
                        m.polygonOffset=true;
                        m.polygonOffsetFactor=-2;
                        m.polygonOffsetUnits=-2;
                        if(pipeCfg.face.lift)liftDecal(o);
                      }
                      /* Parche expandido, solo si la especie lo
                         declara (#082 Magneton): cada esfera trae
                         un hueco rectangular en el frente tras el
                         disco del ojo (Magnemite aprobado no lo
                         trae: su esfera es continua y su atlas
                         opaco incluye el anillo oscuro) y por el
                         hueco se ven los imanes de detrás, cuñas
                         roja y gris junto a cada ojo. Expandir el
                         disco en plano XY (pipeline-14) tapaba el
                         hueco de frente pero dejaba una placa
                         plana flotando sobre la esfera, mal en
                         los ojos de las tres cabezas (puerta de
                         Nacho). Corrección de raíz: el parche se
                         expande desde el centro de cada unidad
                         (hueso dominante) y se proyecta sobre la
                         esfera medida de esa unidad (radio
                         0,00134, centro z≈0 en pose de reposo):
                         cada vértice expandido cae sobre la
                         superficie esférica, con normal radial,
                         así la piel compuesta continúa la esfera
                         y su sombreado sin placa ni borde. La UV
                         se expande en la misma proporción hacia
                         el centro del ojo en el atlas: el ojo
                         conserva su tamaño, contorno y pupila
                         enteros en regular y shiny. Sin levantar
                         el parche: polygonOffset desempata el
                         depth contra la esfera. */
                      if(isPipeFace&&pipeCfg.face.expand
                         &&!o.geometry.userData._faceExpand){
                        o.geometry.userData._faceExpand=true;
                        var gg=o.geometry,gp=gg.attributes.position,
                            gu=gg.attributes.uv,
                            gs=gg.attributes.skinIndex,
                            gw=gg.attributes.skinWeight;
                        if(gp&&gu&&gs&&gw){
                          var f=pipeCfg.face.expand,
                              uc=pipeCfg.face.expandUv[0],
                              vc=pipeCfg.face.expandUv[1],
                              cents={},counts={};
                          for(var vi2=0;vi2<gp.count;vi2++){
                            var bj=gs.getX(vi2),bw=gw.getX(vi2);
                            if(gw.getY(vi2)>bw){bj=gs.getY(vi2);bw=gw.getY(vi2)}
                            if(gw.getZ(vi2)>bw){bj=gs.getZ(vi2);bw=gw.getZ(vi2)}
                            if(gw.getW(vi2)>bw){bj=gs.getW(vi2)}
                            if(!cents[bj]){cents[bj]=[0,0];counts[bj]=0}
                            cents[bj][0]+=gp.getX(vi2);
                            cents[bj][1]+=gp.getY(vi2);
                            counts[bj]++;
                          }
                          for(var bk in cents){
                            cents[bk][0]/=counts[bk];
                            cents[bk][1]/=counts[bk];
                          }
                          var sph=pipeCfg.face.expandSphere||null;
                          var gn=gg.attributes.normal;
                          for(var vi3=0;vi3<gp.count;vi3++){
                            var bj2=gs.getX(vi3),bw2=gw.getX(vi3);
                            if(gw.getY(vi3)>bw2){bj2=gs.getY(vi3);bw2=gw.getY(vi3)}
                            if(gw.getZ(vi3)>bw2){bj2=gs.getZ(vi3);bw2=gw.getZ(vi3)}
                            if(gw.getW(vi3)>bw2){bj2=gs.getW(vi3)}
                            var cen=cents[bj2];
                            var nx=cen[0]+(gp.getX(vi3)-cen[0])*f;
                            var ny=cen[1]+(gp.getY(vi3)-cen[1])*f;
                            gp.setX(vi3,nx);
                            gp.setY(vi3,ny);
                            if(sph){
                              /* Proyección esférica: el vértice
                                 expandido reposa sobre la esfera
                                 de su unidad (más una holgura
                                 fina) y su normal es la radial,
                                 para que la luz lo sombree como
                                 el resto de la esfera. */
                              var dx=nx-cen[0],dy=ny-cen[1];
                              var r2=dx*dx+dy*dy;
                              var dz=Math.sqrt(Math.max(
                                sph.radius*sph.radius-r2,0));
                              gp.setZ(vi3,sph.centerZ+dz
                                +(sph.offset||0));
                              if(gn){
                                var nl=Math.sqrt(r2+dz*dz)||1;
                                var nScale=(gn.array&&gn.array.BYTES_PER_ELEMENT===1
                                  &&gn.normalized)?127:1;
                                gn.setXYZ(vi3,
                                  dx/nl*nScale,dy/nl*nScale,
                                  dz/nl*nScale);
                              }
                            }
                            gu.setX(vi3,uc+(gu.getX(vi3)-uc)*f);
                            gu.setY(vi3,vc+(gu.getY(vi3)-vc)*f);
                          }
                          gp.needsUpdate=true;gu.needsUpdate=true;
                          if(gn)gn.needsUpdate=true;
                          gg.boundingBox=null;gg.boundingSphere=null;
                        }
                      }
                    }
                    /* Costura del cuerpo inscrita, si la hay
                       (ver reinforceBodySeam). */
                    if(pipeCfg&&pipeCfg.bodySeam
                      &&pipeCfg.bodySeam.material.test(m.name||'')
                      &&m.map&&m.map.image
                      &&(m.map.image.width||0)>pipeCfg.bodySeam.minWidth
                      &&!m.userData._bodySeamDone){
                      m.map=reinforceBodySeam(m.map,pipeCfg.bodySeam);
                      m.userData._bodySeamDone=true;
                      m.needsUpdate=true;
                    }
                    /* Mejillas de Pikachu/Raichu: su parche no es
                       calcomanía de ojos sino la textura BodyB de GO
                       (columna de círculos de mejilla) que la
                       conversión había asignado a la hoja de ojos
                       —salían dos óvalos negros bajo los ojos y sin
                       mejillas rojas/amarillas—. El GLB ya trae el
                       parche con su textura BodyB real (material
                       FaceBodyB). Inscrito en el pipeline se
                       compone sobre la piel como la cara (ver
                       isPipeCheek arriba) y NO se levanta: es
                       parche de superficie, no calcomanía. Solo
                       sin inscripción se levantaría como antes. */
                    if(isDecal||(/^facebodyb$/i.test(m.name||'')&&!isPipeCheek))liftDecal(o);
                    if(isDecal){
                      /* Calcomanía de cara/ojos sin iluminar y a
                         doble cara, como declara el propio GLB
                         (doubleSided): color exacto del atlas GO
                         —el sombreado estándar lo grisaba según la
                         normal, el ojo «translúcido» de Vulpix—,
                         opaco y con depthTest, así el ojo lejano
                         queda ocluido por la cabeza al orbitar y
                         el cercano se lee entero de frente, en
                         3/4 y de perfil, levantado un pelo sobre
                         la superficie (ver liftDecal arriba).
                         alphaTest 0,32: con 0,45 los ojos finos
                         del atlas (Clefairy, Nidoking) se
                         erosionaban; con 0,2 el fleco semitrans-
                         parente del WebP dejaba un halo lavado.
                         polygonOffset -2 desempata el depth del
                         parche contra el cuerpo a ángulos rasantes. */
                      if(!decalMatCache[m.uuid]){
                        var basic=new THREE.MeshBasicMaterial({
                          map:m.map||null,color:0xffffff,
                          transparent:false,opacity:1,
                          /* alphaTest del pipeline si la especie
                             lo declara (Pidgeot 0,18: su ojo es
                             degradado y con 0,32 quedaba una
                             rendija blanca sin pupila). */
                          alphaTest:(pipeCfg&&pipeCfg.decalAlphaTest!=null)
                            ?pipeCfg.decalAlphaTest:0.32,
                          side:THREE.DoubleSide,toneMapped:false,
                          depthWrite:true,depthTest:true,
                          polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
                        basic.name=m.name;
                        basic.userData._opaqueShader=true;
                        basic.onBeforeCompile=function(sh){
                          sh.fragmentShader=sh.fragmentShader.replace(
                            '#include <output_fragment>',
                            '#include <output_fragment>\n gl_FragColor.a = 1.0;');
                        };
                        basic.customProgramCacheKey=function(){return 'go-opaque-v1'};
                        decalMatCache[m.uuid]=basic;
                      }
                      var basicMat=decalMatCache[m.uuid];
                      if(Array.isArray(o.material))o.material[mi]=basicMat;
                      else o.material=basicMat;
                      m=basicMat;
                    }else{
                      /* Ojos neón bajo el caparazón (#140 Kabuto):
                         su primitiva Keikouo_Neon trae los ojos
                         rojos con alfa; sin recorte saldría un
                         parche oscuro sobre la cáscara. */
                      var neonCfg=modelCfg(p);
                      var isNeon=!!(neonCfg&&neonCfg.neonAlphaTest
                        &&/neon/i.test(m.name||''));
                      if(m.alphaTest!=null)m.alphaTest=isNeon?0.32:0;
                      /* Parte inferior opaca con ojos neón
                         (#140 Kabuto): la primitiva Keikouo_Neon
                         es la placa que sella la abertura bajo
                         el caparazón entre el marco oscuro del
                         cuerpo y las patas; su UV espeja el
                         círculo BodyB en cada mitad (centro
                         u 0,5 en |x|≈0,00065), los dos ojos
                         rojos. Pintarla transparente salvo los
                         ojos (pipeline-19) dejaba ver a través
                         de la abertura la cara interna tostada
                         del caparazón: interior del cuerpo a la
                         vista, puerta de Nacho. La placa se
                         pinta entera y opaca en el oscuro de
                         fuente de la parte inferior (BodyA/
                         BodyB [51,51,51], regular y shiny) con
                         los ojos rojos encima, misma caída
                         radial de siempre: sin transparencia,
                         sin interior, anatomía intacta. */
                      var isNeonGlow=!!(neonCfg&&neonCfg.neonGlow
                        &&/neon/i.test(m.name||''));
                      if(isNeonGlow){
                        m.transparent=false;m.opacity=1;
                        m.blending=THREE.NormalBlending;
                        m.depthWrite=true;m.depthTest=true;
                        m.toneMapped=false;
                        if(m.map){m.map.wrapS=THREE.ClampToEdgeWrapping;
                          m.map.wrapT=THREE.ClampToEdgeWrapping;
                          m.map.repeat.set(1,1);m.map.offset.set(0,0);
                          m.map.needsUpdate=true}
                        if(m.color)m.color.setRGB(1,1,1);
                        if(m.emissive){m.emissive.setHex(0x000000);m.emissiveIntensity=0}
                        if(!m.userData._neonShader){
                          m.userData._neonShader=true;
                          m.onBeforeCompile=function(sh){
                            sh.fragmentShader=
                              'vec3 gNeonCol; float gNeonA;\n'
                              +sh.fragmentShader
                              .replace('#include <color_fragment>',
                                '#include <color_fragment>\n'
                                +' float neonD = distance(vUv, vec2(0.52, 0.48));\n'
                                +' float neonFall = smoothstep(0.31, 0.06, neonD);\n'
                                +' float neonEyeK = diffuseColor.a'
                                +'   * smoothstep(0.02, 0.45, neonFall);\n'
                                +' vec3 neonEye = mix(vec3(0.42, 0.015, 0.02),'
                                +'   vec3(1.0, 0.10, 0.06), neonFall);\n'
                                +' gNeonCol = mix(vec3(0.040, 0.037, 0.026),'
                                +'   neonEye, neonEyeK);\n'
                                +' gNeonA = 1.0;')
                              .replace('#include <output_fragment>',
                                '#include <output_fragment>\n'
                                +' gl_FragColor = vec4(gNeonCol, gNeonA);');
                          };
                          m.customProgramCacheKey=function(){
                            return 'go-neon-eyes-v3-opaque'};
                        }
                        m.userData._opaqueShader=true;
                      }
                      if(!m.userData._opaqueShader){
                        m.userData._opaqueShader=true;
                        m.onBeforeCompile=function(sh){
                          sh.fragmentShader=sh.fragmentShader.replace(
                            '#include <output_fragment>',
                            '#include <output_fragment>\n gl_FragColor.a = 1.0;');
                        };
                        m.customProgramCacheKey=function(){return 'go-opaque-v1'};
                      }
                    }
                  }
                  /* Ala de llama en el cuerpo (#146 Moltres): las
                     cáscaras Fire quedan tras el ala del cuerpo de
                     frente y el ala salía amarillo plano sin
                     llamas, puerta de Nacho. La especie declara
                     bodyFlame: el material del cuerpo (con mapa y
                     que no es el parche de cara) degrada su color
                     de textura a naranja y rojo hacia las puntas
                     de ala (|x| de reposo), la cresta y la cola,
                     como la llama de GO; el torso y la cabeza
                     conservan su textura. En shiny parte del rosa
                     de su textura hacia el mismo rojo de punta. */
                  var bfCfg=modelCfg(p);
                  if(bfCfg&&bfCfg.bodyFlame&&m.map&&!isFlame
                     &&!(bfCfg.face&&bfCfg.face.material.test(m.name||''))
                     &&!m.userData._bodyFlameShader){
                    m.userData._bodyFlameShader=true;
                    m.userData._opaqueShader=true;
                    m.onBeforeCompile=function(sh){
                      sh.vertexShader='varying vec3 vBodyPos;\n'
                        +sh.vertexShader.replace('#include <begin_vertex>',
                          '#include <begin_vertex>\n vBodyPos = position;');
                      sh.fragmentShader='varying vec3 vBodyPos;\n'
                        +sh.fragmentShader
                        .replace('#include <color_fragment>',
                          '#include <color_fragment>\n'
                          +' float wingK = smoothstep(0.005, 0.011, abs(vBodyPos.x));\n'
                          +' float wingT = clamp((abs(vBodyPos.x) - 0.006) / 0.019, 0.0, 1.0);\n'
                          +' float crestK = smoothstep(0.019, 0.0245, vBodyPos.y)'
                          +'   * (1.0 - smoothstep(0.003, 0.006, abs(vBodyPos.x)));\n'
                          +' float tailK = smoothstep(0.006, 0.012, -vBodyPos.z)'
                          +'   * (1.0 - smoothstep(0.008, 0.013, vBodyPos.y));\n'
                          +' float flameK = max(wingK, max(crestK, tailK));\n'
                          +' float flameT = max(wingT * wingK,'
                          +'   max(crestK, clamp((-vBodyPos.z - 0.002) / 0.008, 0.0, 1.0) * tailK));\n'
                          +' vec3 flameCol = mix(diffuseColor.rgb, vec3(1.0, 0.45, 0.05),'
                          +'   smoothstep(0.12, 0.72, flameT));\n'
                          +' flameCol = mix(flameCol, vec3(0.86, 0.16, 0.02),'
                          +'   smoothstep(0.68, 1.0, flameT));\n'
                          +' diffuseColor.rgb = mix(diffuseColor.rgb, flameCol, flameK * 0.94);')
                        .replace('#include <output_fragment>',
                          '#include <output_fragment>\n gl_FragColor.a = 1.0;');
                    };
                    m.customProgramCacheKey=function(){return 'go-body-flame-v1'};
                    m.needsUpdate=true;
                  }
                  if(m.vertexColors!=null)m.vertexColors=false;
                  if(m.roughness!=null)m.roughness=1;
                  if(m.metalness!=null)m.metalness=0;
                  if(m.envMapIntensity!=null)m.envMapIntensity=0;
                  if(m.isMeshBasicMaterial)m.toneMapped=false;
                  if(m.map&&THREE.sRGBEncoding)m.map.encoding=THREE.sRGBEncoding;
                  if(m.map)m.map.anisotropy=8;
                  /* Color base blanco: la textura GO manda tal
                     cual, sin multiplicadores que la laven. */
                  if(m.isMeshStandardMaterial&&m.map&&m.color&&!isGas)m.color.setRGB(1,1,1);
                  /* Ojos MatCap sin textura (Paras y Venomoth, los
                     únicos del catálogo): en GO el shader MatCap
                     pinta esclerótica, pupila y brillo sobre la
                     esfera del ojo; sin él eran dos bolas oliva sin
                     pupila. Se reproduce ese shader: la pupila es
                     el casquete frontal de la esfera (normal de
                     objeto hacia +Z, fija en la geometría al
                     orbitar), la esclerótica lleva el color GO de
                     cada especie —Paras blanca, Venomoth azul— y
                     un brillo especular en vista da el ojo vivo. */
                  if(/matcap/i.test(m.name||'')&&!m.map){
                    var matcapCols=p.id===49
                      ?{sclera:0x86b8e6,pupil:0x14202e,cos:0.965}
                      :{sclera:0xf4f1e6,pupil:0x1a1512,cos:0.94};
                    var eyeMat=new THREE.MeshBasicMaterial({
                      color:0xffffff,transparent:false,opacity:1,
                      side:THREE.DoubleSide,toneMapped:false,
                      depthWrite:true,depthTest:true});
                    eyeMat.name=m.name;
                    eyeMat.userData._opaqueShader=true;
                    eyeMat.onBeforeCompile=function(sh){
                      sh.uniforms.uSclera={value:new THREE.Color(matcapCols.sclera)};
                      sh.uniforms.uPupil={value:new THREE.Color(matcapCols.pupil)};
                      sh.uniforms.uPupilCos={value:matcapCols.cos};
                      sh.vertexShader='varying vec3 vObjN;\nvarying vec3 vViewN;\nvarying vec3 vViewDir;\n'
                        +sh.vertexShader
                          .replace('#include <beginnormal_vertex>',
                            '#include <beginnormal_vertex>\n vObjN = normal;')
                          .replace('#include <project_vertex>',
                            '#include <project_vertex>\n vViewN = normalize(normalMatrix * transformedNormal);\n vViewDir = normalize(-mvPosition.xyz);');
                      sh.fragmentShader='varying vec3 vObjN;\nvarying vec3 vViewN;\nvarying vec3 vViewDir;\nuniform vec3 uSclera;\nuniform vec3 uPupil;\nuniform float uPupilCos;\n'
                        +sh.fragmentShader
                          .replace('#include <color_fragment>',
                            '#include <color_fragment>\n'
                            +' vec3 oN = normalize(vObjN);\n'
                            +' float pupilK = smoothstep(uPupilCos - 0.03, uPupilCos + 0.01, oN.z);\n'
                            +' vec3 eyeCol = mix(uSclera, uPupil, pupilK);\n'
                            +' vec3 vN = normalize(vViewN);\n'
                            +' vec3 vV = normalize(vViewDir);\n'
                            +' float fres = pow(1.0 - max(dot(vN, vV), 0.0), 2.0);\n'
                            +' eyeCol *= 1.0 - 0.22 * fres;\n'
                            +' vec3 eyeL = normalize(vec3(-0.35, 0.55, 0.75));\n'
                            +' float eyeSpec = pow(max(dot(reflect(-eyeL, vN), vV), 0.0), 70.0);\n'
                            +' eyeCol += eyeSpec * 0.85;\n'
                            +' diffuseColor.rgb = eyeCol;')
                          .replace('#include <output_fragment>',
                            '#include <output_fragment>\n gl_FragColor.a = 1.0;');
                    };
                    eyeMat.customProgramCacheKey=function(){return 'go-matcap-eye-v1'};
                    if(Array.isArray(o.material))o.material[mi]=eyeMat;
                    else o.material=eyeMat;
                    m=eyeMat;
                  }
                });
              }
            });
            /* Sin corrección de pose: el rig de Pokémon GO ya trae
               la pose del juego (Dragonair en S, Mew con la cola
               rizada) y su idle cuando la fuente lo incluye. */
            var mixer=null,action=null,clip=chooseModelClip(gltf.animations);
            if(clip){mixer=new THREE.AnimationMixer(inner);action=mixer.clipAction(clip);action.setLoop(THREE.LoopRepeat,Infinity);
              if(!/idle|wait|stand/i.test(clip.name||''))action.timeScale=.45;
              action.play();mixer.update(0.001);}
            /* PIPELINE, vida procedural (#025 Pikachu, #026
               Raichu): su FBX de GO viene sin animación — el
               GLB no trae ningún clip — y se quedaban en pose
               de reposo mientras el resto respira con su idle
               del juego («modelo raro que no se mueve como el
               resto», puerta de Nacho). Sin inventar un clip
               ajeno: se da vida al propio rig GO con
               rotaciones pequeñas en ejes del modelo sobre
               los huesos que la anatomía declara. Los huesos
               no traen nombre en el GLB, así que se clasifican
               por su posición mundial en pose de reposo,
               medida contra la altura del modelo: bases de
               oreja (altas, laterales, al frente; la más baja
               de cada lado), cabeza = su padre común, pecho =
               padre de la cabeza, raíz de cola (central,
               trasera y baja) y brazos (hijos laterales del
               pecho). Respiración del pecho, cabeza que mira
               alrededor, orejas con retraso por segmentos y
               tic ocasional, cola que ondula por segmentos y
               brazos que acompañan la respiración. Pies
               plantados (las piernas no se tocan), sin
               traslación ni escala: el contacto con la placa
               y la cara/mofletes aprobados no se mueven. Cada
               entrada guarda la cuaternión de reposo y la del
               padre para componer en ejes del modelo sin
               deriva entre fotogramas ni al volver de caché. */
            function buildProceduralIdle(){
              try{
                inner.updateMatrixWorld(true);
                var bones=[],seenBone={};
                inner.traverse(function(o){
                  if(o.isSkinnedMesh&&o.skeleton)o.skeleton.bones.forEach(function(b){
                    if(!seenBone[b.uuid]){seenBone[b.uuid]=1;bones.push(b)}
                  });
                });
                var H=(isFinite(bindMaxY)&&bindMaxY>0)?bindMaxY:1;
                var info=bones.map(function(b){
                  var pos=new THREE.Vector3();b.getWorldPosition(pos);
                  return {bone:b,x:pos.x/H,y:pos.y/H,z:pos.z/H};
                });
                function infoOf(b){
                  for(var i=0;i<info.length;i++)if(info[i].bone===b)return info[i];
                  return null;
                }
                var earCand=info.filter(function(e){
                  return e.y>0.60&&Math.abs(e.x)>0.05&&Math.abs(e.x)<0.30&&e.z>-0.05;
                });
                var ears=[];
                [-1,1].forEach(function(side){
                  var cand=earCand.filter(function(e){return Math.sign(e.x)===side})
                    .sort(function(a,b){return a.y-b.y});
                  if(cand.length)ears.push({side:side,base:cand[0]});
                });
                if(ears.length<2)return [];
                var head=ears[0].base.bone.parent;
                if(!head||ears[1].base.bone.parent!==head)return [];
                var chest=head.parent;
                var AX=new THREE.Vector3(1,0,0),AY=new THREE.Vector3(0,1,0),AZ=new THREE.Vector3(0,0,1);
                var entries=[],byBone={};
                function add(bone,axis,amp,speed,phase,twitch,twitchPhase){
                  if(!bone)return;
                  var en=byBone[bone.uuid];
                  if(!en){
                    var pq=new THREE.Quaternion();
                    if(bone.parent)bone.parent.getWorldQuaternion(pq);
                    en={bone:bone,base:bone.quaternion.clone(),
                        parentQ:pq,parentInvQ:pq.clone().invert(),motions:[]};
                    byBone[bone.uuid]=en;entries.push(en);
                  }
                  en.motions.push({axis:axis,amp:amp,speed:speed,phase:phase,
                    twitch:twitch||0,twitchPhase:twitchPhase||0});
                }
                function chain(root,fn){
                  (function walk(b,depth){
                    if(infoOf(b))fn(b,depth);
                    b.children.forEach(function(c){walk(c,depth+1)});
                  })(root,0);
                }
                if(chest){
                  add(chest,AX,0.035,1.9,0);
                  add(chest,AY,0.018,0.63,1.2);
                }
                add(head,AY,0.13,0.55,0.4);
                add(head,AY,0.045,1.37,2.0);
                add(head,AX,0.05,1.9,0.7);
                add(head,AZ,0.04,0.83,1.1);
                ears.forEach(function(ear){
                  chain(ear.base.bone,function(b,depth){
                    add(b,AZ,-ear.side*(0.07+depth*0.035),1.9,
                        -depth*0.55+(ear.side>0?0.35:0),
                        depth===0?-ear.side*0.16:0,ear.side>0?2.1:0.3);
                    add(b,AX,0.045+depth*0.02,1.9,0.8-depth*0.55);
                  });
                });
                var tailRoots=info.filter(function(e){
                  return Math.abs(e.x)<0.05&&e.z<-0.14&&e.y<0.42;
                }).sort(function(a,b){return b.z-a.z});
                if(tailRoots.length){
                  chain(tailRoots[0].bone,function(b,depth){
                    add(b,AY,0.06+depth*0.025,1.6,-depth*0.7);
                    add(b,AX,0.035,1.3,0.5-depth*0.6);
                  });
                }
                if(chest)chest.children.forEach(function(c){
                  var e=infoOf(c);
                  if(!e||c===head||Math.abs(e.x)<0.04)return;
                  var side=Math.sign(e.x);
                  chain(c,function(b,depth){
                    add(b,AX,0.06+depth*0.02,1.9,0.5-depth*0.4);
                    add(b,AZ,-side*0.04,1.9,0.3-depth*0.4);
                  });
                });
                return entries;
              }catch(err){return []}
            }
            var idleCfg=modelCfg(p);
            var swayBones=(!clip&&idleCfg&&idleCfg.proceduralIdle)
              ?buildProceduralIdle():[];
            /* Caja y eje medidos sobre una muestra pequeña de
               vértices ya deformados por los huesos en la pose
               idle (máx. ~1.500 por malla, vectores reutilizados,
               sin asignaciones por vértice): Box3.setFromObject
               ignora el skinning y la cola hacía flotar el modelo.
               El eje es el centro de masa de la muestra, no el
               centro de la caja, igual que con el sprite. */
            var tmpV=new THREE.Vector3(),skinV=new THREE.Vector3(),boneV=new THREE.Vector3(),boneM=new THREE.Matrix4();
            function collectPts(){
            inner.updateMatrixWorld(true);
            var ptsX=[],ptsY=[],ptsZ=[];
            inner.traverse(function(o){
              if(!o.isMesh||o.visible===false||!o.geometry||!o.geometry.attributes.position)return;
              var pos=o.geometry.attributes.position;
              var sIdx=o.geometry.attributes.skinIndex,sW=o.geometry.attributes.skinWeight;
              var skinned=o.isSkinnedMesh&&o.skeleton&&sIdx&&sW;
              if(skinned)o.skeleton.update();
              var stride=Math.max(1,Math.floor(pos.count/1500));
              for(var vi=0;vi<pos.count;vi+=stride){
                tmpV.set(pos.getX(vi),pos.getY(vi),pos.getZ(vi));
                if(skinned){
                  tmpV.applyMatrix4(o.bindMatrix);
                  skinV.set(0,0,0);
                  /* OJO: BufferAttribute de three r147 NO tiene
                     getComponent(i,k); el fallback anterior leía
                     sW.array[vi*4+k] sobre el buffer interleaved
                     crudo (posiciones/normales/uv mezclados como
                     pesos e índices de hueso), la mayoría de puntos
                     salían NaN y la caja medida era falsa: Dragonair
                     medía 3,3×10,6 en vez de 4,5×6,4, salía pequeño
                     y flotando sobre el pedestal. getX/getY/getZ/getW
                     sí existen en BufferAttribute e
                     InterleavedBufferAttribute y desnormalizan los
                     pesos enteros. Se normaliza además por la suma,
                     válido si ya vienen en float. */
                  var ws=[sW.getX(vi),sW.getY(vi),sW.getZ(vi),sW.getW(vi)];
                  var bis=[sIdx.getX(vi),sIdx.getY(vi),sIdx.getZ(vi),sIdx.getW(vi)];
                  var wSum=0;
                  for(var k=0;k<4;k++)if(ws[k]>0)wSum+=ws[k];
                  if(wSum>0)for(var k2=0;k2<4;k2++){
                    var bi=bis[k2];
                    if(ws[k2]>0&&bi>=0&&bi<o.skeleton.bones.length){
                      boneM.fromArray(o.skeleton.boneMatrices,bi*16);
                      skinV.addScaledVector(boneV.copy(tmpV).applyMatrix4(boneM),ws[k2]/wSum);
                    }
                  }
                  tmpV.copy(skinV).applyMatrix4(o.bindMatrixInverse);
                }
                tmpV.applyMatrix4(o.matrixWorld);
                if(isFinite(tmpV.x)&&isFinite(tmpV.y)&&isFinite(tmpV.z)){
                  ptsX.push(tmpV.x);ptsY.push(tmpV.y);ptsZ.push(tmpV.z);
                }
              }
            });
            return {x:ptsX,y:ptsY,z:ptsZ};
            }
            var pts0=collectPts();
            var ptsX=pts0.x,ptsY=pts0.y,ptsZ=pts0.z;
            /* Caja robusta por percentiles: unos pocos vértices
               atípicos (huesos de luz, efectos) no deben encoger
               al protagonista ni despegarlo de su base. */
            if(expectedTex>0&&loadedTex===0)throw new Error('las texturas del modelo no cargaron');
            if(ptsX.length<8)throw new Error('bbox');
            function pct(arr,q){var a=arr.slice().sort(function(m,n){return m-n});
              return a[clamp(Math.floor(q*(a.length-1)),0,a.length-1)]}
            var minX=pct(ptsX,0.004),maxX=pct(ptsX,0.996);
            var minY=pct(ptsY,0.004),maxY=pct(ptsY,0.996);
            var minZ=pct(ptsZ,0.004),maxZ=pct(ptsZ,0.996);
            var size=new THREE.Vector3(maxX-minX,maxY-minY,maxZ-minZ);
            if(!isFinite(size.x)||size.x<=0||size.y<=0)throw new Error('bbox');
            var axisX=clamp(pct(ptsX,0.5),minX,maxX);
            var axisZ=clamp(pct(ptsZ,0.5),minZ,maxZ);
            /* PIPELINE, apoyo en placa: el origen Y del modelo es
               su punto de contacto. Anclarlo al percentil 0,4%
               dejaba la parte baja real (plantas, garras, panza)
               POR DEBAJO del origen, es decir, dentro de la placa
               de presentación (Bulbasaur, aprobado en cara, se
               hundía así). El contacto es el mínimo verdadero de
               la muestra, con tope robusto del 1,5% de la altura
               para que un vértice atípico (efecto, hueso de luz)
               no lo deje flotando. La holgura fina de reposo y el
               balanceo que nunca baja de la placa viven en el
               bucle de render (restLift de MODEL_PIPELINE). */
            var absMinY=Infinity;
            for(var pyi=0;pyi<ptsY.length;pyi++)if(ptsY[pyi]<absMinY)absMinY=ptsY[pyi];
            var contactY=minY-clamp(minY-absMinY,0,size.y*0.015);
            /* PIPELINE, cycleContact: especies que vuelan en su
               idle GO (Pidgeot, Fearow) bajan las alas bajo el
               nivel de las patas y su raíz desciende durante el
               ciclo; medir el contacto solo en el primer
               fotograma las dejaba medio cuerpo bajo el disco
               de la placa, cortadas por él (puerta de Nacho:
               Fearow por debajo de la placa). La especie
               inscrita con cycleContact mide contacto, altura
               y envergadura muestreando el ciclo idle completo
               en 25 fases: ninguna fase baja de la placa y se
               presenta en vuelo deliberado sobre su sombra,
               como en GO. Solo donde se declara: en tierra el
               contacto de un fotograma es el reposo correcto y
               el de ciclo la dejaría flotando. */
            var cycleCfg=modelCfg(p);
            if(cycleCfg&&cycleCfg.cycleContact&&mixer&&clip&&clip.duration>0){
              var frames=[];
              for(var cs=0;cs<25;cs++){
                var ct=clip.duration*cs/25;
                if(mixer.setTime)mixer.setTime(ct);
                else{action.time=ct;mixer.update(0.0001)}
                var cp=collectPts();
                if(cp.y.length<8)continue;
                var cMinY=pct(cp.y,0.004),cMaxY=pct(cp.y,0.996);
                var cAbs=Infinity;
                for(var ci=0;ci<cp.y.length;ci++)if(cp.y[ci]<cAbs)cAbs=cp.y[ci];
                var cContact=cMinY-clamp(cMinY-cAbs,0,(cMaxY-cMinY)*0.015);
                frames.push({contact:cContact,top:cMaxY,
                  w:pct(cp.x,0.996)-pct(cp.x,0.004),
                  d:pct(cp.z,0.996)-pct(cp.z,0.004)});
                if(cContact<contactY)contactY=cContact;
              }
              frames.forEach(function(f){
                if(f.top-contactY>size.y)size.y=f.top-contactY;
                if(f.w>maxX-minX){minX=axisX-f.w/2;maxX=axisX+f.w/2}
                if(f.d>maxZ-minZ){minZ=axisZ-f.d/2;maxZ=axisZ+f.d/2}
              });
              size.x=maxX-minX;size.z=maxZ-minZ;
              if(mixer.setTime)mixer.setTime(0.001);
              else{action.time=0;mixer.update(0.001)}
            }
            inner.position.set(-axisX,-contactY,-axisZ);
            var root=new THREE.Group();root.add(inner);
            resolve({root:root,inner:inner,size:size,
              fitW:2*Math.max(axisX-minX,maxX-axisX),
              fitD:2*Math.max(axisZ-minZ,maxZ-axisZ),
              /* Desplazamiento del centro de la caja respecto al
                 eje: al orbitar se compensa para que el modelo
                 entero quede centrado sobre el pedestal (la cola
                 de Nidoking lo sacaba de la escena en perfil). */
              dx:(minX+maxX)/2-axisX,dz:(minZ+maxZ)/2-axisZ,
              mixer:mixer,action:action,sway:swayBones,
              life:(!clip&&idleCfg&&idleCfg.proceduralLife)});
          }catch(err){reject(new Error('El modelo local no es válido: '+((err&&err.message)||err)))}
        },function(err){
          if(settled)return;settled=true;clearTimeout(timer);
          reject(new Error('El modelo local no se pudo interpretar'));
        });
      }catch(err){
        if(!settled){settled=true;clearTimeout(timer);reject(err)}
      }
    });
  }
  /* MODELOS 3D DE POKÉMON GO, DENTRO DEL ARTEFACTO.
     Regla de Nacho, innegociable: los modelos son los de
     Pokémon GO, donde se ven perfectos. Fuente: PokeMiners/
     pogo_assets, «3D Assets/Pokemon/pmXXXX_00_Rig» (FBX rig +
     texturas PNG). #001 Bulbasaur, verificado en la fuente:
     pm0001_00_Rig contiene solo pm0001_00_BodyAll1.png
     (1024×512), pm0001_00_Eye1.png (256×512, atlas de
     expresiones) y pm0001_00_Rig.fbx; el GLB local embebe
     esas dos texturas con esos mismos nombres. Convertidos
     offline a GLB local en
     /models/regular/ — el runtime bloquea el fetch
     externo, así que nada de hosts de fuera. Cada GLB lleva
     sus texturas GO embebidas y su animación idle del juego
     (waitA01 / ba10_waitA01) cuando el FBX la trae; 16 especies
     (Charmander, Pikachu, Mewtwo, Eevee y sus evoluciones…)
     vienen sin animación en la fuente y se muestran en su pose
     de reposo GO. Conversión cuidada para que se vean como en
     GO: fuera el color de vértice (es máscara del shader de
     GO, no tinte: pintaba el modelo de negro/verde), materiales
     opacos (el alfa de la textura GO también es máscara: en
     BLEND las especies salían invisibles a trozos), la cara se
     separa a su hoja de ojos/cara cuando el FBX la trae en el
     mismo material (UV desplazada una página), fuera la
     cáscara «Beto» de Grimer/Muk y la llama de fuego emisiva
     (su textura GO es máscara RGB del shader). GLB optimizados
     para cargar rápido: texturas WebP, pesos/normales/rotaciones
     cuantizados y JSON podado — ~30 MB en total, mediana
     ~0,2 MB por especie, carga perezosa con vecinas precargadas
     ya parseadas. El shiny es el mismo GLB con las texturas shiny GO de los
     bundles addressables oficiales de Niantic aplicadas página
     a página (ver SHINY_MODELS). Three.js y GLTFLoader locales, sin Draco,
     sin worker, sin red. */
  function modelUrl(p,shiny){
    var url=shiny&&SHINY_MODELS[p.id]
      ?'/models/shiny/'+p.id+'.glb'
      :'/models/regular/'+p.id+'.glb';
    /* Especie inscrita en el pipeline: URL versionada para que
       una caché HTTP vieja nunca sirva el modelo anterior a su
       corrección (la prueba de golpe #003–#009 se vio sin
       aplicar en el dispositivo de Nacho pese a estar en el
       registro; en carga fresca la cara salía compuesta). */
    if(MODEL_PIPELINE[p.id])url+='?v=perf-7';
    return url;
  }
  var modelLibsPromise=null;
  function loadScriptOnce(src){
    return new Promise(function(resolve,reject){
      var s=document.createElement('script');
      s.src=src;s.onload=function(){resolve()};s.onerror=function(){reject(new Error('No se pudo cargar '+src))};
      document.head.appendChild(s);
    });
  }
  function ensureModelLibs(){
    if(typeof THREE!=='undefined'&&THREE.GLTFLoader)return Promise.resolve();
    if(!modelLibsPromise){
      modelLibsPromise=loadScriptOnce('/expedicion/gltf-loader.min.js?v=perf-7')
        .catch(function(err){modelLibsPromise=null;throw err});
    }
    return modelLibsPromise;
  }
  /* Una sola promesa por especie+variante: si la vecina ya se
     estaba precargando, navegar a ella espera a esa misma carga
     en vez de empezar otra. El resultado parseado queda en
     modelCache (LRU de 7: actual, vecinas y variante). */
  function getModelEntry(p,shiny,seq,attempt){
    var key=p.id+(shiny?'-shiny':'');
    if(modelCache[key])return Promise.resolve(modelCache[key]);
    if(modelPromiseCache[key])return modelPromiseCache[key];
    var url=modelUrl(p,shiny);
    var promise=fetchModelBytes(url,p,seq,attempt).then(function(buf){
      return parseModelBytes(buf,p,seq,url);
    }).then(function(entry){
      entry.key=key;
      modelCache[key]=entry;
      modelCacheOrder=modelCacheOrder.filter(function(k){return k!==key});
      modelCacheOrder.push(key);
      while(modelCacheOrder.length>7){
        var oldKey=modelCacheOrder.shift();
        if(oldKey!==key&&modelCache[oldKey]&&modelCache[oldKey].root!==modelObj){
          disposeModelEntry(modelCache[oldKey]);delete modelCache[oldKey];
        }
      }
      delete modelPromiseCache[key];
      return entry;
    }).catch(function(err){
      delete modelPromiseCache[key];
      throw err;
    });
    modelPromiseCache[key]=promise;
    return promise;
  }
  function loadModel(p,opts){
    opts=opts||{};
    ensure();
    abortModelFetch('cancel');
    var seq=++modelSeq;
    var attempt=opts.attempt||1;
    modelForceRegular=!!opts.forceRegular;
    var shinyWanted=!!window.shinyOn;
    var shiny=shinyWanted&&!modelForceRegular;
    if(liveEl)liveEl.classList.toggle('shiny',shinyWanted);
    if(shinyWanted&&!modelForceRegular&&!SHINY_MODELS[p.id]){
      /* Cobertura honesta: si la textura shiny GO de esta especie
         no está en la fuente, se dice tal cual, se muestra la
         miniatura shiny y se ofrece el modelo GO normal. Nada de
         filtros de color ni modelos de otra colección. */
      fallbackModel(p,'La textura shiny de Pokémon GO de '+p.name+' no está en la fuente · miniatura shiny',{
        action:'Ver modelo normal',
        onAction:function(){animLabel();loadModel(p,{forceRegular:true,appear:true})},
        hideAfter:16000
      });
      return;
    }
    if(typeof THREE==='undefined'){
      fallbackModel(p,'El motor 3D no llegó a cargar · sprite animado de '+p.name);
      return;
    }
    var key=p.id+(shiny?'-shiny':'');
    if(modelCache[key]){modelLoading=false;modelCache[key].key=key;applyModel(modelCache[key],p,seq,opts);return}
    modelLoading=true;animLabel();
    /* Mientras el modelo llega no hay sprite protagonista: el
       héroe anterior se retira y quedan el hábitat, el pedestal
       y el estado de carga. El sprite 2D es de las miniaturas. */
    if(modelKeyApplied!==key){
      if(modelObj&&modelGroup)modelGroup.remove(modelObj);
      modelObj=null;modelVisible=false;modelKeyApplied='';
    }
    if(mainImg)mainImg.style.visibility='hidden';
    showModelLoading(p,0.04);
    var start=function(){
      getModelEntry(p,shiny,seq,attempt).then(function(entry){
        if(seq!==modelSeq)return;
        applyModel(entry,p,seq,opts);
      }).catch(function(err){
        if(seq!==modelSeq||(err&&err.message==='cancel'))return;
        var why=(err&&err.message)?err.message:'Error de carga';
        if(/failed to fetch|networkerror|load failed/i.test(why))why='el archivo local del modelo no respondió';
        if(attempt<2){
          setTimeout(function(){
            if(seq===modelSeq)loadModel(p,{attempt:attempt+1,forceRegular:modelForceRegular,appear:opts.appear});
          },700);
          return;
        }
        fallbackModel(p,'No se pudo cargar el modelo 3D de '+p.name+' ('+why+') · sprite animado');
      });
    };
    if(!THREE.GLTFLoader){
      /* Respaldo si el script del visor no llegó: traerlo y seguir,
         con el mismo placeholder, sin texto técnico en escena. */
      ensureModelLibs().then(function(){
        if(seq===modelSeq)start();
      }).catch(function(){
        if(seq===modelSeq)fallbackModel(p,'El cargador 3D no llegó a cargar · sprite animado de '+p.name);
      });
      return;
    }
    start();
  }
  function resize(){
    var w=hv.clientWidth,h=hv.clientHeight;if(!w||!h)return;
    /* Las etiquetas de escena nacen con la ficha oculta (ancho 0):
       se reescriben con el tamaño real para que en escritorio digan
       «Barrido de cámara / Vista trasera / Ver modelo 3D». */
    if(sweepStart<0)sweepLabel();
    updateBackBtn();animLabel();
    if(renderer){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
    if(fxCanvas){var dpr=Math.min(window.devicePixelRatio||1,2);fxCanvas.width=w*dpr;fxCanvas.height=h*dpr;if(fxCtx)fxCtx.setTransform(dpr,0,0,dpr,0,0)}
    sizeSprite();resizeModel();
  }
  window.addEventListener('resize',resize);
  if(window.visualViewport)window.visualViewport.addEventListener('resize',resize);
  window.addEventListener('orientationchange',function(){setTimeout(resize,250)});

  /* ================= ATAQUES ================= */
  var particles=[],fxRings=[],slashes=[],atk=null,shakeAmp=0;
  var audioCtx=null,noiseBuf=null;
  function ensureAudio(){
    try{
      if(!audioCtx){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;audioCtx=new AC()}
      if(audioCtx.state==='suspended')audioCtx.resume();
      if(!noiseBuf){noiseBuf=audioCtx.createBuffer(1,audioCtx.sampleRate,audioCtx.sampleRate);
        var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}
      return audioCtx;
    }catch(e){return null}
  }
  function playNoise(dur,ftype,f0,f1,gain,delay){
    var ac=ensureAudio();if(!ac)return;
    var t=ac.currentTime+(delay||0);
    var src=ac.createBufferSource();src.buffer=noiseBuf;src.loop=true;
    var fl=ac.createBiquadFilter();fl.type=ftype;fl.frequency.setValueAtTime(f0,t);
    fl.frequency.exponentialRampToValueAtTime(Math.max(40,f1),t+dur);
    var g=ac.createGain();g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(gain,t+0.04);
    g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    src.connect(fl);fl.connect(g);g.connect(ac.destination);
    src.start(t);src.stop(t+dur+0.05);
  }
  function playTone(type,f0,f1,dur,gain,delay){
    var ac=ensureAudio();if(!ac)return;
    var t=ac.currentTime+(delay||0);
    var o=ac.createOscillator();o.type=type;
    o.frequency.setValueAtTime(f0,t);
    o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
    var g=ac.createGain();g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(gain,t+0.03);
    g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+0.05);
  }
  function attackSound(mv,kind,arch){
    var type=mv[1],name=mv[0];
    if(name==='Salpicadura'){playNoise(0.35,'bandpass',900,500,0.16,0.25);playNoise(0.35,'bandpass',1100,600,0.14,0.75);return}
    if(name==='Transformación'){playTone('sine',500,1500,0.7,0.14,0);playTone('sine',1500,700,0.6,0.12,0.65);return}
    if(name==='Teletransporte'){playTone('sine',1400,300,0.3,0.13,0.15);playTone('sine',300,1400,0.3,0.13,0.75);return}
    if(name==='Canto'){[880,1046,1318].forEach(function(f,i){playTone('sine',f,f,0.45,0.11,i*0.32)});return}
    /* Cada coreografía suena a lo suyo, no solo a su tipo. */
    switch(arch){
      case 'skybolt':playNoise(0.12,'highpass',3000,5000,0.16,0.55);playNoise(1.1,'lowpass',900,70,0.26,0.6);playTone('sine',120,38,0.7,0.2,0.62);return;
      case 'quake':case 'eruption':case 'dig':playNoise(1,'lowpass',380,55,0.28,0.45);playTone('sine',90,34,0.9,0.24,0.45);return;
      case 'wave':case 'waterfall':playNoise(1,'bandpass',600,240,0.2,0.4);playNoise(0.7,'bandpass',1200,500,0.12,0.7);return;
      case 'tornado':case 'petalvortex':case 'leafstorm':playNoise(1.1,'bandpass',400,1900,0.16,0.35);return;
      case 'slash':case 'slashX':case 'claw':case 'windblade':playNoise(0.22,'bandpass',2600,700,0.16,0.42);if(arch!=='slash')playNoise(0.22,'bandpass',2200,600,0.14,0.56);return;
      case 'bite':playNoise(0.14,'lowpass',1400,300,0.22,0.45);playNoise(0.14,'lowpass',1100,260,0.2,0.62);return;
      case 'punch':case 'punchflurry':case 'kick':case 'headbutt':case 'hammer':case 'slap':playTone('sine',170,45,0.35,0.24,0.45);playNoise(0.25,'lowpass',1000,180,0.16,0.45);return;
      case 'shield':case 'guard':[1318,1760].forEach(function(f,i){playTone('triangle',f,f,0.5,0.1,0.3+i*0.16)});return;
      case 'heal':[880,1108,1318,1760].forEach(function(f,i){playTone('sine',f,f,0.45,0.1,0.25+i*0.15)});return;
      case 'sleep':[660,587,523].forEach(function(f,i){playTone('sine',f,f*0.94,0.55,0.09,0.3+i*0.3)});return;
      case 'coins':[1568,2093,1568,2637].forEach(function(f,i){playTone('square',f,f,0.16,0.05,0.5+i*0.13)});return;
      case 'boomerang':playNoise(0.4,'bandpass',900,2400,0.13,0.35);playNoise(0.4,'bandpass',2400,800,0.13,0.95);return;
      case 'fly':playNoise(0.8,'bandpass',500,2000,0.15,0.15);playNoise(0.5,'bandpass',2000,600,0.17,1.05);playTone('sine',150,42,0.4,0.2,1.35);return;
      case 'soundwave':[392,523,659].forEach(function(f,i){playTone('sawtooth',f,f,0.4,0.045,0.35+i*0.18)});return;
      case 'orb':case 'lob':playTone('sine',300,900,0.45,0.1,0.1);playTone('sine',140,40,0.45,0.22,0.95);playNoise(0.5,'lowpass',1200,200,0.16,0.95);return;
      case 'meteors':case 'rockfall':case 'icicles':playNoise(0.9,'bandpass',1600,500,0.13,0.5);playNoise(0.6,'lowpass',700,90,0.22,0.95);return;
      case 'moonbeam':playTone('sine',1046,1568,0.8,0.11,0.4);playTone('sine',1568,2093,0.7,0.08,0.7);return;
      case 'drain':playTone('sine',900,1400,0.6,0.1,0.8);playTone('sine',1400,900,0.5,0.08,1.2);return;
      case 'tongue':case 'vine':playNoise(0.18,'bandpass',1800,500,0.18,0.42);return;
    }
    if(kind==='status'){[880,1174,1568].forEach(function(f,i){playTone('triangle',f,f,0.4,0.1,i*0.14)});return}
    var rel=kind==='contact'?0.32:0.55;
    switch(type){
      case 'Eléctrico':playTone('square',1700,180,0.4,0.07,rel);playNoise(0.4,'highpass',2500,4000,0.1,rel);break;
      case 'Fuego':case 'Dragón':playNoise(0.85,'lowpass',1500,280,0.2,rel);break;
      case 'Agua':playNoise(0.8,'bandpass',1000,380,0.18,rel);break;
      case 'Hielo':playTone('sine',1900,2600,0.35,0.1,rel);playTone('sine',2400,3100,0.3,0.08,rel+0.12);playNoise(0.5,'highpass',5000,7000,0.06,rel);break;
      case 'Planta':case 'Bicho':playNoise(0.6,'bandpass',650,1400,0.13,rel);playTone('triangle',520,940,0.5,0.07,rel);break;
      case 'Psíquico':case 'Hada':case 'Fantasma':case 'Siniestro':playTone('sine',620,1480,0.7,0.13,rel);playTone('sine',1240,740,0.6,0.08,rel+0.1);break;
      case 'Roca':case 'Tierra':playNoise(0.7,'lowpass',420,90,0.24,rel);break;
      case 'Veneno':playNoise(0.7,'bandpass',480,900,0.13,rel);playTone('sawtooth',220,90,0.6,0.05,rel);break;
      case 'Acero':playTone('square',2300,1900,0.25,0.06,rel);playNoise(0.35,'highpass',6000,8000,0.07,rel);break;
      case 'Volador':playNoise(0.65,'bandpass',500,1800,0.15,rel);break;
      default:playNoise(0.45,'bandpass',700,1600,0.14,rel);
    }
    /* Golpe de impacto */
    playTone('sine',150,42,0.4,0.22,rel+0.28);
    playNoise(0.3,'lowpass',900,150,0.14,rel+0.28);
  }
  function spriteCenter(){
    /* El centro del protagonista sale de la zona medida de la
       escena (la misma que coloca modelo, pedestal y sombra),
       no del rect del sprite: con el modelo 3D de héroe el
       sprite está oculto y su caja ya no manda en los ataques. */
    if(!ST.zoneH)layoutStage();
    var w=ST.contentW||ST.zoneW*0.7,hh=ST.contentH||ST.zoneH*0.7;
    return {x:ST.cx,y:ST.bottom-hh/2,w:w,hh:hh};
  }
  function spawn(n,fn){var f=reduced?0.35:1;n=Math.round(n*f);for(var i=0;i<n;i++)fn(i)}
  function spriteForShape(shape,fx){
    if(shape==='leaf')return Math.random()<0.5?'leaf1':'leaf2';
    if(shape==='petal')return 'petal';
    if(shape==='chunk')return ['rock1','rock2','rock3'][Math.floor(Math.random()*3)];
    if(shape==='shard')return 'icicle';
    if(shape==='heart')return 'heart';
    if(shape==='star')return 'shine';
    if(shape==='flame')return fx&&fx.img?fx.img[0]:'fireball';
    if(fx&&fx.img)return fx.img[Math.floor(Math.random()*fx.img.length)];
    return 'wisp';
  }
  function addP(o){
    o.life=0;o.rot=Math.random()*Math.PI*2;o.vr=(Math.random()-0.5)*9;
    if(!o.img&&o.shape!=='text'&&o.shape!=='coin')o.img=spriteForShape(o.shape,atk?atk.fx:null);
    particles.push(o);
  }
  function burstAt(x,y,fx,power,spread){
    /* Impacto de juego: capas grandes — núcleo de sprites FX,
       esquirlas rápidas, anillos y onda por el suelo. */
    spawn(95+power*0.55,function(){
      var a=Math.random()*Math.PI*2,sp=(110+Math.random()*520)*(spread||1);
      addP({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-90,max:0.55+Math.random()*0.75,
        size:6.5+Math.random()*12,color:fx.c[Math.floor(Math.random()*3)],shape:fx.shape,
        img:spriteForShape(fx.shape,fx),grav:fx.grav,drag:1.5});
    });
    spawn(34,function(){
      var a=Math.random()*Math.PI*2,sp=380+Math.random()*560;
      addP({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-40,max:0.32+Math.random()*0.3,
        size:3+Math.random()*4.5,color:'#FFFFFF',shape:'spark',grav:120,drag:1.1});
    });
    fxRings.push({x:x,y:y,r:10,max:110+power*0.85,life:0,dur:0.6,color:fx.c[0],w:7});
    fxRings.push({x:x,y:y,r:5,max:66+power*0.5,life:-0.09,dur:0.55,color:fx.c[1],w:4});
    if(atk)fxRings.push({x:x,y:atk.groundY,r:16,max:150+power*0.9,life:0,dur:0.7,color:fx.c[0],w:5});
  }
  function impactFlash(color){
    if(!flashEl)return;
    hv.style.setProperty('--flash-c',color);
    flashEl.style.animation='none';void flashEl.offsetWidth;
    flashEl.style.animation='flashIn .55s ease-out both';
  }
  /* ===== CADA ATAQUE, SU COREOGRAFÍA =====
     El Pokémon mira hacia la izquierda en su sprite (como en los
     juegos, de cara al rival), así que todo ataque sale hacia
     ese lado: embestidas, rayos, orbes y zarpazos viajan en la
     dirección a la que apunta, nunca a su espalda. Y ningún
     ataque es «el mismo con otro color»: cada movimiento tiene
     su arquetipo — rayo continuo, orbe cargado, bomba en arco,
     meteoros del cielo, terremoto, ola, tornado, mordisco,
     puñetazo, vuelo, excavación… — con su gesto, su efecto y
     su sonido. */
  var ARCH_BY_NAME={
    'Salpicadura':'splash','Transformación':'morph','Teletransporte':'blink','Canto':'song','Metrónomo':'metronome',
    'Fortaleza':'shield','Defensa Férrea':'shield','Guardia Baja':'guard','Ovocuración':'heal','Somnífero':'sleep',
    'Disparo Demora':'silk','Electrotela':'web',
    'Trueno':'skybolt','Cometa Draco':'meteors','Meteoros':'meteors','Avalancha':'rockfall','Roca Afilada':'rockfall',
    'Poder Pasado':'rockfall','Chuzos':'icicles','Fuerza Lunar':'moonbeam','Ventisca':'blizzard','Liofilización':'freeze',
    'Llamarada':'firepillar','Infierno':'firepillar','Cascada':'waterfall',
    'Terremoto':'quake','Fuerza Equina':'quake','Tierra Viva':'eruption',
    'Surf':'wave','Vendaval':'tornado','Danza Pétalo':'petalvortex','Tormenta Floral':'petalvortex','Lluevehojas':'leafstorm',
    'Zumbido':'soundwave','Vozarrón':'soundwave','Canto Encantador':'soundwave','Brillo Mágico':'sparkleburst',
    'Niebla Clara':'mist','Humareda':'smoke','Bomba Imán':'magnet','Poltergeist':'polter','Chupavidas':'drain',
    'Rayo Solar':'solarbeam','Hiperrayo':'hyperbeam','Sofoco':'fireblast','Llama Final':'fireblast','Onda Ígnea':'heatwave',
    'Pulso Dragón':'pulseorbs','Pulso Umbrío':'pulseorbs','Psíquico':'psybeam','Paranormal':'psybeam','Onda Mental':'psybeam',
    'Psicocarga':'psybeam','Onda Tóxica':'poisonwave','Rayo Aurora':'aurora','Rayo Señal':'signalbeam','Triataque':'tribeam',
    'Bola Sombra':'orb','Energibola':'orb','Esfera Aural':'orb','Joya de Luz':'orb','Electrocañón':'orb','Onda Certera':'orb',
    'Bomba Lodo':'lob','Bomba Germen':'lob','Bomba Fango':'lob','Bomba Huevo':'lob','Lanzamugre':'lob','Residuos':'lob',
    'Huesomerang':'boomerang','Día de Pago':'coins','Tajo Aéreo':'windblade','Lengüetazo':'tongue','Latigazo':'vine',
    'Vuelo':'fly','Bote':'fly','Excavar':'dig',
    'Tajo Cruzado':'slashX','Tijera X':'slashX','Tajo Umbrío':'slash','Cuchillada':'slash','Hoja Aguda':'slash',
    'Psicocorte':'slash','Veneno X':'slash','Escaramuza':'slash','Concha Filo':'slash',
    'Garra Dragón':'claw','Garra Brutal':'claw',
    'Mordisco':'bite','Triturar':'bite','Hipercolmillo':'bite','Colmillo Veneno':'bite','Picadura':'bite',
    'Gancho Alto':'punch','Fuerza Bruta':'punch','A Bocajarro':'punchflurry',
    'Cabezazo Zen':'headbutt','Testarazo':'headbutt','Megacuerno':'drill','Cornada':'drill','Pico Taladro':'drill',
    'Picotazo Veneno':'peck','Acua Cola':'tailspin','Cola Férrea':'tailspin','Plancha':'flop','Rodillo de Púas':'roll',
    'Golpe Fantasma':'ghosthit','Martillazo':'hammer','Mazazo':'hammer','Espabila':'slap','Juego Sucio':'slap',
    'Ataque Óseo':'boneclub','Hueso Palo':'boneclub','Arrumaco':'nuzzle','Carantoña':'hearts',
    'Ataque Rápido':'dash','Velocidad Extrema':'dash','Finta':'dash','Golpe Bajo':'dash'
  };
  function moveArch(mv){
    var n=mv[0];
    if(ARCH_BY_NAME[n])return ARCH_BY_NAME[n];
    if(n.indexOf('Puño')===0)return 'punch';
    if(n.indexOf('Patada')===0)return 'kick';
    if(n.indexOf('Tajo')===0)return 'slash';
    if(n.indexOf('Bomba')===0)return 'lob';
    if(n.indexOf('Rayo')===0)return 'beam';
    if(n.indexOf('Pulso')===0)return 'pulseorbs';
    if(n.indexOf('Onda')===0)return 'beam';
    if(n.indexOf('Envite')===0||n.indexOf('Placaje')===0||n.indexOf('Carga')===0)return 'charge';
    if(mv[5]==='Físico')return 'charge';
    if(mv[5]==='Especial')return 'beam';
    return 'status';
  }
  function archFamily(arch){
    if(['beam','psybeam','solarbeam','hyperbeam','pulseorbs','poisonwave','aurora','signalbeam','tribeam','fireblast','heatwave'].indexOf(arch)>-1)return 'beam';
    if(['orb','lob','boomerang','coins','windblade'].indexOf(arch)>-1)return 'throw';
    if(['tongue','vine'].indexOf(arch)>-1)return 'lash';
    if(['skybolt','meteors','rockfall','icicles','moonbeam','blizzard','firepillar','waterfall','freeze'].indexOf(arch)>-1)return 'sky';
    if(['quake','eruption'].indexOf(arch)>-1)return 'ground';
    if(['wave','tornado','petalvortex','leafstorm','soundwave','sparkleburst','mist','smoke','magnet','polter','drain'].indexOf(arch)>-1)return 'summon';
    if(['status','shield','guard','heal','sleep','silk','web'].indexOf(arch)>-1)return 'status';
    if(['splash','morph','blink','song','metronome','fly','dig'].indexOf(arch)>-1)return 'special';
    return 'contact';
  }
  var ghosts=[];

  /* ===== CAPA CINEMATOGRÁFICA ESCARLATA/PÚRPURA =====
     Secuencia del juego: banner «¡X usó Y!» -> corte/zoom al
     atacante durante la carga -> descarga -> impacto con
     hitstop+shake+flash -> retorno de cámara. Sin assets del
     juego: cámara, timing y texto fieles sobre el modelo GO. */
  var svBanner=null, svCamT=null;
  function svShowBanner(p,mv){
    if(!svBanner){svBanner=document.createElement('div');svBanner.id='sv-move-banner';
      svBanner.style.cssText='position:absolute;left:50%;bottom:9%;transform:translate(-50%,16px);z-index:60;background:rgba(16,18,28,.88);color:#fff;border:2px solid rgba(255,255,255,.85);border-radius:14px;padding:10px 22px;font:700 clamp(15px,2.2vw,21px)/1.2 Archivo,system-ui,sans-serif;letter-spacing:.02em;opacity:0;transition:opacity .22s ease,transform .22s ease;pointer-events:none;white-space:nowrap;box-shadow:0 10px 34px rgba(0,0,0,.45)';
      hv.appendChild(svBanner);}
    svBanner.textContent='¡'+(p&&p.name?p.name:'Pokémon')+' usó '+mv[0]+'!';
    requestAnimationFrame(function(){svBanner.style.opacity='1';svBanner.style.transform='translate(-50%,0)'});
    clearTimeout(svCamT);svCamT=setTimeout(function(){svBanner.style.opacity='0';svBanner.style.transform='translate(-50%,16px)'},1650);
  }
  function svCamera(k){
    if(reduced||!hv)return;
    var z=1,tx2=0;
    if(k<0.18){var e=k/0.18;z=1+0.07*e;tx2=-14*e}
    else if(k<0.72){z=1.07;tx2=-14}
    else{var e2=(k-0.72)/0.28;z=1.07-0.07*e2;tx2=-14*(1-e2)}
    hv.style.setProperty('--sv-cam','scale('+z.toFixed(4)+') translateX('+tx2.toFixed(1)+'px)');
  }
  function startAttack(p,mv){
    var arch=moveArch(mv), fam=archFamily(arch);
    var kind=mv[5]==='Físico'?'contact':(mv[5]==='Especial'?'beam':'status');
    var power=mv[2]||40;
    var dur,chargeEnd,impactK;
    if(arch==='solarbeam'||arch==='hyperbeam'){dur=2500;chargeEnd=0.42;impactK=0.64}
    else if(fam==='beam'){dur=2150;chargeEnd=0.30;impactK=0.50}
    else if(fam==='throw'){dur=2050;chargeEnd=0.28;impactK=arch==='boomerang'?0.44:0.58}
    else if(fam==='lash'){dur=1600;chargeEnd=0.24;impactK=0.42}
    else if(fam==='sky'){dur=2200;chargeEnd=0.34;impactK=arch==='skybolt'?0.54:0.60}
    else if(fam==='ground'){dur=2050;chargeEnd=0.30;impactK=0.50}
    else if(fam==='summon'){dur=2100;chargeEnd=0.30;impactK=arch==='drain'?0.47:0.58}
    else if(arch==='dash'){dur=1400;chargeEnd=0.16;impactK=0.36}
    else if(arch==='flop'){dur=1800;chargeEnd=0.24;impactK=0.54}
    else if(arch==='ghosthit'){dur=1900;chargeEnd=0.24;impactK=0.57}
    else if(arch==='fly'||arch==='dig'){dur=2350;chargeEnd=0.30;impactK=arch==='fly'?0.64:0.68}
    else if(fam==='contact'){dur=1650;chargeEnd=0.20;impactK=0.42}
    else{dur=1700;chargeEnd=0.25;impactK=-1}
    if(reduced)dur=850;
    var c=spriteCenter();
    /* Dirección de la mirada: el sprite frontal mira a la
       izquierda; de espaldas, el rival queda lejos en esa misma
       dirección y más arriba, en perspectiva. */
    var dir=-1;
    /* El objetivo vive lejos, fuera del sprite y usando todo el
       escenario libre: en escritorio el impacto cae en el
       hábitat abierto a la izquierda del héroe —más allá de su
       borde, no sobre su cuerpo—, y rayos, orbes, olas, caídas
       del cielo y vórtices recorren esa distancia entera. En
       contacto el Pokémon se abalanza hasta casi el objetivo,
       sin meterse bajo el panel de identidad. */
    var stageW=hv.clientWidth,deskStage=stageW>820&&hv.clientHeight>520;
    var halfW=Math.max(60,(ST.contentW||c.w*0.82)/2);
    var farTx=deskStage
      ?clamp(c.x-halfW-stageW*0.17,104,c.x-halfW-118)
      :clamp(c.x-halfW-58,42,c.x-104);
    if(backView)farTx=Math.min(c.x-halfW-84,farTx+stageW*0.03);
    var contactLike=fam==='contact'||arch==='dash'||arch==='fly'||arch==='dig'||arch==='ghosthit';
    var lunge=deskStage?clamp((c.x-farTx)*0.55,92,258):clamp((c.x-farTx)*0.52,40,92);
    if(deskStage&&ST.zoneW)lunge=Math.min(lunge,Math.max(84,ST.zoneW/2-halfW+90));
    if(!deskStage)lunge=Math.min(lunge,Math.max(36,c.x-halfW-16));
    var tx=contactLike?Math.max(deskStage?96:36,c.x-halfW-lunge-34):farTx;
    var fx=TYPE_FX[mv[1]]||TYPE_FX.Normal;
    if(arch==='aurora')fx={c:['#6EE7B7','#A78BFA','#F9A8D4'],shape:'wisp',grav:-40};
    if(arch==='tribeam')fx={c:['#F87171','#FACC15','#38BDF8'],shape:'orb',grav:0};
    if(arch==='solarbeam')fx={c:['#FDE68A','#FFF7CC','#F59E0B'],shape:'spark',grav:0};
    if(arch==='hyperbeam')fx={c:['#FFFFFF','#FDE68A','#F59E0B'],shape:'spark',grav:0};
    if(arch==='metronome'){var types=Object.keys(TYPE_FX);fx=TYPE_FX[types[Math.floor(Math.random()*types.length)]]}
    atk={start:performance.now(),dur:dur,mv:mv,kind:kind,arch:arch,fam:fam,power:power,fx:fx,
      dir:dir,chargeEnd:chargeEnd,impactK:impactK,
      ox:c.x+dir*c.w*0.20,oy:c.y-c.hh*0.14,
      tx:tx,ty:c.y-c.hh*(backView?0.30:0.16),
      cx:c.x,cy:c.y,sw:c.w,sh:c.hh,groundY:c.y+c.hh*0.48,
      lunge:lunge,impactDone:false,impact2Done:false,spawnAcc:0,ghostAcc:0,cracks:null};
    burst=1.6;
    hv.classList.add('attacking');
    svShowBanner(p,mv);svCamera(0);
    attackSound(mv,kind,arch);
    return dur+200; /* + hitstop del impacto */
  }
  function attackMotion(k){
    var m={x:0,y:0,sx:1,sy:1,rot:0,op:1},amp=reduced?0.35:1;
    if(!atk)return m;
    var arch=atk.arch,fam=atk.fam,dir=atk.dir,lunge=atk.lunge*amp;
    var ch=atk.chargeEnd,im=atk.impactK>0?atk.impactK:0.55;
    function windup(t){m.x=-dir*24*amp*t;m.y=7*amp*t;m.sx=1+0.05*t;m.sy=1-0.09*t;m.rot=-dir*0.03*t}
    function recover(t){var e=easeOutBack(t);m.x*=(1-e);m.y*=(1-e);m.sx=1+(m.sx-1)*(1-e);m.sy=1+(m.sy-1)*(1-e);m.rot*=(1-e)}
    if(fam==='contact'||arch==='dash'){
      if(k<ch){windup(easeOut(k/ch))}
      else if(k<im){var t=easeIO((k-ch)/(im-ch));m.x=lerp(-dir*24*amp,dir*lunge,t);m.y=lerp(7*amp,-26*amp,t);m.sx=1.05+0.09*t;m.sy=0.91+0.16*t;m.rot=dir*0.07*t}
      else if(k<im+0.16){m.x=dir*lunge;m.y=-26*amp;m.sx=1.14;m.sy=1.07;m.rot=dir*0.07+Math.sin(k*90)*0.012*amp}
      else{m.x=dir*lunge;m.y=-26*amp;m.sx=1.14;m.sy=1.07;m.rot=dir*0.07;recover((k-im-0.16)/(1-im-0.16))}
      if(arch==='dash'){m.sx=1+ (m.sx-1)*1.9;m.sy=1-(1-m.sy)*0.6}
      if(arch==='tailspin'&&k>=ch&&k<im+0.2){m.rot=dir*Math.PI*2*easeIO(clamp((k-ch)/(im+0.2-ch),0,1))}
      if(arch==='roll'&&k>=ch&&k<0.78){m.rot=dir*Math.PI*4*clamp((k-ch)/0.58,0,1);m.y=-8*amp}
      if(arch==='drill'&&k>=ch&&k<im+0.16){m.rot=Math.sin(k*95)*0.15*amp;m.sx=1.2;m.sy=0.94}
      if(arch==='peck'&&k>=im-0.08&&k<im+0.22){m.x+=dir*Math.abs(Math.sin(k*70))*20*amp}
      if(arch==='punchflurry'&&k>=ch&&k<0.72){m.x=dir*(lunge*0.62+Math.sin(k*46)*24*amp);m.y=-20*amp+Math.cos(k*46)*7*amp}
      if(arch==='kick'&&k>=ch&&k<im+0.16){m.rot=dir*0.38}
      if(arch==='headbutt'&&k>=ch&&k<im+0.16){m.rot=-dir*0.22;m.y=-12*amp}
      if(arch==='hammer'&&k<ch){m.rot=-dir*0.34*easeOut(k/ch);m.y=-16*amp*easeOut(k/ch)}
      if(arch==='hammer'&&k>=ch&&k<im+0.16){m.rot=dir*0.42}
      if(arch==='flop'){
        if(k<ch){m.y=-120*amp*easeOut(k/ch);m.rot=dir*0.4*easeOut(k/ch)}
        else if(k<im){var tf=(k-ch)/(im-ch);m.x=dir*lunge*easeIO(tf);m.y=lerp(-120*amp,4*amp,tf*tf);m.rot=dir*0.4*(1-tf)}
        else if(k<im+0.18){m.x=dir*lunge;m.y=6*amp;m.sx=1.24;m.sy=0.76}
        else{m.x=dir*lunge;m.y=6*amp;m.sx=1.24;m.sy=0.76;recover((k-im-0.18)/(1-im-0.18))}
      }
      if(arch==='ghosthit'){
        if(k<0.24){windup(easeOut(k/0.24))}
        else if(k<0.42){var tg=(k-0.24)/0.18;m.op=1-tg;m.x=-dir*10*amp}
        else if(k<0.55){m.op=0;m.x=dir*lunge}
        else if(k<0.72){m.op=easeOut((k-0.55)/0.17);m.x=dir*lunge;m.rot=dir*0.1}
        else if(k<0.86){m.op=1-(k-0.72)/0.14;m.x=dir*lunge*0.4}
        else{m.op=easeOut((k-0.86)/0.14);m.x=0}
      }
      if(arch==='nuzzle'||arch==='hearts'){m.x*=0.55;m.y=-14*amp*Math.sin(Math.min(1,k*1.2)*Math.PI);m.rot=Math.sin(k*Math.PI*3)*0.05*amp}
    }else if(fam==='beam'){
      if(k<ch){var tb=k/ch;m.x=-dir*16*amp*tb;m.y=5*amp*tb;m.sx=1+0.04*tb;m.sy=1-0.05*tb;m.rot=-dir*0.04*tb;m.x+=Math.sin(k*140)*2.2*amp*tb}
      else if(k<im+0.14){var t5=(k-ch)/(im+0.14-ch);m.x=-dir*36*amp*Math.sin(Math.min(1,t5*1.5)*Math.PI/2);m.y=-6*amp;m.sx=1.05;m.sy=0.97;m.rot=-dir*0.06;m.x+=Math.sin(k*165)*2.8*amp}
      else{m.x=-dir*36*amp;m.y=-6*amp;m.sx=1.05;m.sy=0.97;m.rot=-dir*0.06;recover((k-im-0.14)/(1-im-0.14));
        if(arch==='hyperbeam'||arch==='solarbeam'){m.y+=10*amp*Math.sin(clamp((k-im-0.14)/(1-im-0.14),0,1)*Math.PI);m.sy*=0.94}}
    }else if(fam==='throw'||fam==='lash'){
      if(k<ch){var tw=easeOut(k/ch);m.x=-dir*20*amp*tw;m.y=8*amp*tw;m.sx=1+0.05*tw;m.sy=1-0.08*tw;m.rot=-dir*0.09*tw}
      else if(k<ch+0.14){var tt=easeOut((k-ch)/0.14);m.x=lerp(-dir*20*amp,dir*30*amp,tt);m.y=lerp(8*amp,-16*amp,tt);m.sx=1.1;m.sy=1.06;m.rot=dir*0.12*tt}
      else{m.x=dir*30*amp;m.y=-16*amp;m.sx=1.1;m.sy=1.06;m.rot=dir*0.12;recover(clamp((k-ch-0.14)/(1-ch-0.14),0,1))}
    }else if(fam==='sky'){
      var ts=k<ch?easeOut(k/ch):1;
      m.y=-20*amp*ts;m.rot=dir*0.09*ts;m.sx=1+0.03*ts;m.sy=1+0.03*ts;
      if(k>=im&&k<im+0.2){m.y+=Math.sin((k-im)*60)*2.4*amp}
      if(k>0.78){recover((k-0.78)/0.22)}
    }else if(fam==='ground'){
      if(k<ch){windup(easeOut(k/ch))}
      else if(k<im){var tj=(k-ch)/(im-ch);m.y=-52*amp*Math.sin(tj*Math.PI);m.x=dir*26*amp*tj;m.sy=1+0.08*Math.sin(tj*Math.PI)}
      else if(k<im+0.16){m.x=dir*26*amp;m.y=7*amp;m.sx=1.18;m.sy=0.8}
      else{m.x=dir*26*amp;m.y=7*amp;m.sx=1.18;m.sy=0.8;recover((k-im-0.16)/(1-im-0.16))}
    }else if(fam==='summon'){
      var tp=Math.sin(Math.min(1,k*1.12)*Math.PI);
      m.y=-24*amp*tp;m.x=dir*14*amp*tp;m.sx=1+0.06*tp;m.sy=1+0.06*tp;m.rot=dir*0.05*tp+Math.sin(k*Math.PI*2.4)*0.025*amp;
    }else if(arch==='fly'){
      if(k<0.3){var tf1=easeOut(k/0.3);m.y=-330*amp*tf1;m.x=dir*50*amp*tf1;m.rot=dir*0.16*tf1;m.sx=1-0.14*tf1;m.sy=1-0.14*tf1}
      else if(k<0.5){m.y=-330*amp;m.x=dir*lunge*0.92;m.sx=0.86;m.sy=0.86;m.rot=dir*0.16}
      else if(k<im){var tf2=easeIO((k-0.5)/(im-0.5));m.y=lerp(-330*amp,-24*amp,tf2);m.x=lerp(dir*lunge*0.92,dir*lunge,tf2);m.sx=lerp(0.86,1.16,tf2);m.sy=lerp(0.86,1.1,tf2);m.rot=dir*0.3*(1-tf2)}
      else if(k<im+0.16){m.x=dir*lunge;m.y=-24*amp;m.sx=1.16;m.sy=1.1}
      else{m.x=dir*lunge;m.y=-24*amp;m.sx=1.16;m.sy=1.1;recover((k-im-0.16)/(1-im-0.16))}
    }else if(arch==='dig'){
      if(k<0.24){var td=easeIO(k/0.24);m.y=74*amp*td;m.sy=1-0.24*td;m.sx=1+0.16*td;m.op=1-td}
      else if(k<0.55){m.op=0;m.y=74*amp;m.x=dir*lunge*easeIO((k-0.24)/0.31)}
      else if(k<im){var te=easeOutBack((k-0.55)/(im-0.55));m.op=clamp(te,0,1);m.x=dir*lunge;m.y=lerp(74*amp,-54*amp,te);m.sy=1.12;m.rot=dir*0.14}
      else if(k<im+0.16){m.x=dir*lunge;m.y=-10*amp}
      else{m.x=dir*lunge;m.y=-10*amp;recover((k-im-0.16)/(1-im-0.16))}
    }else if(arch==='splash'){
      var hop=Math.abs(Math.sin(k*Math.PI*2.2));
      m.y=-hop*46*amp;m.sy=1+hop*0.05;m.sx=1-hop*0.03;m.rot=Math.sin(k*Math.PI*4.4)*0.05*amp;
    }else if(arch==='morph'){
      var w=Math.sin(k*Math.PI*3);
      m.sx=1+w*0.22*amp;m.sy=1-w*0.16*amp;m.y=-Math.sin(k*Math.PI)*16*amp;
    }else if(arch==='blink'){
      if(k<0.28){m.op=1-easeIO(k/0.28);m.sx=1-0.25*(k/0.28);m.sy=1+0.2*(k/0.28)}
      else if(k<0.58){m.op=0;m.x=dir*48*amp}
      else if(k<0.82){var t7=(k-0.58)/0.24;m.op=easeOut(t7);m.x=dir*48*amp*(1-t7);m.sx=0.78+0.22*t7;m.sy=1.18-0.18*t7}
      else{m.op=1;m.x=0;m.sx=1;m.sy=1}
    }else{ /* estado, canto, metrónomo, escudo, cura… */
      var pulse=Math.sin(Math.min(1,k*1.15)*Math.PI);
      m.y=-20*amp*pulse;m.sx=1+0.06*pulse;m.sy=1+0.06*pulse;m.rot=Math.sin(k*Math.PI*2)*0.03*amp;
      if(arch==='shield'||arch==='guard'){m.x=dir*10*amp*pulse;m.sy=1-0.04*pulse}
      if(arch==='metronome'){m.rot=Math.sin(k*Math.PI*6)*0.09*amp}
    }
    return m;
  }
  function projAt(k){
    if(!atk)return null;
    var arch=atk.arch;
    if(arch==='boomerang'){
      var tb=clamp((k-atk.chargeEnd)/(0.86-atk.chargeEnd),0,1);
      var out=tb<0.5?easeOut(tb*2):1-easeIO((tb-0.5)*2);
      return {x:lerp(atk.ox,atk.tx,out),y:lerp(atk.oy,atk.ty,out)-Math.sin(out*Math.PI)*36,r:17,rot:tb*Math.PI*10};
    }
    var t=clamp((k-atk.chargeEnd)/(atk.impactK-atk.chargeEnd),0,1);
    var arc=arch==='lob'?150:(arch==='coins'?110:(arch==='windblade'?26:44));
    return {x:lerp(atk.ox,atk.tx,t),y:lerp(atk.oy,atk.ty,t)-Math.sin(t*Math.PI)*arc,
      r:arch==='orb'?13+15*clamp(k/atk.chargeEnd,0,1):15,rot:t*Math.PI*6,t:t};
  }
  function starBurst(x,y,fx,power){
    spawn(26+power*0.22,function(){
      var a=Math.random()*Math.PI*2,sp=120+Math.random()*330;
      addP({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-60,max:0.5+Math.random()*0.5,
        size:6+Math.random()*9,color:fx.c[Math.floor(Math.random()*3)],shape:'star',grav:fx.grav,drag:1.8});
    });
    fxRings.push({x:x,y:y,r:8,max:64+power*0.5,life:0,dur:0.5,color:fx.c[0],w:5});
  }
  function attackStep(now,dt){
    if(!atk)return;
    if(atk.freezeUntil&&now<atk.freezeUntil){atk.start+=dt*1000;return}
    var k=(now-atk.start)/atk.dur;
    svCamera(Math.min(1,Math.max(0,k)));
    if(k>=1){atk=null;hv.classList.remove('attacking');hv.style.removeProperty('--sv-cam');return}
    var fx=atk.fx,arch=atk.arch,fam=atk.fam,dir=atk.dir;
    var m=attackMotion(k),sx=atk.cx+m.x,sy=atk.cy+m.y;
    function pick(){return fx.c[Math.floor(Math.random()*3)]}
    /* Carga: energía que converge hacia el Pokémon (o sobre el
       objetivo cuando el ataque cae del cielo). */
    if(k<atk.chargeEnd&&(fam==='beam'||fam==='throw'||fam==='summon'||fam==='sky'||fam==='status'||arch==='song'||arch==='metronome')){
      atk.spawnAcc+=dt*(arch==='solarbeam'||arch==='hyperbeam'?190:130);
      var gx=fam==='sky'?atk.tx:atk.ox, gy=fam==='sky'?atk.ty-150:atk.oy;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        var a=Math.random()*Math.PI*2,rad=120+Math.random()*130;
        var px=gx+Math.cos(a)*rad,py=gy+Math.sin(a)*rad*0.8;
        addP({x:px,y:py,vx:(gx-px)*3.4,vy:(gy-py)*3.4,max:0.32,
          size:2.5+Math.random()*4.5,color:pick(),shape:fx.shape==='orb'?'dot':fx.shape,grav:0,drag:0});
      }
    }
    /* Descarga del rayo: chorro hacia donde mira. */
    if(fam==='beam'&&k>=atk.chargeEnd&&k<atk.impactK+0.16){
      var rate=arch==='pulseorbs'?46:(arch==='tribeam'?70:170+atk.power*1.1);
      atk.spawnAcc+=dt*rate;
      var dx=atk.tx-atk.ox,dy=atk.ty-atk.oy,dist=Math.sqrt(dx*dx+dy*dy);
      while(atk.spawnAcc>1){atk.spawnAcc--;
        var sp=dist/0.30*(0.82+Math.random()*0.4);
        var ang=Math.atan2(dy,dx)+(Math.random()-0.5)*(arch==='heatwave'?0.5:0.3);
        var shape=fx.shape;
        if(arch==='pulseorbs'||arch==='tribeam')shape='orb';
        addP({x:atk.ox,y:atk.oy,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,
          max:0.42+Math.random()*0.2,
          size:arch==='pulseorbs'?12+Math.random()*8:(6.5+Math.random()*(5+atk.power*0.05)),
          color:pick(),shape:shape,grav:fx.grav*0.35,drag:0.25});
      }
      if(arch==='psybeam'&&Math.random()<dt*9){
        var rt=Math.random();
        fxRings.push({x:lerp(atk.ox,atk.tx,rt),y:lerp(atk.oy,atk.ty,rt),r:6,max:44,life:0,dur:0.4,color:fx.c[0],w:3.5});
      }
    }
    /* Proyectil en vuelo: estela tras el orbe, la bomba o el hueso. */
    if(fam==='throw'&&k>=atk.chargeEnd&&k<0.88){
      var pr=projAt(k);
      if(pr&&k<atk.impactK+0.02||arch==='boomerang'){
        atk.spawnAcc+=dt*90;
        while(atk.spawnAcc>1){atk.spawnAcc--;
          addP({x:pr.x+(Math.random()-0.5)*14,y:pr.y+(Math.random()-0.5)*14,
            vx:-dir*(30+Math.random()*70),vy:(Math.random()-0.5)*60,max:0.4+Math.random()*0.3,
            size:3+Math.random()*5.5,color:pick(),shape:fx.shape==='orb'?'dot':fx.shape,grav:fx.grav*0.4,drag:0.6});
        }
      }
    }
    /* Caída del cielo: meteoros, rocas, carámbanos. */
    if((arch==='meteors'||arch==='rockfall'||arch==='icicles')&&k>=atk.chargeEnd&&k<0.82){
      atk.spawnAcc+=dt*(arch==='meteors'?26:20);
      while(atk.spawnAcc>1){atk.spawnAcc--;
        var fx0=atk.tx+(Math.random()-0.5)*230;
        addP({x:fx0-dir*90,y:-40-Math.random()*60,vx:dir*(150+Math.random()*120),vy:520+Math.random()*260,
          max:0.85,size:arch==='meteors'?9+Math.random()*8:8+Math.random()*9,color:pick(),
          shape:arch==='meteors'?'flame':(arch==='icicles'?'shard':'chunk'),grav:300,drag:0});
      }
    }
    /* Columnas: pilar de fuego, cascada, rayo lunar. */
    if((arch==='firepillar'||arch==='waterfall'||arch==='moonbeam')&&k>=0.42&&k<0.84){
      atk.spawnAcc+=dt*150;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        if(arch==='waterfall'||arch==='moonbeam'){
          addP({x:atk.tx+(Math.random()-0.5)*86,y:atk.ty-260-Math.random()*40,vx:(Math.random()-0.5)*30,vy:560+Math.random()*200,
            max:0.62,size:3.5+Math.random()*6,color:pick(),shape:arch==='moonbeam'?'star':'drop',grav:200,drag:0});
        }else{
          addP({x:atk.tx+(Math.random()-0.5)*92,y:atk.groundY,vx:(Math.random()-0.5)*70,vy:-330-Math.random()*260,
            max:0.72,size:6+Math.random()*9,color:pick(),shape:'flame',grav:-160,drag:0.4});
        }
      }
    }
    /* Ventisca: ráfaga horizontal que barre hacia su mirada. */
    if(arch==='blizzard'&&k>=atk.chargeEnd&&k<0.86){
      atk.spawnAcc+=dt*210;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        addP({x:atk.cx-dir*40,y:atk.cy-130+Math.random()*250,vx:dir*(430+Math.random()*330),vy:(Math.random()-0.5)*130,
          max:0.72,size:3+Math.random()*6,color:pick(),shape:Math.random()<0.5?'shard':'dot',grav:30,drag:0.1});
      }
    }
    /* Congelación: cristales que crecen en el objetivo. */
    if(arch==='freeze'&&k>=0.4&&k<0.88){
      atk.spawnAcc+=dt*60;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        addP({x:atk.tx+(Math.random()-0.5)*150,y:atk.groundY,vx:(Math.random()-0.5)*26,vy:-70-Math.random()*130,
          max:1.05,size:7+Math.random()*10,color:pick(),shape:'shard',grav:-30,drag:0.7});
      }
    }
    /* Vórtices: tornado, pétalos, hojas. */
    if((arch==='tornado'||arch==='petalvortex'||arch==='leafstorm')&&k>=atk.chargeEnd&&k<0.88){
      atk.spawnAcc+=dt*150;
      var baseA=now*0.011;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        var hh=Math.random(),ang=baseA+hh*7+Math.random()*0.7,rad=16+hh*74;
        addP({x:atk.tx+Math.cos(ang)*rad,y:atk.groundY-hh*250,vx:-Math.sin(ang)*190,vy:-60-Math.random()*90,
          max:0.55+Math.random()*0.4,size:arch==='tornado'?4+Math.random()*6:6+Math.random()*7,color:pick(),
          shape:arch==='tornado'?'wisp':(arch==='petalvortex'?'petal':'leaf'),grav:-40,drag:0.3});
      }
    }
    /* Ola, niebla, humo, destellos, imán, poltergeist, drenaje. */
    if(arch==='wave'&&k>=atk.chargeEnd&&k<0.8){
      atk.spawnAcc+=dt*130;
      var wt=clamp((k-atk.chargeEnd)/0.34,0,1),wx=lerp(atk.cx-dir*30,atk.tx,wt);
      while(atk.spawnAcc>1){atk.spawnAcc--;
        addP({x:wx+(Math.random()-0.5)*40,y:atk.groundY-Math.random()*120,vx:dir*(120+Math.random()*180),vy:-90-Math.random()*190,
          max:0.7,size:3.5+Math.random()*6,color:pick(),shape:Math.random()<0.4?'bubble':'drop',grav:520,drag:0.2});
      }
    }
    if((arch==='mist'||arch==='smoke')&&k>=0.36&&k<0.9){
      atk.spawnAcc+=dt*70;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        addP({x:atk.tx+(Math.random()-0.5)*190,y:atk.ty+(Math.random()-0.5)*130,vx:dir*(24+Math.random()*50),vy:-24-Math.random()*44,
          max:1.25,size:13+Math.random()*17,color:pick(),shape:'wisp',grav:-26,drag:0.5});
      }
    }
    if((arch==='magnet'||arch==='polter')&&k>=atk.chargeEnd&&k<atk.impactK){
      atk.spawnAcc+=dt*44;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        var ma=Math.random()*Math.PI*2,mr=130+Math.random()*90;
        var mx0=atk.tx+Math.cos(ma)*mr,my0=atk.ty+Math.sin(ma)*mr*0.75;
        addP({x:mx0,y:my0,vx:(atk.tx-mx0)*2.7,vy:(atk.ty-my0)*2.7,max:0.42,
          size:5+Math.random()*7,color:pick(),shape:arch==='polter'?'chunk':'orb',grav:0,drag:0});
      }
    }
    if(arch==='drain'&&k>=atk.impactK&&k<0.92){
      atk.spawnAcc+=dt*60;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        addP({x:atk.tx+(Math.random()-0.5)*60,y:atk.ty+(Math.random()-0.5)*70,
          vx:(sx-atk.tx)*1.9,vy:(sy-atk.ty)*1.9-40,max:0.55,
          size:5+Math.random()*6,color:'#A3E635',shape:'orb',grav:-30,drag:0});
      }
    }
    /* Estela elemental al embestir, deslizarse o rodar. */
    if((arch==='charge'||arch==='dash'||arch==='roll'||arch==='ghosthit')&&k>=atk.chargeEnd&&k<atk.impactK+0.1){
      atk.spawnAcc+=dt*120;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        addP({x:sx-dir*atk.sw*0.3+(Math.random()-0.5)*36,y:sy+(Math.random()-0.5)*atk.sh*0.6,
          vx:-dir*(90+Math.random()*170),vy:(Math.random()-0.5)*90,max:0.5+Math.random()*0.35,
          size:3.5+Math.random()*6.5,color:pick(),shape:fx.shape,grav:fx.grav*0.4,drag:0.8});
      }
      atk.ghostAcc+=dt;
      if((arch==='dash'||arch==='ghosthit')&&atk.ghostAcc>0.045){
        atk.ghostAcc=0;
        ghosts.push({x:sx,y:sy,w:atk.sw,h:atk.sh,life:0,max:0.34});
      }
    }
    /* Polvo al excavar, aterrizar o aplastar. */
    if(((arch==='dig'&&k>0.16&&k<0.8)||(arch==='flop'&&k>atk.impactK&&k<atk.impactK+0.2)||(fam==='ground'&&k>atk.impactK&&k<atk.impactK+0.24))){
      atk.spawnAcc+=dt*110;
      var dustX=arch==='dig'?sx:atk.tx;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        addP({x:dustX+(Math.random()-0.5)*110,y:atk.groundY-4,vx:(Math.random()-0.5)*260,vy:-60-Math.random()*190,
          max:0.65+Math.random()*0.4,size:4+Math.random()*7,color:'#D8B45A',shape:'chunk',grav:560,drag:0.5});
      }
    }
    /* Estado, canto, escudo, cura, sueño, corazones. */
    if((fam==='status'||arch==='song'||arch==='metronome'||arch==='nuzzle'||arch==='hearts')&&k>0.12&&k<0.85){
      atk.spawnAcc+=dt*66;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        var a2=Math.random()*Math.PI*2,rad2=30+Math.random()*105;
        if(arch==='song'||arch==='soundwave'){
          addP({x:sx+Math.cos(a2)*rad2,y:sy+36,vx:dir*(40+Math.random()*60),vy:-80-Math.random()*66,
            max:1.15,size:18+Math.random()*14,color:pick(),shape:'text',ch:'♪',grav:-30,drag:0.4});
        }else if(arch==='heal'){
          addP({x:sx+(Math.random()-0.5)*130,y:sy+56-Math.random()*30,vx:(Math.random()-0.5)*30,vy:-85-Math.random()*70,
            max:1,size:15+Math.random()*11,color:'#4ADE80',shape:'text',ch:'+',grav:-40,drag:0.4});
        }else if(arch==='sleep'){
          addP({x:atk.tx+(Math.random()-0.5)*150,y:atk.ty+30,vx:(Math.random()-0.5)*36,vy:-55-Math.random()*55,
            max:1.3,size:14+Math.random()*13,color:'#A7F3D0',shape:'text',ch:'Z',grav:-24,drag:0.4});
        }else if(arch==='hearts'||arch==='nuzzle'){
          addP({x:sx+dir*40+(Math.random()-0.5)*70,y:sy-30,vx:dir*(50+Math.random()*80),vy:-70-Math.random()*80,
            max:0.95,size:7+Math.random()*8,color:'#F472B6',shape:'heart',grav:-50,drag:0.4});
        }else{
          addP({x:sx+Math.cos(a2)*rad2,y:sy+52-Math.random()*30,vx:(Math.random()-0.5)*44,vy:-92-Math.random()*92,
            max:0.9+Math.random()*0.5,size:3+Math.random()*6,
            color:arch==='metronome'?['#FF6B1A','#FFCB05','#4ADE80','#38BDF8','#F472B6'][Math.floor(Math.random()*5)]:pick(),
            shape:fx.shape,grav:-60,drag:0.5});
        }
      }
      if(Math.random()<dt*3.2)fxRings.push({x:sx,y:sy+28,r:14,max:128,life:0,dur:0.85,color:fx.c[0],w:3.5});
    }
    if(arch==='soundwave'&&k>=atk.chargeEnd&&k<0.85&&Math.random()<dt*7){
      var swT=clamp((k-atk.chargeEnd)/(atk.impactK-atk.chargeEnd),0,1);
      fxRings.push({x:lerp(sx+dir*70,atk.tx,swT),y:lerp(sy-16,atk.ty,swT),r:12,max:118,life:0,dur:0.62,color:fx.c[0],w:4});
    }
    /* Salpicadura: gotas en cada salto. */
    if(arch==='splash'&&((k>0.2&&k<0.3)||(k>0.62&&k<0.72))){
      atk.spawnAcc+=dt*220;
      while(atk.spawnAcc>1){atk.spawnAcc--;
        addP({x:sx+(Math.random()-0.5)*130,y:atk.groundY-8,vx:(Math.random()-0.5)*230,vy:-190-Math.random()*230,
          max:0.75,size:3+Math.random()*5.5,color:TYPE_FX.Agua.c[Math.floor(Math.random()*3)],shape:'drop',grav:680,drag:0.2});
      }
    }
    if(arch==='morph'&&Math.random()<dt*4.5){
      var cols=['#FF6B1A','#FFCB05','#4ADE80','#38BDF8','#A78BFA','#F472B6'];
      fxRings.push({x:sx,y:sy,r:16,max:150,life:0,dur:0.8,color:cols[Math.floor(Math.random()*6)],w:4});
    }
    /* ===== Impacto ===== */
    if(atk.impactK>0&&k>=atk.impactK&&!atk.impactDone){
      atk.impactDone=true;
      var big=atk.power>=100;
      if(arch==='slash'||arch==='slashX'||arch==='claw'||arch==='windblade'){
        var nSlash=arch==='claw'?3:(arch==='slashX'||arch==='windblade'?2:1);
        for(var si=0;si<nSlash;si++){
          slashes.push({x:atk.tx+(arch==='claw'?(si-1)*34:0),y:atk.ty+(arch==='claw'?(si-1)*15:0),
            life:0,dur:0.4,delay:si*0.05,color:fx.c[1],
            img:arch==='claw'?(si%2?'rightclaw':'leftclaw'):(si%2?'rightslash':'leftslash'),
            ang:arch==='slashX'?(si===0?0.8:-0.8):0.62});
        }
        burstAt(atk.tx,atk.ty,fx,atk.power*0.55,0.8);
      }else if(arch==='bite'){
        atk.jawUntil=now+430;
        burstAt(atk.tx,atk.ty,fx,atk.power*0.6,0.75);
      }else if(arch==='punch'||arch==='punchflurry'||arch==='kick'||arch==='headbutt'||arch==='slap'||arch==='hammer'||arch==='boneclub'){
        popFx(arch==='kick'?'foot':(arch==='boneclub'?'bone':'fist'),atk.tx,atk.ty,280,dir*0.25,null,560);
        popFx('impact',atk.tx,atk.ty,350,0,'lighter',540);
        starBurst(atk.tx,atk.ty,fx,atk.power);
      }else if(arch==='quake'||arch==='eruption'){
        atk.cracks=[];
        for(var ci=0;ci<7;ci++){
          var cx0=lerp(sx,atk.tx,ci/6),pts=[[cx0,atk.groundY]],px=cx0,py=atk.groundY;
          for(var cj=0;cj<4;cj++){px+=dir*(16+Math.random()*30);py+=(Math.random()-0.32)*15;pts.push([px,py])}
          atk.cracks.push(pts);
        }
        burstAt(atk.tx,atk.groundY-16,fx,atk.power,1.15);
        if(arch==='eruption')burstAt(atk.tx,atk.ty,TYPE_FX.Fuego,atk.power,0.9);
      }else if(arch==='skybolt'){
        atk.boltUntil=now+520;
        popFx('lightning',atk.tx,atk.ty-150,430,0,'lighter',640);
        burstAt(atk.tx,atk.ty,fx,atk.power,1.1);
        impactFlash('#FDE68A');
      }else if(arch==='sparkleburst'){
        starBurst(atk.tx,atk.ty,fx,atk.power);
        spawn(30,function(){addP({x:atk.tx+(Math.random()-0.5)*170,y:atk.ty+(Math.random()-0.5)*150,
          vx:(Math.random()-0.5)*90,vy:-50-Math.random()*90,max:0.9,size:7+Math.random()*9,
          color:pick(),shape:'star',grav:-40,drag:0.6})});
      }else if(arch==='orb'||arch==='lob'||arch==='coins'){
        popFx('impact',atk.tx,atk.ty,340+atk.power*1.0,Math.random()*0.8,'lighter',580);
        burstAt(atk.tx,atk.ty,fx,atk.power*1.15,1.05);
        if(arch==='coins')spawn(22,function(){addP({x:atk.tx+(Math.random()-0.5)*90,y:atk.ty-30,
          vx:(Math.random()-0.5)*260,vy:-160-Math.random()*190,max:0.95,size:6+Math.random()*5,
          color:'#FACC15',shape:'coin',grav:640,drag:0.25})});
      }else if(fam!=='status'){
        popFx(arch==='moonbeam'?'moon':(arch==='soundwave'?'sound':'impact'),
          atk.tx,arch==='moonbeam'?atk.ty-220:atk.ty,arch==='moonbeam'?240:330+atk.power*0.9,0,'lighter',620);
        burstAt(atk.tx,atk.ty,fx,atk.power,1);
      }
      impactFlash(fx.c[0]);
      shakeAmp=reduced?0:clamp(4+atk.power*0.065+(arch==='quake'||arch==='skybolt'?4.5:0),4.5,15);
      burst=2.4;
      /* Hitstop: el tiempo se congela un instante en el golpe,
         como en los juegos, y suena el impacto de verdad. */
      if(!reduced)atk.freezeUntil=now+(big?150:105);
      playTone('sine',160,38,0.42,0.26,0);
      playNoise(0.34,'lowpass',1100,140,0.18,0);
    }
    /* Segundo golpe del hueso que vuelve. */
    if(arch==='boomerang'&&k>=0.72&&!atk.impact2Done){
      atk.impact2Done=true;
      burstAt(atk.tx,atk.ty,fx,atk.power*0.8,0.85);
      shakeAmp=reduced?0:4.5;
    }
  }
  function drawFx(dt){
    if(!fxCtx)return;
    var w=hv.clientWidth,h=hv.clientHeight;
    fxCtx.clearRect(0,0,w,h);
    var now=performance.now();
    /* Estelas fantasma de los desplazamientos veloces. */
    ghosts=ghosts.filter(function(g){return g.life<g.max});
    ghosts.forEach(function(g){
      g.life+=dt;
      if(mainImg&&mainImg.naturalWidth){
        fxCtx.save();fxCtx.globalAlpha=0.34*(1-g.life/g.max);
        fxCtx.drawImage(mainImg,g.x-g.w/2,g.y-g.h/2,g.w,g.h);
        fxCtx.restore();
      }
    });
    if(atk){
      var k=(now-atk.start)/atk.dur,arch=atk.arch,fam=atk.fam,dir=atk.dir;
      var m=attackMotion(clamp(k,0,1)),sx=atk.cx+m.x,sy=atk.cy+m.y;
      /* Carga visible: un núcleo de energía crece sobre el
         Pokémon (o sobre el objetivo si cae del cielo) y al
         soltar hay fogonazo en la boca del ataque. */
      if(k<atk.chargeEnd&&(fam==='beam'||fam==='throw'||fam==='summon'||fam==='sky')){
        var cg=clamp(k/atk.chargeEnd,0,1);
        var cgx=fam==='sky'?atk.tx:atk.ox,cgy=fam==='sky'?atk.ty-170:atk.oy;
        var cgImg=atk.fx.img?atk.fx.img[0]:'wisp';
        fxCtx.shadowColor=atk.fx.c[0];fxCtx.shadowBlur=38;
        drawFxSprite(cgImg,cgx,cgy,(70+150*cg)*(1+Math.sin(now*0.03)*0.08),now*0.004,0.35+0.6*cg,false,'lighter');
        fxCtx.save();fxCtx.globalAlpha=0.5*cg;fxCtx.strokeStyle=atk.fx.c[1];fxCtx.lineWidth=3;
        fxCtx.beginPath();fxCtx.ellipse(cgx,cgy,120*(1-cg)+34,(120*(1-cg)+34)*0.72,0,0,Math.PI*2);fxCtx.stroke();fxCtx.restore();
      }
      if(k>=atk.chargeEnd&&k<atk.chargeEnd+0.09&&(fam==='beam'||fam==='throw')){
        var mf2=1-(k-atk.chargeEnd)/0.09;
        fxCtx.shadowColor=atk.fx.c[0];fxCtx.shadowBlur=42;
        drawFxSprite('impact',atk.ox,atk.oy,240*mf2+60,now*0.01,0.9*mf2,false,'lighter');
      }
      /* Núcleo del rayo, con su forma según el movimiento. */
      if(fam==='beam'&&k>=atk.chargeEnd&&k<atk.impactK+0.18){
        var fade=Math.sin(clamp((k-atk.chargeEnd)/(atk.impactK+0.18-atk.chargeEnd),0,1)*Math.PI);
        var grad=fxCtx.createLinearGradient(atk.ox,atk.oy,atk.tx,atk.ty);
        grad.addColorStop(0,'rgba(255,255,255,'+(0.9*fade)+')');
        grad.addColorStop(0.35,atk.fx.c[0]);
        grad.addColorStop(1,'rgba(255,255,255,0)');
        var lw=(arch==='hyperbeam'||arch==='solarbeam'?26:12)+atk.power*0.17;
        if(arch==='heatwave')lw*=2.1;
        if(arch==='signalbeam')lw*=0.55;
        fxCtx.save();
        fxCtx.globalAlpha=(arch==='heatwave'?0.42:0.72)*fade;
        fxCtx.strokeStyle=grad;fxCtx.lineCap='round';
        fxCtx.lineWidth=lw*(0.85+Math.random()*0.3);
        fxCtx.shadowColor=atk.fx.c[0];fxCtx.shadowBlur=26;
        fxCtx.beginPath();fxCtx.moveTo(atk.ox,atk.oy);
        if(arch==='psybeam'||arch==='aurora'||arch==='poisonwave'){
          var segsW=14;
          for(var wi=1;wi<segsW;wi++){
            var wt2=wi/segsW;
            fxCtx.lineTo(lerp(atk.ox,atk.tx,wt2),
              lerp(atk.oy,atk.ty,wt2)+Math.sin(wt2*11-now*0.03)*17*Math.sin(wt2*Math.PI));
          }
          fxCtx.lineTo(atk.tx,atk.ty);
        }else{
          fxCtx.quadraticCurveTo((atk.ox+atk.tx)/2,Math.min(atk.oy,atk.ty)-24,atk.tx,atk.ty);
        }
        fxCtx.stroke();fxCtx.restore();
        /* Rayo quebrado eléctrico. */
        if(atk.mv[1]==='Eléctrico'&&arch==='beam'){
          fxCtx.save();fxCtx.globalAlpha=0.95*fade;fxCtx.strokeStyle='#FFF7CC';
          fxCtx.lineWidth=3.4;fxCtx.shadowColor='#FFCB05';fxCtx.shadowBlur=18;
          fxCtx.beginPath();fxCtx.moveTo(atk.ox,atk.oy);
          var segs=9;
          for(var i=1;i<segs;i++){
            var t=i/segs;
            fxCtx.lineTo(lerp(atk.ox,atk.tx,t)+(Math.random()-0.5)*46,
                         lerp(atk.oy,atk.ty,t)+(Math.random()-0.5)*46);
          }
          fxCtx.lineTo(atk.tx,atk.ty);fxCtx.stroke();fxCtx.restore();
        }
      }
      /* Proyectil: orbe que crece, bomba, huevo, hueso, monedas, hojas de viento. */
      if(fam==='throw'&&k>=atk.chargeEnd&&k<0.9&&(k<atk.impactK+0.02||arch==='boomerang')){
        var pr=projAt(k);
        if(pr){
          fxCtx.save();
          if(arch==='orb'){
            var orbSpr={'Bola Sombra':'shadowball','Energibola':'energyball','Esfera Aural':'mistball',
              'Electrocañón':'electroball','Joya de Luz':'shine','Onda Certera':'mistball'}[atk.mv[0]]
              ||(atk.fx.img?atk.fx.img[0]:'wisp');
            fxCtx.shadowColor=atk.fx.c[0];fxCtx.shadowBlur=34;
            if(!drawFxSprite(orbSpr,pr.x,pr.y,pr.r*7.6,pr.rot*0.4,0.98,false,'lighter')){
              var og=fxCtx.createRadialGradient(pr.x,pr.y,1,pr.x,pr.y,pr.r);
              og.addColorStop(0,'#FFFFFF');og.addColorStop(0.45,atk.fx.c[1]);og.addColorStop(1,atk.fx.c[0]);
              fxCtx.globalAlpha=0.96;fxCtx.fillStyle=og;
              fxCtx.beginPath();fxCtx.arc(pr.x,pr.y,pr.r,0,Math.PI*2);fxCtx.fill();
            }
          }else if(arch==='boomerang'&&fxImg('bone')){
            drawFxSprite('bone',pr.x,pr.y,122,pr.rot,1,false,null);
          }else if(arch==='boomerang'){
            fxCtx.translate(pr.x,pr.y);fxCtx.rotate(pr.rot);
            fxCtx.fillStyle='#F5EFE0';fxCtx.shadowColor='rgba(0,0,0,.4)';fxCtx.shadowBlur=8;
            fxCtx.beginPath();fxCtx.ellipse(0,0,17,5.4,0,0,Math.PI*2);fxCtx.fill();
            [[-15,-5],[15,-5],[-15,5],[15,5]].forEach(function(o){
              fxCtx.beginPath();fxCtx.arc(o[0],o[1],5.6,0,Math.PI*2);fxCtx.fill();
            });
          }else if(arch==='coins'){
            for(var cn=0;cn<7;cn++){
              var ck=clamp(k-cn*0.016,0,1),cp=projAt(ck);
              if(!cp)continue;
              fxCtx.save();fxCtx.translate(cp.x,cp.y+Math.sin(cn*2.1)*9);
              fxCtx.fillStyle='#FACC15';fxCtx.strokeStyle='#B45309';fxCtx.lineWidth=1.6;
              fxCtx.shadowColor='#FACC15';fxCtx.shadowBlur=10;
              fxCtx.beginPath();fxCtx.ellipse(0,0,8.5,8.5*Math.abs(Math.cos(now*0.012+cn))+1.6,0,0,Math.PI*2);fxCtx.fill();fxCtx.stroke();
              fxCtx.restore();
            }
          }else if(arch==='windblade'){
            for(var wb=0;wb<3;wb++){
              var wk=clamp(k-wb*0.03,0,1),wp=projAt(wk);
              if(!wp)continue;
              fxCtx.shadowColor=atk.fx.c[0];fxCtx.shadowBlur=16;
              drawFxSprite('feather',wp.x,wp.y+(wb-1)*38,104-wb*14,-0.5+wb*0.4,0.97-wb*0.2,dir<0,null);
            }
          }else if(arch==='lob'&&atk.mv[0]!=='Bomba Huevo'){
            var lobSpr={'Bomba Lodo':'mudwisp','Bomba Germen':'energyball','Bomba Fango':'mudwisp',
              'Lanzamugre':'mudwisp','Residuos':'poisonwisp'}[atk.mv[0]]||(atk.fx.img?atk.fx.img[0]:'mudwisp');
            fxCtx.shadowColor=atk.fx.c[0];fxCtx.shadowBlur=24;
            drawFxSprite(lobSpr,pr.x,pr.y,168,pr.rot*0.5,0.98,false,'lighter');
          }else{ /* bomba huevo y resto */
            fxCtx.translate(pr.x,pr.y);fxCtx.rotate(pr.rot);
            fxCtx.fillStyle=atk.mv[0]==='Bomba Huevo'?'#FFF7E0':atk.fx.c[0];
            fxCtx.shadowColor=atk.fx.c[0];fxCtx.shadowBlur=18;
            fxCtx.beginPath();fxCtx.ellipse(0,0,15,18,0,0,Math.PI*2);fxCtx.fill();
            fxCtx.fillStyle='rgba(255,255,255,.55)';
            fxCtx.beginPath();fxCtx.ellipse(-5,-7,4.6,6.4,-0.5,0,Math.PI*2);fxCtx.fill();
          }
          fxCtx.restore();
        }
      }
      /* Lengua y látigo de lianas. */
      if(fam==='lash'&&k>=atk.chargeEnd&&k<0.78){
        var lt=k<atk.impactK?easeOut((k-atk.chargeEnd)/(atk.impactK-atk.chargeEnd))
          :1-easeIO(clamp((k-atk.impactK)/0.3,0,1));
        var lx=lerp(atk.ox,atk.tx,lt),ly=lerp(atk.oy,atk.ty,lt);
        fxCtx.save();fxCtx.lineCap='round';
        fxCtx.strokeStyle=arch==='tongue'?'#F472B6':'#3FA34D';
        fxCtx.lineWidth=arch==='tongue'?11:8;
        fxCtx.shadowColor=fxCtx.strokeStyle;fxCtx.shadowBlur=12;
        fxCtx.beginPath();fxCtx.moveTo(atk.ox,atk.oy);
        fxCtx.quadraticCurveTo((atk.ox+lx)/2,(atk.oy+ly)/2+34*Math.sin(lt*Math.PI),lx,ly);
        fxCtx.stroke();
        fxCtx.fillStyle=arch==='tongue'?'#F9A8D4':'#7AC74C';
        fxCtx.beginPath();fxCtx.arc(lx,ly,arch==='tongue'?9:7,0,Math.PI*2);fxCtx.fill();
        fxCtx.restore();
      }
      /* Trueno que cae del cielo. */
      if(arch==='skybolt'&&atk.boltUntil&&now<atk.boltUntil){
        var bf=(atk.boltUntil-now)/520;
        fxCtx.save();fxCtx.globalAlpha=0.65+Math.random()*0.35;
        fxCtx.strokeStyle='#FFF7CC';fxCtx.lineWidth=5.5*bf+1.6;fxCtx.lineCap='round';
        fxCtx.shadowColor='#FFCB05';fxCtx.shadowBlur=30;
        fxCtx.beginPath();fxCtx.moveTo(atk.tx+dir*30,-10);
        var bsegs=8;
        for(var bi=1;bi<bsegs;bi++){
          var bt=bi/bsegs;
          fxCtx.lineTo(lerp(atk.tx+dir*30,atk.tx,bt)+(Math.random()-0.5)*52,
                       lerp(-10,atk.ty,bt));
        }
        fxCtx.lineTo(atk.tx,atk.ty);fxCtx.stroke();
        fxCtx.globalAlpha*=0.55;fxCtx.lineWidth=13*bf+3;fxCtx.strokeStyle='#FDE68A';fxCtx.stroke();
        fxCtx.restore();
      }
      /* Columna lunar con su luna. */
      if(arch==='moonbeam'&&k>=0.4&&k<0.88){
        var mf=Math.sin(clamp((k-0.4)/0.48,0,1)*Math.PI);
        var mg=fxCtx.createLinearGradient(0,atk.ty-300,0,atk.groundY);
        mg.addColorStop(0,'rgba(253,230,138,0)');
        mg.addColorStop(0.55,'rgba(249,168,212,'+(0.34*mf)+')');
        mg.addColorStop(1,'rgba(255,255,255,'+(0.12*mf)+')');
        fxCtx.save();fxCtx.fillStyle=mg;
        fxCtx.fillRect(atk.tx-46,atk.ty-300,92,atk.groundY-atk.ty+300);
        drawFxSprite('moon',atk.tx,atk.ty-272,104,0,mf,false,'lighter');
        fxCtx.globalAlpha=mf;fxCtx.fillStyle='#FDE68A';
        fxCtx.shadowColor='#FDE68A';fxCtx.shadowBlur=26;
        fxCtx.beginPath();fxCtx.arc(atk.tx,atk.ty-272,25,0,Math.PI*2);fxCtx.fill();
        fxCtx.globalCompositeOperation='destination-out';
        fxCtx.beginPath();fxCtx.arc(atk.tx+13,atk.ty-280,21,0,Math.PI*2);fxCtx.fill();
        fxCtx.restore();
      }
      /* Ola que barre hacia su mirada. */
      if(arch==='wave'&&k>=atk.chargeEnd&&k<0.82){
        var wv=clamp((k-atk.chargeEnd)/0.34,0,1);
        var wx2=lerp(atk.cx-dir*30,atk.tx,easeIO(wv));
        var wh=150*Math.sin(clamp(wv,0,1)*Math.PI*0.72)+40;
        fxCtx.save();fxCtx.globalAlpha=0.5;
        var wg=fxCtx.createLinearGradient(0,atk.groundY-wh,0,atk.groundY);
        wg.addColorStop(0,'rgba(186,230,253,.95)');wg.addColorStop(1,'rgba(37,99,235,.75)');
        fxCtx.fillStyle=wg;fxCtx.shadowColor='#38BDF8';fxCtx.shadowBlur=22;
        fxCtx.beginPath();
        fxCtx.moveTo(wx2-dir*64,atk.groundY);
        fxCtx.quadraticCurveTo(wx2-dir*58,atk.groundY-wh,wx2+dir*6,atk.groundY-wh*0.96);
        fxCtx.quadraticCurveTo(wx2+dir*44,atk.groundY-wh*0.72,wx2+dir*30,atk.groundY-wh*0.4);
        fxCtx.quadraticCurveTo(wx2+dir*52,atk.groundY-wh*0.18,wx2+dir*46,atk.groundY);
        fxCtx.closePath();fxCtx.fill();fxCtx.restore();
      }
      /* Grietas del terremoto. */
      if(atk.cracks&&k<0.96){
        fxCtx.save();fxCtx.globalAlpha=0.85*(1-clamp((k-0.7)/0.26,0,1));
        fxCtx.strokeStyle='rgba(30,18,8,.92)';fxCtx.lineWidth=3.4;fxCtx.lineCap='round';
        fxCtx.shadowColor='#F59E0B';fxCtx.shadowBlur=7;
        atk.cracks.forEach(function(pts){
          fxCtx.beginPath();fxCtx.moveTo(pts[0][0],pts[0][1]);
          for(var pi=1;pi<pts.length;pi++)fxCtx.lineTo(pts[pi][0],pts[pi][1]);
          fxCtx.stroke();
        });
        fxCtx.restore();
      }
      /* Mandíbulas del juego que se cierran en el mordisco. */
      if(arch==='bite'&&atk.jawUntil&&now<atk.jawUntil){
        var jt=1-(atk.jawUntil-now)/430;
        var gap=lerp(86,10,easeIO(clamp(jt*1.6,0,1)));
        fxCtx.shadowColor='rgba(0,0,0,.5)';fxCtx.shadowBlur=12;
        if(!drawFxSprite('topbite',atk.tx,atk.ty-gap,190,0,1,dir>0,null)){
          fxCtx.save();fxCtx.translate(atk.tx,atk.ty);fxCtx.scale(dir,1);
          fxCtx.fillStyle='#FFFDF4';
          for(var ti=0;ti<5;ti++){
            var txp=-34+ti*17,th=26-Math.abs(ti-2)*4;
            fxCtx.beginPath();fxCtx.moveTo(txp,-gap*0.6);fxCtx.lineTo(txp+8,-gap*0.6+th);fxCtx.lineTo(txp+16,-gap*0.6);fxCtx.closePath();fxCtx.fill();
            fxCtx.beginPath();fxCtx.moveTo(txp,gap*0.6);fxCtx.lineTo(txp+8,gap*0.6-th);fxCtx.lineTo(txp+16,gap*0.6);fxCtx.closePath();fxCtx.fill();
          }
          fxCtx.restore();
        }else{
          drawFxSprite('bottombite',atk.tx,atk.ty+gap,190,0,1,dir>0,null);
        }
      }
      /* Escudo hexagonal de Fortaleza y Guardia Baja. */
      if((arch==='shield'||arch==='guard')&&k>0.2&&k<0.92){
        var sf=Math.sin(clamp((k-0.2)/0.72,0,1)*Math.PI);
        var shx=sx+dir*atk.sw*0.52,shy=sy-6,shr=atk.sh*0.42;
        fxCtx.save();fxCtx.globalAlpha=0.34+0.5*sf;
        fxCtx.strokeStyle=arch==='shield'?'#CBD5E1':'#FACC15';fxCtx.lineWidth=4;
        fxCtx.fillStyle=arch==='shield'?'rgba(148,163,184,.20)':'rgba(250,204,21,.16)';
        fxCtx.shadowColor=fxCtx.strokeStyle;fxCtx.shadowBlur=18;
        fxCtx.beginPath();
        for(var hi2=0;hi2<6;hi2++){
          var ha=hi2*Math.PI/3+Math.PI/6;
          var hx=shx+Math.cos(ha)*shr*0.62,hy=shy+Math.sin(ha)*shr;
          if(hi2===0)fxCtx.moveTo(hx,hy);else fxCtx.lineTo(hx,hy);
        }
        fxCtx.closePath();fxCtx.fill();fxCtx.stroke();fxCtx.restore();
      }
      /* Hilos de Disparo Demora y Electrotela. */
      if((arch==='silk'||arch==='web')&&k>=0.3&&k<0.92){
        var st2=easeOut(clamp((k-0.3)/0.3,0,1));
        fxCtx.save();fxCtx.globalAlpha=0.85;fxCtx.lineCap='round';
        fxCtx.strokeStyle=arch==='web'?'#FDE68A':'#F8FAFC';fxCtx.lineWidth=2.4;
        fxCtx.shadowColor=fxCtx.strokeStyle;fxCtx.shadowBlur=8;
        for(var wi2=-2;wi2<=2;wi2++){
          fxCtx.beginPath();fxCtx.moveTo(atk.ox,atk.oy);
          fxCtx.quadraticCurveTo((atk.ox+atk.tx)/2,(atk.oy+atk.ty)/2+wi2*26,
            lerp(atk.ox,atk.tx,st2),lerp(atk.oy,atk.ty,st2)+wi2*17*st2);
          fxCtx.stroke();
        }
        if(st2>0.9){
          drawFxSprite('web',atk.tx,atk.ty,210,0,0.92,false,null);
          for(var ri=1;ri<=3;ri++){
            fxCtx.beginPath();
            fxCtx.ellipse(atk.tx,atk.ty,ri*19,ri*14,0,0,Math.PI*2);fxCtx.stroke();
          }
        }
        fxCtx.restore();
      }
    }
    /* Anillos expansivos */
    fxRings=fxRings.filter(function(r){return r.life<r.dur});
    fxRings.forEach(function(r){
      r.life+=dt;if(r.life<0)return;
      var t=clamp(r.life/r.dur,0,1);
      fxCtx.save();fxCtx.globalAlpha=(1-t)*0.85;
      fxCtx.strokeStyle=r.color;fxCtx.lineWidth=r.w*(1-t)+0.6;
      fxCtx.shadowColor=r.color;fxCtx.shadowBlur=14;
      fxCtx.beginPath();fxCtx.ellipse(r.x,r.y,lerp(r.r,r.max,easeOut(t)),lerp(r.r,r.max,easeOut(t))*0.72,0,0,Math.PI*2);fxCtx.stroke();
      fxCtx.restore();
    });
    /* Zarpazos y tajos con los sprites del juego */
    slashes=slashes.filter(function(s){return s.life<s.dur+s.delay});
    slashes.forEach(function(s){
      s.life+=dt;var t=(s.life-s.delay)/s.dur;if(t<0||t>1)return;
      var grow=easeOut(Math.min(1,t*1.7));
      fxCtx.shadowColor=s.color;fxCtx.shadowBlur=16;
      if(drawFxSprite(s.img||'leftslash',s.x,s.y,290*grow,(s.ang||0)-0.62,(1-t)*0.98,false,'lighter'))return;
      var len=104*grow;
      fxCtx.save();fxCtx.globalAlpha=(1-t)*0.95;fxCtx.strokeStyle=s.color;
      fxCtx.lineWidth=5.5*(1-t)+1;fxCtx.lineCap='round';
      fxCtx.translate(s.x,s.y);fxCtx.rotate(s.ang||0.62);
      fxCtx.beginPath();
      fxCtx.moveTo(-len*0.36,-len*0.5);
      fxCtx.quadraticCurveTo(len*0.1,0,len*0.36,len*0.5);
      fxCtx.stroke();fxCtx.restore();
    });
    /* Estallidos de impacto con sprite: puño, pie, rayo, luna… */
    fxPops=fxPops.filter(function(pp){return now-pp.start<pp.dur});
    fxPops.forEach(function(pp){
      var pt2=clamp((now-pp.start)/pp.dur,0,1);
      var sc=easeOutBack(clamp(pt2*1.6,0,1));
      fxCtx.shadowColor='rgba(255,255,255,.65)';fxCtx.shadowBlur=22;
      drawFxSprite(pp.img,pp.x,pp.y,pp.size*sc,pp.rot,(1-pt2*pt2)*0.98,false,pp.blend);
    });
    /* Partículas */
    particles=particles.filter(function(pt){return pt.life<pt.max});
    particles.forEach(function(pt){
      pt.life+=dt;
      var dragF=Math.max(0,1-pt.drag*dt);
      pt.vx*=dragF;pt.vy=pt.vy*dragF+(pt.grav||0)*dt;
      pt.x+=pt.vx*dt;pt.y+=pt.vy*dt;pt.rot+=pt.vr*dt;
      var t=clamp(pt.life/pt.max,0,1),alpha=(1-t)*(t<0.12?t/0.12:1);
      var sz=pt.size*(pt.shape==='flame'?(1-t*0.7):1);
      fxCtx.save();fxCtx.globalAlpha=alpha;fxCtx.fillStyle=pt.color;fxCtx.strokeStyle=pt.color;
      fxCtx.translate(pt.x,pt.y);
      var spr=pt.img?fxImg(pt.img):null;
      if(spr&&pt.shape!=='text'&&pt.shape!=='coin'){
        /* Sprite de efecto real, grande: la partícula ES el
           gráfico del juego, no un círculo de color. */
        var factor=(pt.shape==='flame'||pt.shape==='wisp'||pt.shape==='orb')?7.4:
          (pt.shape==='leaf'||pt.shape==='petal'||pt.shape==='chunk'||pt.shape==='shard')?4.8:5.8;
        var sw2=sz*factor,sh2=sw2*spr.naturalHeight/spr.naturalWidth;
        if(pt.shape==='flame'||pt.shape==='drop'||pt.shape==='spark'){
          fxCtx.rotate(Math.atan2(pt.vy,pt.vx)+Math.PI/2);
        }else if(pt.shape==='leaf'||pt.shape==='petal'||pt.shape==='chunk'||pt.shape==='shard'||pt.shape==='star'){
          fxCtx.rotate(pt.rot);
        }else{
          fxCtx.rotate(pt.rot*0.25);
        }
        if(pt.shape==='flame'||pt.shape==='wisp'||pt.shape==='orb'||pt.shape==='dot'){
          fxCtx.globalCompositeOperation='lighter';
        }
        fxCtx.shadowColor=pt.color;fxCtx.shadowBlur=14;
        fxCtx.drawImage(spr,-sw2/2,-sh2/2,sw2,sh2);
      }else if(pt.shape==='text'){
        fxCtx.font='900 '+sz+'px Archivo, sans-serif';fxCtx.textAlign='center';
        fxCtx.shadowColor=pt.color;fxCtx.shadowBlur=10;
        fxCtx.fillText(pt.ch||'♪',0,0);
      }else if(pt.shape==='spark'){
        var ang=Math.atan2(pt.vy,pt.vx);
        fxCtx.rotate(ang);fxCtx.lineWidth=Math.max(1.4,sz*0.34);fxCtx.lineCap='round';
        fxCtx.shadowColor=pt.color;fxCtx.shadowBlur=9;
        fxCtx.beginPath();fxCtx.moveTo(-sz*1.7,0);fxCtx.lineTo(sz*1.7,0);fxCtx.stroke();
      }else if(pt.shape==='leaf'||pt.shape==='petal'){
        fxCtx.rotate(pt.rot);
        fxCtx.beginPath();fxCtx.ellipse(0,0,sz*1.25,sz*0.52,0,0,Math.PI*2);fxCtx.fill();
      }else if(pt.shape==='shard'){
        fxCtx.rotate(pt.rot);
        fxCtx.beginPath();fxCtx.moveTo(0,-sz*1.5);fxCtx.lineTo(sz*0.72,sz);fxCtx.lineTo(-sz*0.72,sz);fxCtx.closePath();fxCtx.fill();
      }else if(pt.shape==='chunk'){
        fxCtx.rotate(pt.rot);fxCtx.fillRect(-sz*0.8,-sz*0.8,sz*1.6,sz*1.6);
      }else if(pt.shape==='bubble'){
        fxCtx.lineWidth=1.8;fxCtx.globalAlpha=alpha*0.9;
        fxCtx.beginPath();fxCtx.arc(0,0,sz,0,Math.PI*2);fxCtx.stroke();
        fxCtx.globalAlpha=alpha*0.55;
        fxCtx.beginPath();fxCtx.arc(-sz*0.32,-sz*0.32,sz*0.28,0,Math.PI*2);fxCtx.fill();
      }else if(pt.shape==='drop'){
        var ang2=Math.atan2(pt.vy,pt.vx)+Math.PI/2;
        fxCtx.rotate(ang2);
        fxCtx.beginPath();fxCtx.ellipse(0,0,sz*0.58,sz*1.15,0,0,Math.PI*2);fxCtx.fill();
      }else if(pt.shape==='flame'){
        fxCtx.shadowColor=pt.color;fxCtx.shadowBlur=16;
        fxCtx.beginPath();fxCtx.ellipse(0,0,sz*0.72,sz*1.25,0,0,Math.PI*2);fxCtx.fill();
        fxCtx.globalAlpha=alpha*0.8;fxCtx.fillStyle='#FFF7CC';
        fxCtx.beginPath();fxCtx.ellipse(0,sz*0.3,sz*0.34,sz*0.62,0,0,Math.PI*2);fxCtx.fill();
      }else if(pt.shape==='wisp'){
        fxCtx.shadowColor=pt.color;fxCtx.shadowBlur=20;
        fxCtx.beginPath();fxCtx.ellipse(0,0,sz*0.85,sz*1.3,pt.rot*0.2,0,Math.PI*2);fxCtx.fill();
      }else if(pt.shape==='orb'){
        var og2=fxCtx.createRadialGradient(0,0,0.5,0,0,sz);
        og2.addColorStop(0,'#FFFFFF');og2.addColorStop(0.5,pt.color);og2.addColorStop(1,'rgba(255,255,255,0)');
        fxCtx.fillStyle=og2;fxCtx.shadowColor=pt.color;fxCtx.shadowBlur=16;
        fxCtx.beginPath();fxCtx.arc(0,0,sz,0,Math.PI*2);fxCtx.fill();
      }else if(pt.shape==='star'){
        fxCtx.rotate(pt.rot);fxCtx.shadowColor=pt.color;fxCtx.shadowBlur=12;
        fxCtx.beginPath();
        fxCtx.moveTo(0,-sz);fxCtx.quadraticCurveTo(sz*0.18,-sz*0.18,sz,0);
        fxCtx.quadraticCurveTo(sz*0.18,sz*0.18,0,sz);
        fxCtx.quadraticCurveTo(-sz*0.18,sz*0.18,-sz,0);
        fxCtx.quadraticCurveTo(-sz*0.18,-sz*0.18,0,-sz);
        fxCtx.fill();
      }else if(pt.shape==='heart'){
        fxCtx.shadowColor=pt.color;fxCtx.shadowBlur=10;
        fxCtx.beginPath();
        fxCtx.moveTo(0,sz*0.85);
        fxCtx.bezierCurveTo(-sz*1.25,sz*0.05,-sz*0.72,-sz*0.95,0,-sz*0.32);
        fxCtx.bezierCurveTo(sz*0.72,-sz*0.95,sz*1.25,sz*0.05,0,sz*0.85);
        fxCtx.fill();
      }else if(pt.shape==='coin'){
        fxCtx.fillStyle='#FACC15';fxCtx.strokeStyle='#B45309';fxCtx.lineWidth=1.4;
        fxCtx.shadowColor='#FACC15';fxCtx.shadowBlur=8;
        fxCtx.beginPath();fxCtx.ellipse(0,0,sz,sz*Math.abs(Math.cos(pt.rot))+1.2,0,0,Math.PI*2);fxCtx.fill();fxCtx.stroke();
      }else{
        fxCtx.shadowColor=pt.color;fxCtx.shadowBlur=11;
        fxCtx.beginPath();fxCtx.arc(0,0,sz*0.62,0,Math.PI*2);fxCtx.fill();
      }
      fxCtx.restore();
    });
  }

  var clock=(typeof THREE!=='undefined')?new THREE.Clock():null,t0=performance.now(),lastNow=performance.now(),lastCW=0,lastCH=0;
  (function loop(){
    requestAnimationFrame(loop);
    if(!hv.classList.contains('open')){
      if(sweepStart>=0)endSweep(false);
      if(atk){atk=null;particles=[];fxRings=[];slashes=[];ghosts=[];fxPops=[];if(fxCtx)fxCtx.clearRect(0,0,hv.clientWidth,hv.clientHeight)}
      if(turnStart>=0){turnStart=-1;turnRy=0;turnX=0;turnS=1;if(mainImg)mainImg.style.filter=''}
      return;
    }
    ensure();
    if(hv.clientWidth!==lastCW||hv.clientHeight!==lastCH){lastCW=hv.clientWidth;lastCH=hv.clientHeight;resize()}
    var now=performance.now();
    var dt=Math.min(0.05,(now-lastNow)/1000);lastNow=now;
    mx+=(tx-mx)*0.06;my+=(ty-my)*0.06;burst*=0.96;
    var t=clock?clock.getElapsedTime():(now-t0)/1000;

    /* Toma cinematográfica en curso */
    var sw=SW_NEUTRAL,sweeping=false;
    if(sweepStart>=0){
      var sk=(now-sweepStart)/SWEEP_DUR;
      if(sk>=1){endSweep(false)}
      else{
        sweeping=true;sw=sweepAt(sk);
        if(!reduced){sw.px+=Math.sin(now*0.011)*1.6+Math.sin(now*0.023)*0.9;sw.py+=Math.cos(now*0.013)*1.1}
        if(fxEl)fxEl.style.transform='translate('+sw.fgx.toFixed(1)+'px,'+(-sw.py*0.6).toFixed(1)+'px)';
        if(bgEl){
          bgEl.style.transform='scale('+sw.bs.toFixed(3)+') translate('+sw.bx.toFixed(1)+'px,'+sw.by.toFixed(1)+'px)';
          bgEl.style.filter=sw.blur>0.05?((sweepBgFilter==='none'?'':sweepBgFilter+' ')+'blur('+sw.blur.toFixed(2)+'px)'):sweepBgFilter;
        }
      }
    }
    if(ghostEl&&!reduced)ghostEl.style.transform=((hv.clientWidth<=820||hv.clientHeight<=520)?'':'translateX(-50%) ')+'translate('+(-mx*22-sw.px*0.55).toFixed(1)+'px,'+(-my*12-sw.py*0.4).toFixed(1)+'px)';
    if(!dragging)dragTilt+=(0-dragTilt)*Math.min(1,dt*5);

    /* v45: sin rotación ni respiración autónomas. Girar/escalar el
       sprite en cada fotograma re-muestrea su píxel y se veía
       difuminado y «raro» también en escritorio; el movimiento
       vivo lo ponen la animación del propio GIF, un balanceo
       vertical entero que no despega los pies de la base, las
       partículas y el parallax al mover el puntero. */
    var swayY=0, swayX=0, bobPx=0, breath=1, swayZ=0;
    if(moveOn&&!reduced){
      bobPx=Math.sin(t*1.5)*3;
      if(zoneKind==='mar')bobPx=Math.sin(t*1.1)*10;
      if(zoneKind==='lavanda')bobPx=Math.sin(t*0.9)*12;
    }
    turnStep(now);
    var ry=clamp(mx*0.20+swayY,-MAX_RY,MAX_RY)+dragTilt+sw.tilt+turnRy;
    var rx=clamp(-my*0.13+swayX,-MAX_RX,MAX_RX)-sw.py*0.0016;
    var hopY=0,hopS=1;
    if(hopStart>=0){var hk=(now-hopStart)/550;if(hk>=1)hopStart=-1;else{hopY=-Math.sin(hk*Math.PI)*34;hopS=1+Math.sin(hk*Math.PI)*0.05}}
    var ap=1,apX=0;
    if(appearStart>=0){var ak=(now-appearStart)/640;if(ak>=1){appearStart=-1}else{var e=1-Math.pow(1-ak,3);ap=0.74+0.26*e;apX=appearDir*96*(1-e)}}

    attackStep(now,dt);
    var am={x:0,y:0,sx:1,sy:1,rot:0,op:1};
    if(atk)am=attackMotion(clamp((now-atk.start)/atk.dur,0,1));
    var shakeX=0,shakeY=0;
    if(shakeAmp>0.05){shakeX=(Math.random()*2-1)*shakeAmp;shakeY=(Math.random()*2-1)*shakeAmp*0.7;shakeAmp*=Math.max(0,1-dt*6.5)}else shakeAmp=0;

    if(tiltEl){
      tiltEl.style.opacity=am.op;
      /* v42 — NÍTIDO EN REPOSO. Causa raíz del difuminado: el
         héroe vivía en una capa 3D transformada en cada fotograma
         con escala fraccionaria (respiración), rotación continua
         y drop-shadow; en móvil eso re-muestrea el sprite con
         interpolación suave y se ve como blur de profundidad de
         campo, por mucho image-rendering:pixelated que lleve.
         Ahora: sin filtro sobre el sprite, traslaciones en
         píxeles enteros, y en pantallas táctiles/estrechas el
         reposo es solo un balanceo vertical entero — sin escala
         ni rotación continuas — para que el píxel se pinte tal
         cual. La rotación/escala quedan para los momentos que
         las piden: barrido, giro frontal⇄trasera y ataques. */
      var calm=!sweeping&&turnStart<0&&!atk&&appearStart<0&&hopStart<0&&!dragging
        &&Math.abs(mx)<0.04&&Math.abs(my)<0.04&&Math.abs(dragTilt)<0.002;
      var tX=Math.round(apX+sw.px+am.x+turnX+shakeX);
      var tY=Math.round(bobPx+hopY+sw.py+am.y+shakeY);
      if(calm){
        tiltEl.style.transform='translate3d(0,'+tY+'px,0)';
      }else{
        tiltEl.style.transform='translate3d('+tX+'px,'+tY+'px,0)'
          +' rotateX('+rx.toFixed(3)+'rad) rotateY('+ry.toFixed(3)+'rad) rotateZ('+(am.rot+swayZ).toFixed(3)+'rad)'
          +' scale('+(ap*hopS*sw.z*turnS*am.sx*(2-breath)).toFixed(3)+','+(ap*hopS*sw.z*turnS*am.sy*breath).toFixed(3)+')';
      }
    }
    drawFx(dt);
    if(renderer&&scene){
      var ringBoost=sweeping?1.6:1;
      rings.forEach(function(r,i){r.rotation.z=t*(0.12+i*0.07)*ringBoost*(i%2?-1:1)});
      if(totem){totem.rotation.y=t*0.35*ringBoost;totem.rotation.x=t*0.18;totem.scale.setScalar(1+burst*0.25)}
      particleLayers.forEach(function(layer,li){
        layer.rotation.y=Math.sin(t*layer.userData.speed*6*ringBoost)*0.28;
        layer.rotation.x=Math.sin(t*0.11+li)*0.035;
        layer.position.y=Math.sin(t*0.42+li*1.7)*0.10;
        layer.scale.setScalar(1+burst*(0.22+li*0.10));
      });
      /* Pedestal, anillos y wireframe se colocan desde la zona
         protagonista medida: la base queda justo bajo los pies del
         Pokémon, centrada con él y a su escala —ni una plataforma
         verde enorme despegada del sprite, ni decoración que
         domine la escena—. */
      if(!ST.zoneH)layoutStage();
      var wpp=8.54/Math.max(1,hv.clientHeight);
      var stageCx=(ST.cx-hv.clientWidth/2)*wpp;
      var deskScene0=hv.clientWidth>820&&hv.clientHeight>520;
      /* v51 móvil: el héroe se centra verticalmente en su zona.
         Antes los pies se anclaban al fondo y las especies
         anchas (Pinsir) quedaban bajas con medio hábitat vacío
         arriba. El pedestal sube con él; las altas apoyan abajo. */
      var heroBottomPx=deskScene0?ST.bottom:Math.round(clamp(
        ST.top+ST.zoneH/2+(ST.contentH||ST.zoneH*0.7)/2,
        ST.top+(ST.contentH||0),ST.bottom));
      var pedTopY=0.1+(hv.clientHeight/2-(heroBottomPx+8))*wpp;
      var pedBob=(moveOn&&!reduced?Math.sin(t*1.5)*0.02:0);
      var deskScene=hv.clientWidth>820&&hv.clientHeight>520;
      /* v43: el pedestal deja de ser un disco gigante vacío. En
         escritorio es un claro bajo y oscuro, más estrecho que el
         héroe y pegado a sus pies, integrado en el hábitat; el
         anillo de luz marca el borde del claro, no una plataforma. */
      /* La placa es mobiliario de la escena: su tamaño sale del
         encuadre SIN la escala de presentación de la especie.
         Si encogiera con el modelo, la huella seguiría en el
         borde y la parte baja parecería metida dentro; con la
         placa fija y el modelo un poco más pequeño, reposa
         dentro de ella con margen (Bulbasaur). */
      var pipeCfg=modelCfg(curP);
      var presentScale=(pipeCfg&&pipeCfg.presentScale)||1;
      if(deskScene&&pipeCfg&&pipeCfg.presentScaleDesk)presentScale=pipeCfg.presentScaleDesk;
      if(!deskScene&&pipeCfg&&pipeCfg.presentScaleMob)presentScale=pipeCfg.presentScaleMob;
      var pedContentW=(ST.contentW||ST.zoneW*0.7)/presentScale;
      var pedWpx=deskScene
        ?clamp(pedContentW*0.74,236,470)
        :Math.min(ST.zoneW*0.88,Math.max(210,pedContentW*0.90));
      var pedS=pedWpx*wpp/4.8;
      var pedY=pedTopY-(deskScene?0.035:0.09);
      if(pedestal){pedestal.position.set(stageCx,pedY+pedBob,0);pedestal.scale.set(pedS,deskScene?0.30:0.45,pedS)}
      if(trimRing){trimRing.position.set(stageCx,pedTopY+pedBob,0);trimRing.scale.set(pedS,pedS,1);
        if(trimRing.material)trimRing.material.opacity=deskScene?0.55:0.85}
      var heroCyPx=heroBottomPx-(ST.contentH||ST.zoneH*0.7)/2;
      var sceneCy=0.1+(hv.clientHeight/2-heroCyPx)*wpp;
      rings.forEach(function(r){r.position.x=stageCx;r.position.y=sceneCy});
      if(totem){totem.position.x=stageCx;totem.position.y=sceneCy}
      if(modelGroup&&modelObj&&modelVisible){
        if(modelMixer)modelMixer.update(dt);
        else if(modelSway&&modelSway.length&&!reduced){
          /* Vida procedural (ver buildProceduralIdle): cada
             hueso compone sus movimientos en ejes del modelo
             desde su reposo, sin deriva. */
          var qW=modelSway._qW||(modelSway._qW=new THREE.Quaternion());
          var qA=modelSway._qA||(modelSway._qA=new THREE.Quaternion());
          for(var sbi=0;sbi<modelSway.length;sbi++){
            var sb=modelSway[sbi];
            qW.identity();
            for(var smi=0;smi<sb.motions.length;smi++){
              var sm=sb.motions[smi];
              var ang=sm.amp*Math.sin(t*sm.speed+sm.phase);
              if(sm.twitch)ang+=sm.twitch*Math.pow(
                Math.max(0,Math.sin(t*0.9+sm.twitchPhase)),10);
              qW.multiply(qA.setFromAxisAngle(sm.axis,ang));
            }
            sb.bone.quaternion.copy(sb.parentInvQ).multiply(qW)
              .multiply(sb.parentQ).multiply(sb.base);
          }
        }
        if(!dragging){
          var dyaw=modelTargetYaw-modelYaw;
          modelYaw+=dyaw*Math.min(1,dt*7);
        }
        /* Descanso con peso y sin hundirse: en tierra el
           balanceo solo DESPEGA desde la placa, nunca baja de
           ella (el ±0,012 anterior metía la parte baja dentro
           de la placa medio ciclo, Bulbasaur incluido); en mar
           y Lavanda flota siempre por encima de la superficie,
           y la sombra de contacto lo cuenta. */
        var modelBob=reduced?0:(Math.sin(t*1.5)*0.5+0.5)*0.012;
        if(zoneKind==='mar'&&!reduced)modelBob=0.10+Math.sin(t*1.1)*0.09;
        if(zoneKind==='lavanda'&&!reduced)modelBob=0.12+Math.sin(t*0.9)*0.11;
        var capK=capturePoseState?capturePoseState.k:0;
        var capDx=capturePoseState?capturePoseState.dx*capK:0;
        var capDy=capturePoseState?capturePoseState.dy*capK:0;
        /* Reencuadre continuo al orbitar (ver modelFrame): la
           escala sigue al ángulo con suavidad y el centro de la
           caja del modelo se compensa rotado, para que en perfil
           la cola no lo saque del pedestal ni de la escena. */
        var fr=modelFrame(modelYaw);
        if(fr){
          modelBaseScale=fr.scale;
          if(!modelScaleCur)modelScaleCur=fr.scale;
          modelScaleCur+=(fr.scale-modelScaleCur)*Math.min(1,dt*9);
          ST.contentW=Math.min(ST.zoneW,fr.effW*modelScaleCur/wpp);
          ST.contentH=Math.min(ST.zoneH,modelSize.y*modelScaleCur/wpp);
        }
        var frameScale=modelScaleCur||modelBaseScale;
        var bdx=modelBox?modelBox.dx:0,bdz=modelBox?modelBox.dz:0;
        /* Centro del cuerpo sobre la placa (#130/#150/#151):
           compensar entero el centro de la caja (cola trasera
           incluida) desplazaba el cuerpo un 14% de su altura
           fuera del centro de la placa en frontal 3/4, puerta
           de Nacho en Mewtwo y Mew. La especie declara
           centerComp: en frontal manda el eje del cuerpo y la
           compensación crece con el giro hasta el perfil,
           donde sí hace falta para que la cola no salga de
           la escena. Sin declaración, compensación entera. */
        if(pipeCfg&&pipeCfg.centerComp!=null){
          var compK=pipeCfg.centerComp+(1-pipeCfg.centerComp)
            *Math.min(1,Math.abs(Math.sin(modelYaw))/0.85);
          bdx*=compK;bdz*=compK;
        }
        var cosY=Math.cos(modelYaw),sinY=Math.sin(modelYaw);
        var offX=(bdx*cosY+bdz*sinY)*frameScale;
        var offZ=(-bdx*sinY+bdz*cosY)*frameScale;
        /* Holgura de reposo del pipeline: la especie inscrita
           declara su restLift (fracción de su altura) para
           reposar SOBRE la placa —ni dentro ni flotando—; sin
           inscripción, una holgura mínima genérica contra el
           hundido del idle. El contacto medido en el parseo
           (mínimo verdadero) pone el cero en la superficie. */
        var restFrac=(pipeCfg&&pipeCfg.restLift!=null)?pipeCfg.restLift:0.003;
        /* En móvil un restLift muy negativo (Goldeen -0,18) hunde
           el cuerpo tras pedestal y botones: suelo de -0,03. */
        if(!deskScene&&restFrac<-0.03)restFrac=-0.03;
        var restLift=restFrac*(modelSize?modelSize.y*frameScale:0);
        modelGroup.position.set(stageCx-offX+(apX+sw.px+am.x+shakeX+capDx)*wpp,
          pedTopY+pedBob+restLift+modelBob+(-hopY-am.y-shakeY-capDy)*wpp,-offZ);
        /* Vida procedural de cuerpo entero (#004 Charmander,
           #021 Spearow): su FBX de GO tampoco trae idle y la
           clasificación de huesos de Pikachu/Raichu (orejas) no
           les aplica. Respiración y balanceo mínimos anclados
           en el contacto (el origen del grupo es la superficie
           de la placa): el modelo respira y mira sin despegar
           los pies ni deformar la malla. */
        var lifeOn=modelLife&&!reduced&&!atk&&capK===0;
        var lifeYaw=lifeOn?Math.sin(t*0.55)*0.05+Math.sin(t*1.37+1.4)*0.018:0;
        var lifePitch=lifeOn?Math.sin(t*1.9+0.6)*0.016:0;
        var lifeRoll=lifeOn?Math.sin(t*1.5)*0.014:0;
        var lifeBreath=lifeOn?1+Math.sin(t*1.9)*0.008:1;
        modelGroup.rotation.set(modelPitch+rx*0.35+lifePitch,modelYaw+swayY*0.7+capK*2.4+lifeYaw,am.rot+swayZ+lifeRoll);
        var ms=frameScale*ap*hopS*sw.z*(1-0.96*capK);
        modelGroup.scale.set(ms*am.sx,ms*am.sy*lifeBreath,ms);
        /* am.op manda también en el modelo (fantasma, teletransporte,
           excavación): se aparta en el fotograma exacto, sin
           volverlo translúcido. En captura, el modelo es quien
           se encoge y entra en la bola. */
        modelGroup.visible=!captureHide&&am.op>0.35&&capK<0.985;
        if(contactShadow){
          var footR=modelSize?Math.max(modelSize.x,modelSize.z*0.85)*frameScale*0.60:1;
          footR=clamp(footR,0.35,pedWpx*wpp*0.46);
          var lift=clamp(modelBob+(-hopY)*wpp,0,0.35);
          var shS=footR*(1-lift*0.55)*(1-0.7*capK);
          contactShadow.position.set(stageCx-offX+(apX+sw.px+am.x+shakeX)*wpp,
            pedTopY+pedBob+0.012,-offZ);
          contactShadow.scale.set(shS,shS*0.82,1);
          contactShadow.material.opacity=modelGroup.visible?clamp(1-lift*1.5,0.35,1)*(1-capK):0;
          contactShadow.visible=modelGroup.visible;
        }
      }else{
        if(modelGroup)modelGroup.visible=false;
        if(contactShadow)contactShadow.visible=false;
      }
      var orbit=sw.orbit+turnOrbit;
      camera.position.x=Math.sin(orbit)*sw.cz+mx*0.7*(sweeping?0.3:1)+shakeX*0.012;
      camera.position.y=0.3-my*0.45+sw.cy+shakeY*0.012;
      camera.position.z=Math.cos(orbit)*sw.cz;
      if(Math.abs(camera.fov-sw.fov)>0.1){camera.fov=sw.fov;camera.updateProjectionMatrix()}
      camera.lookAt(0,0.1,-0.8);
      /* Llama real (#146): scroll del ruido de fuego; con
         reduced-motion la llama queda quieta en un fotograma
         ya formado, no apagada. */
      flameTimeUniform.value=reduced?0.7:t;
      renderer.render(scene,camera);
    }
  })();
  window.HabStage={
    setPokemon:function(p,z,dir){
      if(!p)return;
      var sameSpecies=!!(curP&&curP.id===p.id);
      endSweep(false);
      atk=null;particles=[];fxRings=[];slashes=[];ghosts=[];fxPops=[];shakeAmp=0;hv.classList.remove('attacking');
      turnStart=-1;turnRy=0;turnX=0;turnS=1;turnOrbit=0;
      if(mainImg)mainImg.style.filter='';
      if(tiltEl)tiltEl.style.opacity=1;
      curP=p;zoneKind=z?z.kind:'';hex=TYPE_COLORS[p.types[0]]||0xee8130;burst=1.6;
      appearDir=dir||0;
      /* La ficha SIEMPRE entra de frente en tres cuartos, cara
         visible: la órbita que el usuario dejó en una visita
         anterior (perfil o espaldas) no se hereda al reentrar en
         la misma especie. Solo el alternar shiny conserva el
         ángulo ('keep'), porque ahí no se entra: se transforma
         el mismo Pokémon en el sitio. */
      if(dir!=='keep'){backView=false;modelYaw=modelYawFor(p);modelTargetYaw=modelYawFor(p);modelPitch=modelPitchFor(p);if(!sameSpecies)modelScaleCur=0;updateBackBtn()}
      ensure();applyColors();resize();
      /* La hoja/toolbar asientan tras abrir: remediar y
         reencajar para que el héroe no quede hundido. */
      requestAnimationFrame(function(){resize()});
      setTimeout(function(){resize()},420);
      loadModel(p,{appear:!sameSpecies});
    },
    setBack:function(b){if(!!b!==backView){if((modelVisible||modelLoading)&&backBtn)backBtn.click();else doTurn()}},
    hop:function(){if(!reduced)hopStart=performance.now()},
    spin:function(){if(sweepStart>=0)endSweep(false);else startSweep()},
    attack:function(p,mv){ensureAudio();return startAttack(p,mv)},
    cancelFx:function(){atk=null;particles=[];fxRings=[];slashes=[];ghosts=[];fxPops=[];hv.classList.remove('attacking');endSweep(false)},
    relayout:function(){resize()},
    heroCenter:function(){
      if(!ST.zoneH)layoutStage();
      var desk=hv.clientWidth>820&&hv.clientHeight>520;
      var hb=desk?ST.bottom:Math.round(clamp(ST.top+ST.zoneH/2+(ST.contentH||ST.zoneH*0.7)/2,ST.top+(ST.contentH||0),ST.bottom));
      return {x:ST.cx,y:hb-(ST.contentH||ST.zoneH*0.7)/2,groundY:hb};
    },
    isModelVisible:function(){return !!modelVisible},
    capture:function(on){
      /* Al empezar la captura el modelo NO desaparece: se queda
         en escena hasta que la bola lo absorbe (capturePose).
         Solo la reserva 2D se oculta tras su clon. Al terminar,
         todo se restaura y el modelo vuelve a presidir. */
      if(on){
        capturePoseState=null;
        if(mainImg)mainImg.style.visibility='hidden';
        if(modelVisible&&modelObj){
          captureMats=[];
          modelObj.traverse(function(o){
            if(o.isMesh)(Array.isArray(o.material)?o.material:[o.material]).forEach(function(m){
              if(m&&captureMats.indexOf(m)<0)captureMats.push(m);
            });
          });
          captureMats.forEach(function(m){
            m.userData._cap={e:m.emissive?m.emissive.getHex():0,ei:m.emissiveIntensity||0,
              c:m.color?m.color.getHex():0xffffff};
          });
        }
      }else{
        captureHide=false;capturePoseState=null;
        if(captureMats)captureMats.forEach(function(m){
          var u=m.userData._cap;if(!u)return;
          if(m.emissive)m.emissive.setHex(u.e);
          if(m.emissiveIntensity!=null)m.emissiveIntensity=u.ei;
          if(m.color)m.color.setHex(u.c);
          delete m.userData._cap;
        });
        captureMats=null;
        if(mainImg)mainImg.style.visibility=modelVisible?'hidden':'visible';
        if(modelGroup)modelGroup.visible=modelVisible;
      }
    },
    capturePose:function(k,dxPx,dyPx,sil){
      /* Absorción: el modelo se vuelve luz roja y entra en la
         bola encogiéndose hacia ella, como en los juegos. */
      capturePoseState={k:clamp(k,0,1),dx:dxPx||0,dy:dyPx||0};
      if(captureMats&&sil!=null)captureMats.forEach(function(m){
        var u=m.userData._cap;if(!u)return;
        if(m.emissive){m.emissive.setHex(0xee1515);m.emissiveIntensity=sil*0.85}
        if(m.color)m.color.setHex(u.c).multiplyScalar(1-sil*0.55);
      });
    },
    captureAbsorbed:function(){
      captureHide=true;
      if(modelGroup)modelGroup.visible=false;
    }
  };
})();
