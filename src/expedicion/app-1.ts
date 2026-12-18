// @ts-nocheck -- Runtime fiel validado (151 modelos ready): se compila
// desde TypeScript con Bun sin cambiar comportamiento. La lógica pura
// nueva (ataques SV, datos, presupuesto) vive tipada estricta en
// src/lib/ y scripts/; este módulo legacy conserva su semántica exacta
// porque reescribirlo a mano arriesga la fidelidad visual aprobada.
declare const THREE: any;

var DATA=[
 {id:1,name:"Bulbasaur",types:["Planta","Veneno"],img:"/scene/faithful/7233d8d8b03b5fa9.png",cat:"Pokémon Semilla",desc:"Una rara semilla le fue plantada en el lomo al nacer. La planta brota y crece con este Pokémon.",stats:[["PS",45],["Ataque",49],["Defensa",49],["At. Esp.",65],["Def. Esp.",65],["Velocidad",45]],meta:"0,7 m · 6,9 kg · Gen I"},
 {"id":2,"name":"Ivysaur","types":["Planta","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png","cat":"Pokémon Semilla","desc":"Este Pokémon tiene un capullo en el lomo. Dicen que, al absorber nutrientes, el capullo se transforma en una flor grande.","stats":[["PS",60],["Ataque",62],["Defensa",63],["At. Esp.",80],["Def. Esp.",80],["Velocidad",60]],"meta":"1,0 m · 13,0 kg · Gen I"},
 {"id":3,"name":"Venusaur","types":["Planta","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/3.png","cat":"Pokémon Semilla","desc":"Después de un día de lluvia, el aroma de la flor que tiene en el lomo se intensifica y atrae a otros Pokémon.","stats":[["PS",80],["Ataque",82],["Defensa",83],["At. Esp.",100],["Def. Esp.",100],["Velocidad",80]],"meta":"2,0 m · 100,0 kg · Gen I"},
 {id:4,name:"Charmander",types:["Fuego"],img:"/scene/faithful/0c8e36e321cbd657.png",cat:"Pokémon Lagartija",desc:"Prefiere los sitios calientes. Dicen que cuando llueve sale vapor de la punta de su cola.",stats:[["PS",39],["Ataque",52],["Defensa",43],["At. Esp.",60],["Def. Esp.",50],["Velocidad",65]],meta:"0,6 m · 8,5 kg · Gen I"},
 {"id":5,"name":"Charmeleon","types":["Fuego"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/5.png","cat":"Pokémon Llama","desc":"Propina coletazos al rival para derribarlo, momento que aprovecha para hacerlo trizas con sus afiladas garras.","stats":[["PS",58],["Ataque",64],["Defensa",58],["At. Esp.",80],["Def. Esp.",65],["Velocidad",80]],"meta":"1,1 m · 19,0 kg · Gen I"},
 {id:6,name:"Charizard",types:["Fuego","Volador"],img:"/scene/faithful/b6d5b8ee9fb05dc6.png",cat:"Pokémon Llama",desc:"Escupe fuego tan caliente que puede fundir rocas. Sin querer, puede provocar incendios forestales.",stats:[["PS",78],["Ataque",84],["Defensa",78],["At. Esp.",109],["Def. Esp.",85],["Velocidad",100]],meta:"1,7 m · 90,5 kg · Gen I"},
 {id:7,name:"Squirtle",types:["Agua"],img:"/scene/faithful/37cda7bf8ad6f425.png",cat:"Pokémon Tortuguita",desc:"Cuando retrae su largo cuello dentro del caparazón, dispara agua a una presión increíble.",stats:[["PS",44],["Ataque",48],["Defensa",65],["At. Esp.",50],["Def. Esp.",64],["Velocidad",43]],meta:"0,5 m · 9,0 kg · Gen I"},
 {"id":8,"name":"Wartortle","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/8.png","cat":"Pokémon Tortuga","desc":"Si le dan un golpecito en la cabeza, retrae el cuerpo en el caparazón para protegerse, aunque la punta de la cola siempre le asoma un poco.","stats":[["PS",59],["Ataque",63],["Defensa",80],["At. Esp.",65],["Def. Esp.",80],["Velocidad",58]],"meta":"1,0 m · 22,5 kg · Gen I"},
 {"id":9,"name":"Blastoise","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/9.png","cat":"Pokémon Armazón","desc":"Para acabar con su enemigo, lo aplasta con el peso de su cuerpo. En momentos de apuro, se esconde en el caparazón.","stats":[["PS",79],["Ataque",83],["Defensa",100],["At. Esp.",85],["Def. Esp.",105],["Velocidad",78]],"meta":"1,6 m · 85,5 kg · Gen I"},
 {"id":10,"name":"Caterpie","types":["Bicho"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/10.png","cat":"Pokémon Gusano","desc":"Su antena roja desprende un gran hedor para repeler a los enemigos. Muda repetidamente al crecer.","stats":[["PS",45],["Ataque",30],["Defensa",35],["At. Esp.",20],["Def. Esp.",20],["Velocidad",45]],"meta":"0,3 m · 2,9 kg · Gen I"},
 {"id":11,"name":"Metapod","types":["Bicho"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/11.png","cat":"Pokémon Capullo","desc":"Su débil cuerpo está recubierto de una coraza dura como el acero. Permanece inmóvil hasta que evoluciona.","stats":[["PS",50],["Ataque",20],["Defensa",55],["At. Esp.",25],["Def. Esp.",25],["Velocidad",30]],"meta":"0,7 m · 9,9 kg · Gen I"},
 {"id":12,"name":"Butterfree","types":["Bicho","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/12.png","cat":"Pokémon Mariposa","desc":"Adora el néctar de las flores. Una pequeña cantidad de polen le basta para localizar prados floridos.","stats":[["PS",60],["Ataque",45],["Defensa",50],["At. Esp.",90],["Def. Esp.",80],["Velocidad",70]],"meta":"1,1 m · 32,0 kg · Gen I"},
 {"id":13,"name":"Weedle","types":["Bicho","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/13.png","cat":"Pokémon Oruga","desc":"Suele habitar bosques y praderas. Tiene un afilado y venenoso aguijón de unos 5 cm encima de la cabeza.","stats":[["PS",40],["Ataque",35],["Defensa",30],["At. Esp.",20],["Def. Esp.",20],["Velocidad",50]],"meta":"0,3 m · 3,2 kg · Gen I"},
 {"id":14,"name":"Kakuna","types":["Bicho","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/14.png","cat":"Pokémon Capullo","desc":"Casi incapaz de moverse, este Pokémon solo puede endurecer su caparazón para protegerse.","stats":[["PS",45],["Ataque",25],["Defensa",50],["At. Esp.",25],["Def. Esp.",25],["Velocidad",35]],"meta":"0,6 m · 10,0 kg · Gen I"},
 {"id":15,"name":"Beedrill","types":["Bicho","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/15.png","cat":"Pokémon Abeja Veneno","desc":"En ocasiones forma enjambres. Revolotea a gran velocidad y ataca clavando repetidas veces el aguijón venenoso del abdomen.","stats":[["PS",65],["Ataque",90],["Defensa",40],["At. Esp.",45],["Def. Esp.",80],["Velocidad",75]],"meta":"1,0 m · 29,5 kg · Gen I"},
 {"id":16,"name":"Pidgey","types":["Normal","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/16.png","cat":"Pokémon Pajarito","desc":"Es de carácter pacífico y prefiere no combatir, pero contraataca ferozmente si lo molestan.","stats":[["PS",40],["Ataque",45],["Defensa",40],["At. Esp.",35],["Def. Esp.",35],["Velocidad",56]],"meta":"0,3 m · 1,8 kg · Gen I"},
 {"id":17,"name":"Pidgeotto","types":["Normal","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/17.png","cat":"Pokémon Pájaro","desc":"Muy protector de su amplio territorio, este Pokémon picoteará ferozmente a los intrusos.","stats":[["PS",63],["Ataque",60],["Defensa",55],["At. Esp.",50],["Def. Esp.",50],["Velocidad",71]],"meta":"1,1 m · 30,0 kg · Gen I"},
 {"id":18,"name":"Pidgeot","types":["Normal","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/18.png","cat":"Pokémon Pájaro","desc":"Cuando caza, planea a ras del agua y atrapa con las garras a presas como los Magikarp.","stats":[["PS",83],["Ataque",80],["Defensa",75],["At. Esp.",70],["Def. Esp.",70],["Velocidad",101]],"meta":"1,5 m · 39,5 kg · Gen I"},
 {"id":19,"name":"Rattata","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/19.png","cat":"Pokémon Ratón","desc":"Su capacidad de adaptación le permite vivir en cualquier lugar. Es tremendamente cauteloso.","stats":[["PS",30],["Ataque",56],["Defensa",35],["At. Esp.",25],["Def. Esp.",35],["Velocidad",72]],"meta":"0,3 m · 3,5 kg · Gen I"},
 {"id":20,"name":"Raticate","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/20.png","cat":"Pokémon Ratón","desc":"Roe objetos duros para limar sus incisivos, que nunca dejan de crecer. Con ellos puede destruir incluso paredes de hormigón.","stats":[["PS",55],["Ataque",81],["Defensa",60],["At. Esp.",50],["Def. Esp.",70],["Velocidad",97]],"meta":"0,7 m · 18,5 kg · Gen I"},
 {"id":21,"name":"Spearow","types":["Normal","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/21.png","cat":"Pokémon Pajarito","desc":"Agita sin cesar sus cortas alas para mantener el vuelo. Busca presas entre la hierba con el pico.","stats":[["PS",40],["Ataque",60],["Defensa",30],["At. Esp.",31],["Def. Esp.",31],["Velocidad",70]],"meta":"0,3 m · 2,0 kg · Gen I"},
 {"id":22,"name":"Fearow","types":["Normal","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/22.png","cat":"Pokémon Pico","desc":"Tiene energía para volar todo el día con sus grandes alas. Lucha con su afilado pico.","stats":[["PS",65],["Ataque",90],["Defensa",65],["At. Esp.",61],["Def. Esp.",61],["Velocidad",100]],"meta":"1,2 m · 38,0 kg · Gen I"},
 {"id":23,"name":"Ekans","types":["Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/23.png","cat":"Pokémon Serpiente","desc":"La longitud de este Pokémon aumenta con el tiempo. Por la noche, se enrosca en las ramas de los árboles para descansar.","stats":[["PS",35],["Ataque",60],["Defensa",44],["At. Esp.",40],["Def. Esp.",54],["Velocidad",55]],"meta":"2,0 m · 6,9 kg · Gen I"},
 {"id":24,"name":"Arbok","types":["Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/24.png","cat":"Pokémon Cobra","desc":"Aterroriza a sus enemigos con el espeluznante sonido que produce al exhalar aire tras hinchar el pecho en señal de amenaza.","stats":[["PS",60],["Ataque",95],["Defensa",69],["At. Esp.",65],["Def. Esp.",79],["Velocidad",80]],"meta":"3,5 m · 65,0 kg · Gen I"},
 {id:25,name:"Pikachu",types:["Eléctrico"],img:"/scene/faithful/759ceafdb4b8d637.png",cat:"Pokémon Ratón",desc:"Tiene unas bolsas en las mejillas donde almacena electricidad. Las descarga de noche, mientras duerme.",stats:[["PS",35],["Ataque",55],["Defensa",40],["At. Esp.",50],["Def. Esp.",50],["Velocidad",90]],meta:"0,4 m · 6,0 kg · Gen I"},
 {"id":26,"name":"Raichu","types":["Eléctrico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/26.png","cat":"Pokémon Ratón","desc":"Cuando se carga de electricidad, se le tensan los músculos y se vuelve más agresivo de lo normal.","stats":[["PS",60],["Ataque",90],["Defensa",55],["At. Esp.",90],["Def. Esp.",80],["Velocidad",110]],"meta":"0,8 m · 30,0 kg · Gen I"},
 {"id":27,"name":"Sandshrew","types":["Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/27.png","cat":"Pokémon Ratón","desc":"Puede salvarse de una caída desde cualquier altura haciéndose una bola y rebotando contra el suelo.","stats":[["PS",50],["Ataque",75],["Defensa",85],["At. Esp.",20],["Def. Esp.",30],["Velocidad",40]],"meta":"0,6 m · 12,0 kg · Gen I"},
 {"id":28,"name":"Sandslash","types":["Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/28.png","cat":"Pokémon Ratón","desc":"Sus afiladas púas, con las que ataca al rival tras hacerse una bola, son partes endurecidas de su piel.","stats":[["PS",75],["Ataque",100],["Defensa",110],["At. Esp.",45],["Def. Esp.",55],["Velocidad",65]],"meta":"1,0 m · 29,5 kg · Gen I"},
 {"id":29,"name":"Nidoran♀","types":["Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/29.png","cat":"Pokémon Pin Veneno","desc":"Aunque no le gusta luchar, una sola gota del veneno de sus púas puede resultar letal.","stats":[["PS",55],["Ataque",47],["Defensa",52],["At. Esp.",40],["Def. Esp.",40],["Velocidad",41]],"meta":"0,4 m · 7,0 kg · Gen I"},
 {"id":30,"name":"Nidorina","types":["Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/30.png","cat":"Pokémon Pin Veneno","desc":"Si percibe peligro, eriza las púas de todo el cuerpo. Sus púas crecen más despacio que las de Nidorino.","stats":[["PS",70],["Ataque",62],["Defensa",67],["At. Esp.",55],["Def. Esp.",55],["Velocidad",56]],"meta":"0,8 m · 20,0 kg · Gen I"},
 {"id":31,"name":"Nidoqueen","types":["Veneno","Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/31.png","cat":"Pokémon Taladro","desc":"Tiene el cuerpo recubierto de duras escamas. No duda en arriesgar su vida para proteger a las crías de su madriguera.","stats":[["PS",90],["Ataque",92],["Defensa",87],["At. Esp.",75],["Def. Esp.",85],["Velocidad",76]],"meta":"1,3 m · 60,0 kg · Gen I"},
 {"id":32,"name":"Nidoran♂","types":["Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/32.png","cat":"Pokémon Pin Veneno","desc":"Saca las orejas por encima de la hierba para explorar el terreno. Usa su cuerno venenoso para defenderse.","stats":[["PS",46],["Ataque",57],["Defensa",40],["At. Esp.",40],["Def. Esp.",40],["Velocidad",50]],"meta":"0,5 m · 9,0 kg · Gen I"},
 {"id":33,"name":"Nidorino","types":["Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/33.png","cat":"Pokémon Pin Veneno","desc":"Un Pokémon de carácter violento. Ataca a los enemigos con el cuerno, que libera un potente veneno al ensartarlos.","stats":[["PS",61],["Ataque",72],["Defensa",57],["At. Esp.",55],["Def. Esp.",55],["Velocidad",65]],"meta":"0,9 m · 19,5 kg · Gen I"},
 {"id":34,"name":"Nidoking","types":["Veneno","Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/34.png","cat":"Pokémon Taladro","desc":"Con un golpe de su poderosa cola puede partir un poste de teléfono como si fuese una cerilla.","stats":[["PS",81],["Ataque",102],["Defensa",77],["At. Esp.",85],["Def. Esp.",75],["Velocidad",85]],"meta":"1,4 m · 62,0 kg · Gen I"},
 {"id":35,"name":"Clefairy","types":["Hada"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/35.png","cat":"Pokémon Hada","desc":"La luz de luna que guarda en las alas del lomo parece darle la habilidad de flotar en el aire.","stats":[["PS",70],["Ataque",45],["Defensa",48],["At. Esp.",60],["Def. Esp.",65],["Velocidad",35]],"meta":"0,6 m · 7,5 kg · Gen I"},
 {"id":36,"name":"Clefable","types":["Hada"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/36.png","cat":"Pokémon Hada","desc":"Este Pokémon de aspecto feérico, raramente visto por los humanos, corre a esconderse en cuanto detecta que hay alguien cerca.","stats":[["PS",95],["Ataque",70],["Defensa",73],["At. Esp.",95],["Def. Esp.",90],["Velocidad",60]],"meta":"1,3 m · 40,0 kg · Gen I"},
 {"id":37,"name":"Vulpix","types":["Fuego"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/37.png","cat":"Pokémon Zorro","desc":"A medida que crece, el pelo de sus seis cálidas colas se va volviendo más suave, lustroso y bello.","stats":[["PS",38],["Ataque",41],["Defensa",40],["At. Esp.",50],["Def. Esp.",65],["Velocidad",65]],"meta":"0,6 m · 9,9 kg · Gen I"},
 {"id":38,"name":"Ninetales","types":["Fuego"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/38.png","cat":"Pokémon Zorro","desc":"Tiene nueve largas colas y un pelaje con un brillo dorado. Dicen que este Pokémon llega a vivir mil años.","stats":[["PS",73],["Ataque",76],["Defensa",75],["At. Esp.",81],["Def. Esp.",100],["Velocidad",100]],"meta":"1,1 m · 19,9 kg · Gen I"},
 {id:39,name:"Jigglypuff",types:["Normal","Hada"],img:"/scene/faithful/2d8fa64258727708.png",cat:"Pokémon Globo",desc:"Cuando sus enormes ojos tiemblan, canta una melodía misteriosamente reconfortante que duerme a sus enemigos.",stats:[["PS",115],["Ataque",45],["Defensa",20],["At. Esp.",45],["Def. Esp.",25],["Velocidad",20]],meta:"0,5 m · 5,5 kg · Gen I"},
 {"id":40,"name":"Wigglypuff","types":["Normal","Hada"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/40.png","cat":"Pokémon Globo","desc":"Es como un peluche suave, tan agradable al tacto que, cuando alguien lo toca, no puede dejar de acariciarlo.","stats":[["PS",140],["Ataque",70],["Defensa",45],["At. Esp.",85],["Def. Esp.",50],["Velocidad",45]],"meta":"1,0 m · 12,0 kg · Gen I"},
 {"id":41,"name":"Zubat","types":["Veneno","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/41.png","cat":"Pokémon Murciélago","desc":"Duerme en cuevas oscuras. Al haber perdido los ojos, no percibe la luz, pero emite ondas ultrasónicas por la boca para examinar los alrededores mientras vuela.","stats":[["PS",40],["Ataque",45],["Defensa",35],["At. Esp.",30],["Def. Esp.",40],["Velocidad",55]],"meta":"0,8 m · 7,5 kg · Gen I"},
 {"id":42,"name":"Golbat","types":["Veneno","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/42.png","cat":"Pokémon Murciélago","desc":"Clava sus afilados colmillos en otros seres vivos para chuparles la sangre. Al analizarlos, notamos que están huecos por dentro, como tubos.","stats":[["PS",75],["Ataque",80],["Defensa",70],["At. Esp.",65],["Def. Esp.",75],["Velocidad",90]],"meta":"1,6 m · 55,0 kg · Gen I"},
 {"id":43,"name":"Oddish","types":["Planta","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/43.png","cat":"Pokémon Hierbajo","desc":"Vaga durante la noche, despertado por la luz de la luna. De día permanece inmóvil bajo la tierra.","stats":[["PS",45],["Ataque",50],["Defensa",55],["At. Esp.",75],["Def. Esp.",65],["Velocidad",30]],"meta":"0,5 m · 5,4 kg · Gen I"},
 {"id":44,"name":"Gloom","types":["Planta","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/44.png","cat":"Pokémon Hierbajo","desc":"Segrega a modo de saliva un néctar pegajoso. Aunque es dulce, su olor es demasiado repulsivo como para acercarse.","stats":[["PS",60],["Ataque",65],["Defensa",70],["At. Esp.",85],["Def. Esp.",75],["Velocidad",40]],"meta":"0,8 m · 8,6 kg · Gen I"},
 {"id":45,"name":"Vileplume","types":["Planta","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/45.png","cat":"Pokémon Flor","desc":"Posee los pétalos más grandes del mundo, desde los que desprende una cantidad ingente de polen alergénico.","stats":[["PS",75],["Ataque",80],["Defensa",85],["At. Esp.",110],["Def. Esp.",90],["Velocidad",50]],"meta":"1,2 m · 18,6 kg · Gen I"},
 {"id":46,"name":"Paras","types":["Bicho","Planta"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/46.png","cat":"Pokémon Hongo","desc":"Se suele dejar ver en bosques húmedos, cerca de las raíces de los árboles. Nace sin las setas tochukaso del lomo, que brotan a medida que crece.","stats":[["PS",35],["Ataque",70],["Defensa",55],["At. Esp.",45],["Def. Esp.",55],["Velocidad",25]],"meta":"0,3 m · 5,4 kg · Gen I"},
 {"id":47,"name":"Parasect","types":["Bicho","Planta"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/47.png","cat":"Pokémon Hongo","desc":"A veces se encuentran en los bosques ejemplares inmóviles sin la seta del lomo. Esto corrobora la teoría de que es la enorme seta quien los domina.","stats":[["PS",60],["Ataque",95],["Defensa",80],["At. Esp.",60],["Def. Esp.",80],["Velocidad",30]],"meta":"1,0 m · 29,5 kg · Gen I"},
 {"id":48,"name":"Venonat","types":["Bicho","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/48.png","cat":"Pokémon Insecto","desc":"Los ojos le funcionan como radar. Gracias a ellos, puede moverse en la oscuridad y disparar potentes rayos.","stats":[["PS",60],["Ataque",55],["Defensa",50],["At. Esp.",40],["Def. Esp.",55],["Velocidad",45]],"meta":"1,0 m · 30,0 kg · Gen I"},
 {"id":49,"name":"Venomoth","types":["Bicho","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/49.png","cat":"Pokémon Polilla Ven.","desc":"Cuando ataca, agita sus grandes alas violentamente para esparcir polvo venenoso a su alrededor.","stats":[["PS",70],["Ataque",65],["Defensa",60],["At. Esp.",90],["Def. Esp.",75],["Velocidad",90]],"meta":"1,5 m · 12,5 kg · Gen I"},
 {"id":50,"name":"Diglett","types":["Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/50.png","cat":"Pokémon Topo","desc":"Su piel es muy fina. Si se expone a la luz, su sangre se calienta y se queda sin fuerzas.","stats":[["PS",10],["Ataque",55],["Defensa",25],["At. Esp.",35],["Def. Esp.",45],["Velocidad",95]],"meta":"0,2 m · 0,8 kg · Gen I"},
 {"id":51,"name":"Dugtrio","types":["Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/51.png","cat":"Pokémon Topo","desc":"En combate, cava la tierra, se esconde y sale de repente para golpear a su rival. Nunca se sabe por dónde puede aparecer.","stats":[["PS",35],["Ataque",100],["Defensa",50],["At. Esp.",50],["Def. Esp.",70],["Velocidad",120]],"meta":"0,7 m · 33,3 kg · Gen I"},
 {"id":52,"name":"Meowth","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/52.png","cat":"Pokémon Gato Araña","desc":"Le fascina todo lo que brilla. Si ve algo que destelle, la moneda de oro que tiene en la frente brillará.","stats":[["PS",40],["Ataque",45],["Defensa",35],["At. Esp.",40],["Def. Esp.",40],["Velocidad",90]],"meta":"0,4 m · 4,2 kg · Gen I"},
 {"id":53,"name":"Persian","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/53.png","cat":"Pokémon Gato Fino","desc":"Tiene un carácter muy fuerte. Cuando estira la cola, conviene tener cuidado, pues podría indicar que está a punto de abalanzarse y morder.","stats":[["PS",65],["Ataque",70],["Defensa",60],["At. Esp.",65],["Def. Esp.",65],["Velocidad",115]],"meta":"1,0 m · 32,0 kg · Gen I"},
 {"id":54,"name":"Psyduck","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/54.png","cat":"Pokémon Pato","desc":"Cuando su jaqueca crónica empeora, desata unos poderes misteriosos, pero después no parece recordar nada de lo ocurrido.","stats":[["PS",50],["Ataque",52],["Defensa",48],["At. Esp.",65],["Def. Esp.",50],["Velocidad",55]],"meta":"0,8 m · 19,6 kg · Gen I"},
 {"id":55,"name":"Golduck","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/55.png","cat":"Pokémon Pato","desc":"Nada con elegancia por las tranquilas aguas de ríos y lagos, donde se siente como pez en el agua.","stats":[["PS",80],["Ataque",82],["Defensa",78],["At. Esp.",95],["Def. Esp.",80],["Velocidad",85]],"meta":"1,7 m · 76,6 kg · Gen I"},
 {"id":56,"name":"Mankey","types":["Lucha"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/56.png","cat":"Pokémon Mono Cerdo","desc":"Da miedo porque, aunque habitualmente se muestra tranquilo, monta en cólera al instante por la menor nimiedad.","stats":[["PS",40],["Ataque",80],["Defensa",35],["At. Esp.",35],["Def. Esp.",45],["Velocidad",70]],"meta":"0,5 m · 28,0 kg · Gen I"},
 {"id":57,"name":"Primeape","types":["Lucha"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/57.png","cat":"Pokémon Mono Cerdo","desc":"Según muestran los estudios de un investigador Pokémon, Primeape sigue enfadado incluso dentro de la Poké Ball.","stats":[["PS",65],["Ataque",105],["Defensa",60],["At. Esp.",60],["Def. Esp.",70],["Velocidad",95]],"meta":"1,0 m · 32,0 kg · Gen I"},
 {"id":58,"name":"Growlithe","types":["Fuego"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/58.png","cat":"Pokémon Perrito","desc":"Un Pokémon afectuoso y leal por naturaleza. Para ahuyentar al enemigo, se pone a ladrar y a dar bocados.","stats":[["PS",55],["Ataque",70],["Defensa",45],["At. Esp.",70],["Def. Esp.",50],["Velocidad",60]],"meta":"0,7 m · 19,0 kg · Gen I"},
 {"id":59,"name":"Arcanine","types":["Fuego"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/59.png","cat":"Pokémon Leyenda","desc":"Su imponente ladrido rebosa majestuosidad de tal forma que todo el que lo escucha no puede sino postrarse ante él.","stats":[["PS",90],["Ataque",110],["Defensa",80],["At. Esp.",100],["Def. Esp.",80],["Velocidad",95]],"meta":"1,9 m · 155,0 kg · Gen I"},
 {"id":60,"name":"Poliwag","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/60.png","cat":"Pokémon Renacuajo","desc":"Parece que prefiere nadar a caminar, pues las patas le acaban de crecer y aún no le permiten andar bien.","stats":[["PS",40],["Ataque",50],["Defensa",40],["At. Esp.",40],["Def. Esp.",40],["Velocidad",90]],"meta":"0,6 m · 12,4 kg · Gen I"},
 {"id":61,"name":"Poliwhirl","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/61.png","cat":"Pokémon Renacuajo","desc":"Toda su piel está húmeda, pero la zona del vientre, donde está la espiral, tiene un tacto especialmente suave.","stats":[["PS",65],["Ataque",65],["Defensa",65],["At. Esp.",50],["Def. Esp.",50],["Velocidad",90]],"meta":"1,0 m · 20,0 kg · Gen I"},
 {"id":62,"name":"Poliwrath","types":["Agua","Lucha"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/62.png","cat":"Pokémon Renacuajo","desc":"Puede utilizar sus fornidos brazos y piernas para correr muy brevemente por la superficie del agua.","stats":[["PS",90],["Ataque",95],["Defensa",95],["At. Esp.",70],["Def. Esp.",90],["Velocidad",70]],"meta":"1,3 m · 54,0 kg · Gen I"},
 {"id":63,"name":"Abra","types":["Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/63.png","cat":"Pokémon Psi","desc":"Duerme 18 horas al día e, incluso entonces, es capaz de usar una serie de poderes extrasensoriales.","stats":[["PS",25],["Ataque",20],["Defensa",15],["At. Esp.",105],["Def. Esp.",55],["Velocidad",90]],"meta":"0,9 m · 19,5 kg · Gen I"},
 {"id":64,"name":"Kadabra","types":["Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/64.png","cat":"Pokémon Psi","desc":"Si usa sus habilidades, emite ondas alfa especiales que hacen que las máquinas fallen.","stats":[["PS",40],["Ataque",35],["Defensa",30],["At. Esp.",120],["Def. Esp.",70],["Velocidad",105]],"meta":"1,3 m · 56,5 kg · Gen I"},
 {"id":65,"name":"Alakazam","types":["Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/65.png","cat":"Pokémon Psi","desc":"Sus neuronas se multiplican continuamente durante su vida. Por eso, siempre lo recuerda todo.","stats":[["PS",55],["Ataque",50],["Defensa",45],["At. Esp.",135],["Def. Esp.",95],["Velocidad",120]],"meta":"1,5 m · 48,0 kg · Gen I"},
 {"id":66,"name":"Machop","types":["Lucha"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/66.png","cat":"Pokémon Superpoder","desc":"Es una masa de músculos y, pese a su pequeño tamaño, tiene fuerza de sobra para levantar en brazos a cien personas.","stats":[["PS",70],["Ataque",80],["Defensa",50],["At. Esp.",35],["Def. Esp.",35],["Velocidad",35]],"meta":"0,8 m · 19,5 kg · Gen I"},
 {"id":67,"name":"Machoke","types":["Lucha"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/67.png","cat":"Pokémon Superpoder","desc":"Puede levantar un camión con una sola mano. Utiliza su fuerza para ayudar a la gente en trabajos que la requieren.","stats":[["PS",80],["Ataque",100],["Defensa",70],["At. Esp.",50],["Def. Esp.",60],["Velocidad",45]],"meta":"1,5 m · 70,5 kg · Gen I"},
 {"id":68,"name":"Machamp","types":["Lucha"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/68.png","cat":"Pokémon Superpoder","desc":"Usa sus cuatro brazos para asir las extremidades del adversario e inmovilizarlo y, luego, lo arroja hasta donde alcanza la vista.","stats":[["PS",90],["Ataque",130],["Defensa",80],["At. Esp.",65],["Def. Esp.",85],["Velocidad",55]],"meta":"1,6 m · 130,0 kg · Gen I"},
 {"id":69,"name":"Bellsprout","types":["Planta","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/69.png","cat":"Pokémon Flor","desc":"Aunque su cuerpo es extremadamente delgado, es muy rápido a la hora de capturar sus presas.","stats":[["PS",50],["Ataque",75],["Defensa",35],["At. Esp.",70],["Def. Esp.",30],["Velocidad",40]],"meta":"0,7 m · 4,0 kg · Gen I"},
 {"id":70,"name":"Weepinbell","types":["Planta","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/70.png","cat":"Pokémon Matamoscas","desc":"Escupe un polvo tóxico con el que inmoviliza al enemigo y, luego, lo remata rociándolo con un fluido corrosivo.","stats":[["PS",65],["Ataque",90],["Defensa",50],["At. Esp.",85],["Def. Esp.",45],["Velocidad",55]],"meta":"1,0 m · 6,4 kg · Gen I"},
 {"id":71,"name":"Victreebel","types":["Planta","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/71.png","cat":"Pokémon Matamoscas","desc":"Sus jugos gástricos son capaces de disolver completamente cualquier cosa que ingiera por dura que sea.","stats":[["PS",80],["Ataque",105],["Defensa",65],["At. Esp.",100],["Def. Esp.",70],["Velocidad",70]],"meta":"1,7 m · 15,5 kg · Gen I"},
 {"id":72,"name":"Tentacool","types":["Agua","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/72.png","cat":"Pokémon Medusa","desc":"Tiene unos órganos cristalinos que parecen ojos desde los que dispara misteriosos rayos de luz.","stats":[["PS",40],["Ataque",40],["Defensa",35],["At. Esp.",50],["Def. Esp.",100],["Velocidad",70]],"meta":"0,9 m · 45,5 kg · Gen I"},
 {"id":73,"name":"Tentacruel","types":["Agua","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/73.png","cat":"Pokémon Medusa","desc":"Cuando combate, extiende sus 80 tentáculos para atrapar al enemigo en una red venenosa.","stats":[["PS",80],["Ataque",70],["Defensa",65],["At. Esp.",80],["Def. Esp.",120],["Velocidad",100]],"meta":"1,6 m · 55,0 kg · Gen I"},
 {"id":74,"name":"Geodude","types":["Roca","Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/74.png","cat":"Pokémon Roca","desc":"Mucha gente no se percata, pero, si mirasen a su alrededor, verían que hay Geodude por todas partes.","stats":[["PS",40],["Ataque",80],["Defensa",100],["At. Esp.",30],["Def. Esp.",30],["Velocidad",20]],"meta":"0,4 m · 20,0 kg · Gen I"},
 {"id":75,"name":"Graveler","types":["Roca","Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/75.png","cat":"Pokémon Roca","desc":"Su comida preferida son las rocas cubiertas de musgo. Llega a comer más de una tonelada al día y causa un gran estruendo al masticar.","stats":[["PS",55],["Ataque",95],["Defensa",115],["At. Esp.",45],["Def. Esp.",45],["Velocidad",35]],"meta":"1,0 m · 105,0 kg · Gen I"},
 {"id":76,"name":"Golem","types":["Roca","Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/76.png","cat":"Pokémon Megatón","desc":"Es capaz de explotar a voluntad. Utiliza el impulso de la explosión para saltar de una montaña a otra.","stats":[["PS",80],["Ataque",120],["Defensa",130],["At. Esp.",55],["Def. Esp.",65],["Velocidad",45]],"meta":"1,4 m · 300,0 kg · Gen I"},
 {"id":77,"name":"Ponyta","types":["Fuego"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/77.png","cat":"Pokémon Caballo Fuego","desc":"Forman manadas en las praderas. La crin de fuego no les crece hasta una hora después de nacer.","stats":[["PS",50],["Ataque",85],["Defensa",55],["At. Esp.",65],["Def. Esp.",65],["Velocidad",90]],"meta":"1,0 m · 30,0 kg · Gen I"},
 {"id":78,"name":"Rapidash","types":["Fuego"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/78.png","cat":"Pokémon Caballo Fuego","desc":"El brillo de su crin ardiente hace que parezca una flecha al galopar. Puede atravesar Hisui en un día y medio gracias a su velocidad prodigiosa.","stats":[["PS",65],["Ataque",100],["Defensa",70],["At. Esp.",80],["Def. Esp.",80],["Velocidad",105]],"meta":"1,7 m · 95,0 kg · Gen I"},
 {"id":79,"name":"Slowpoke","types":["Agua","Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/79.png","cat":"Pokémon Atontado","desc":"Descansa ocioso junto al agua. Aunque le muerdan la cola, no se percata en todo el día.","stats":[["PS",90],["Ataque",65],["Defensa",65],["At. Esp.",40],["Def. Esp.",40],["Velocidad",15]],"meta":"1,2 m · 36,0 kg · Gen I"},
 {"id":80,"name":"Slowbro","types":["Agua","Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/80.png","cat":"Pokémon Ermitaño","desc":"Al Shellder que le muerde la cola le gusta tanto el sabor de la sustancia que secreta por ella que se resiste a desprenderse.","stats":[["PS",95],["Ataque",75],["Defensa",110],["At. Esp.",100],["Def. Esp.",80],["Velocidad",30]],"meta":"1,6 m · 78,5 kg · Gen I"},
 {"id":81,"name":"Magnemite","types":["Eléctrico","Acero"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/81.png","cat":"Pokémon Imán","desc":"Se desplaza flotando por el aire mientras emite ondas electromagnéticas y similares a través de las unidades laterales.","stats":[["PS",25],["Ataque",35],["Defensa",70],["At. Esp.",95],["Def. Esp.",55],["Velocidad",45]],"meta":"0,3 m · 6,0 kg · Gen I"},
 {"id":82,"name":"Magneton","types":["Eléctrico","Acero"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/82.png","cat":"Pokémon Imán","desc":"Están formados por Magnemite unidos. Se dice que aparecen en gran número cuando hay muchas manchas solares.","stats":[["PS",50],["Ataque",60],["Defensa",95],["At. Esp.",120],["Def. Esp.",70],["Velocidad",70]],"meta":"1,0 m · 60,0 kg · Gen I"},
 {"id":83,"name":"Farfetch'd","types":["Normal","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/83.png","cat":"Pokémon Pato Salvaje","desc":"No puede vivir sin el puerro que lleva, así que lo protege de sus atacantes con todas sus fuerzas.","stats":[["PS",52],["Ataque",90],["Defensa",55],["At. Esp.",58],["Def. Esp.",62],["Velocidad",60]],"meta":"0,8 m · 15,0 kg · Gen I"},
 {"id":84,"name":"Doduo","types":["Normal","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/84.png","cat":"Pokémon Ave Gemela","desc":"Sus cabezas nunca duermen al mismo tiempo, sino que se turnan para montar guardias de aproximadamente una hora.","stats":[["PS",35],["Ataque",85],["Defensa",45],["At. Esp.",35],["Def. Esp.",35],["Velocidad",75]],"meta":"1,4 m · 39,2 kg · Gen I"},
 {"id":85,"name":"Dodrio","types":["Normal","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/85.png","cat":"Pokémon Ave Triple","desc":"La cabeza más fuerte y con el cuello más grueso hace las veces de líder y toma las riendas del cuerpo.","stats":[["PS",60],["Ataque",110],["Defensa",70],["At. Esp.",60],["Def. Esp.",60],["Velocidad",110]],"meta":"1,8 m · 85,2 kg · Gen I"},
 {"id":86,"name":"Seel","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/86.png","cat":"Pokémon León Marino","desc":"Nada feliz de un lado para otro en los mares helados donde flotan trozos de hielo. Cuanto más frío hace, mejor se siente.","stats":[["PS",65],["Ataque",45],["Defensa",55],["At. Esp.",45],["Def. Esp.",70],["Velocidad",45]],"meta":"1,1 m · 90,0 kg · Gen I"},
 {"id":87,"name":"Dewgong","types":["Agua","Hielo"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/87.png","cat":"Pokémon León Marino","desc":"Conserva energía térmica en su interior para protegerse del frío. Alcanza los 15 km/h hasta en los mares más fríos.","stats":[["PS",90],["Ataque",70],["Defensa",80],["At. Esp.",70],["Def. Esp.",95],["Velocidad",70]],"meta":"1,7 m · 120,0 kg · Gen I"},
 {"id":88,"name":"Grimer","types":["Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/88.png","cat":"Pokémon Lodo","desc":"Cuando se une a otro compañero de su especie, se generan nuevos tipos de sustancia venenosa.","stats":[["PS",80],["Ataque",80],["Defensa",50],["At. Esp.",40],["Def. Esp.",50],["Velocidad",25]],"meta":"0,9 m · 30,0 kg · Gen I"},
 {"id":89,"name":"Muk","types":["Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/89.png","cat":"Pokémon Lodo","desc":"Es pestilente y los componentes tóxicos de su cuerpo hacen que, a su paso, cualquier planta se marchite.","stats":[["PS",105],["Ataque",105],["Defensa",75],["At. Esp.",65],["Def. Esp.",100],["Velocidad",50]],"meta":"1,2 m · 30,0 kg · Gen I"},
 {"id":90,"name":"Shellder","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/90.png","cat":"Pokémon Bivalvo","desc":"Cuando atenaza a sus enemigos, se vuelve vulnerable. Por eso solo utiliza esta técnica como último recurso.","stats":[["PS",30],["Ataque",65],["Defensa",100],["At. Esp.",45],["Def. Esp.",25],["Velocidad",40]],"meta":"0,3 m · 4,0 kg · Gen I"},
 {"id":91,"name":"Cloyster","types":["Agua","Hielo"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/91.png","cat":"Pokémon Bivalvo","desc":"Cuando lo atacan, se defiende lanzando púas en sucesión. Nadie sabe realmente qué se oculta bajo la concha.","stats":[["PS",50],["Ataque",95],["Defensa",180],["At. Esp.",85],["Def. Esp.",45],["Velocidad",70]],"meta":"1,5 m · 132,5 kg · Gen I"},
 {"id":92,"name":"Gastly","types":["Fantasma","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/92.png","cat":"Pokémon Gas","desc":"Nació a partir de gases venenosos que asfixiarían a cualquiera que se viera envuelto en ellos.","stats":[["PS",30],["Ataque",35],["Defensa",30],["At. Esp.",100],["Def. Esp.",35],["Velocidad",80]],"meta":"1,3 m · 0,1 kg · Gen I"},
 {"id":93,"name":"Haunter","types":["Fantasma","Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/93.png","cat":"Pokémon Gas","desc":"Utiliza su lengua gaseosa para absorberles la vida a sus víctimas. Acecha a sus presas en la oscuridad.","stats":[["PS",45],["Ataque",50],["Defensa",45],["At. Esp.",115],["Def. Esp.",55],["Velocidad",95]],"meta":"1,6 m · 0,1 kg · Gen I"},
 {id:94,name:"Gengar",types:["Fantasma","Veneno"],img:"/scene/faithful/b6549b80537676fc.png",cat:"Pokémon Sombra",desc:"En las noches de luna llena, roba las sombras de la gente que pasa y se ríe de su terror.",stats:[["PS",60],["Ataque",65],["Defensa",60],["At. Esp.",130],["Def. Esp.",75],["Velocidad",110]],meta:"1,5 m · 40,5 kg · Gen I"},
 {"id":95,"name":"Onix","types":["Roca","Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/95.png","cat":"Pokémon Serpiente Roca","desc":"Suele vivir bajo tierra. Va buscando comida a medida que se abre camino a 80 km/h.","stats":[["PS",35],["Ataque",45],["Defensa",160],["At. Esp.",30],["Def. Esp.",45],["Velocidad",70]],"meta":"8,8 m · 210,0 kg · Gen I"},
 {"id":96,"name":"Drowzee","types":["Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/96.png","cat":"Pokémon Hipnosis","desc":"Cuando tuerce su protuberante nariz, puede saber dónde hay alguien dormido y con qué está soñando en ese momento.","stats":[["PS",60],["Ataque",48],["Defensa",45],["At. Esp.",43],["Def. Esp.",90],["Velocidad",42]],"meta":"1,0 m · 32,4 kg · Gen I"},
 {"id":97,"name":"Hypno","types":["Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/97.png","cat":"Pokémon Hipnosis","desc":"Lleva siempre un péndulo que hace oscilar a un ritmo constante y con el que causa sueño a quien se acerque.","stats":[["PS",85],["Ataque",73],["Defensa",70],["At. Esp.",73],["Def. Esp.",115],["Velocidad",67]],"meta":"1,6 m · 75,6 kg · Gen I"},
 {"id":98,"name":"Krabby","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/98.png","cat":"Pokémon Cangrejo","desc":"Vive en madrigueras excavadas en playas arenosas. Sus pinzas vuelven a crecer si se desprenden.","stats":[["PS",30],["Ataque",105],["Defensa",90],["At. Esp.",25],["Def. Esp.",25],["Velocidad",50]],"meta":"0,4 m · 6,5 kg · Gen I"},
 {"id":99,"name":"Kingler","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/99.png","cat":"Pokémon Tenaza","desc":"La pinza mayor posee una fuerza devastadora, pero es tan pesada que le cuesta usarla con precisión.","stats":[["PS",55],["Ataque",130],["Defensa",115],["At. Esp.",50],["Def. Esp.",50],["Velocidad",75]],"meta":"1,3 m · 60,0 kg · Gen I"},
 {"id":100,"name":"Voltorb","types":["Eléctrico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/100.png","cat":"Pokémon Bola","desc":"Suele vivir en centrales de energía. Mucha gente acaba muy mal al confundirlo con una Poké Ball.","stats":[["PS",40],["Ataque",30],["Defensa",50],["At. Esp.",55],["Def. Esp.",55],["Velocidad",100]],"meta":"0,5 m · 10,4 kg · Gen I"},
 {"id":101,"name":"Electrode","types":["Eléctrico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/101.png","cat":"Pokémon Bola","desc":"Como explotan a la mínima, se les tiene mucho miedo. Reciben el mote de Bomba Ball.","stats":[["PS",60],["Ataque",50],["Defensa",70],["At. Esp.",80],["Def. Esp.",80],["Velocidad",150]],"meta":"1,2 m · 66,6 kg · Gen I"},
 {"id":102,"name":"Exeggcute","types":["Planta","Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/102.png","cat":"Pokémon Huevo","desc":"Utilizan entre ellos un tipo de telepatía que solo pueden entender los Exeggcute para mantenerse siempre en grupos de seis cabezas.","stats":[["PS",60],["Ataque",40],["Defensa",80],["At. Esp.",60],["Def. Esp.",45],["Velocidad",40]],"meta":"0,4 m · 2,5 kg · Gen I"},
 {"id":103,"name":"Exeggutor","types":["Planta","Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/103.png","cat":"Pokémon Coco","desc":"Se dice que, en muy raras ocasiones, una de sus cabezas cae al suelo y comienza a desplazarse convertida en Exeggcute.","stats":[["PS",95],["Ataque",95],["Defensa",85],["At. Esp.",125],["Def. Esp.",75],["Velocidad",55]],"meta":"2,0 m · 120,0 kg · Gen I"},
 {"id":104,"name":"Cubone","types":["Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/104.png","cat":"Pokémon Solitario","desc":"El llanto que emite cuando se acuerda de su madre fallecida resuena en el cráneo que lleva en la cabeza.","stats":[["PS",50],["Ataque",50],["Defensa",95],["At. Esp.",40],["Def. Esp.",50],["Velocidad",35]],"meta":"0,4 m · 6,5 kg · Gen I"},
 {"id":105,"name":"Marowak","types":["Tierra"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/105.png","cat":"Pokémon Apilahueso","desc":"Este Pokémon de carácter salvaje porta desde que nace un hueso que utiliza con maestría.","stats":[["PS",60],["Ataque",80],["Defensa",110],["At. Esp.",50],["Def. Esp.",80],["Velocidad",45]],"meta":"1,0 m · 45,0 kg · Gen I"},
 {"id":106,"name":"Hitmonlee","types":["Lucha"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/106.png","cat":"Pokémon Patada","desc":"Es capaz de estirar y contraer los ligamentos de las piernas a su antojo. Cuando propina una patada, llega a doblar su alcance.","stats":[["PS",50],["Ataque",120],["Defensa",53],["At. Esp.",35],["Def. Esp.",110],["Velocidad",87]],"meta":"1,5 m · 49,8 kg · Gen I"},
 {"id":107,"name":"Hitmonchan","types":["Lucha"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/107.png","cat":"Pokémon Puñetazo","desc":"Sus puños son un manojo de puro músculo. Cada tres minutos se toma un descanso para respirar y recuperar la concentración.","stats":[["PS",50],["Ataque",105],["Defensa",79],["At. Esp.",35],["Def. Esp.",110],["Velocidad",76]],"meta":"1,4 m · 50,2 kg · Gen I"},
 {"id":108,"name":"Lickitung","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/108.png","cat":"Pokémon Lametazo","desc":"Usa su larga lengua con destreza, como si de una mano se tratase. Al hervir su untuosa saliva, se obtiene un pegamento muy potente con multitud de usos.","stats":[["PS",90],["Ataque",55],["Defensa",75],["At. Esp.",60],["Def. Esp.",75],["Velocidad",30]],"meta":"1,2 m · 65,5 kg · Gen I"},
 {"id":109,"name":"Koffing","types":["Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/109.png","cat":"Pokémon Gas Venenoso","desc":"Los gases venenosos que contiene son ligeramente menos pesados que el aire, por lo que siempre flota levemente.","stats":[["PS",40],["Ataque",65],["Defensa",95],["At. Esp.",60],["Def. Esp.",45],["Velocidad",35]],"meta":"0,6 m · 1,0 kg · Gen I"},
 {"id":110,"name":"Weezing","types":["Veneno"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/110.png","cat":"Pokémon Gas Venenoso","desc":"Conforme inhala los gases tóxicos que se desprenden de la basura, se va hinchando y el mal olor de su interior empeora.","stats":[["PS",65],["Ataque",90],["Defensa",120],["At. Esp.",85],["Def. Esp.",70],["Velocidad",60]],"meta":"1,2 m · 9,5 kg · Gen I"},
 {"id":111,"name":"Rhyhorn","types":["Tierra","Roca"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/111.png","cat":"Pokémon Clavos","desc":"Cuando empieza a correr, no se detiene ni al chocarse contra una roca, por lo que el hábitat de esta especie no hace más que expandirse.","stats":[["PS",80],["Ataque",85],["Defensa",95],["At. Esp.",30],["Def. Esp.",30],["Velocidad",25]],"meta":"1,0 m · 115,0 kg · Gen I"},
 {"id":112,"name":"Rhydon","types":["Tierra","Roca"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/112.png","cat":"Pokémon Taladro","desc":"Al evolucionar aprendió a andar sobre sus patas traseras, lo que le permitió expandir su hábitat a montañas escarpadas.","stats":[["PS",105],["Ataque",130],["Defensa",120],["At. Esp.",45],["Def. Esp.",45],["Velocidad",40]],"meta":"1,9 m · 120,0 kg · Gen I"},
 {"id":113,"name":"Chansey","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/113.png","cat":"Pokémon Huevo","desc":"Camina con cuidado para que no se rompa su huevo. Sin embargo, este Pokémon es extremadamente rápido escapando.","stats":[["PS",250],["Ataque",5],["Defensa",5],["At. Esp.",35],["Def. Esp.",105],["Velocidad",50]],"meta":"1,1 m · 34,6 kg · Gen I"},
 {"id":114,"name":"Tangela","types":["Planta"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/114.png","cat":"Pokémon Enredadera","desc":"Las lianas azules que lo recubren impiden ver su verdadero aspecto. Estas se usan como especia por la sensación refrescante que producen al morderlas.","stats":[["PS",65],["Ataque",55],["Defensa",115],["At. Esp.",100],["Def. Esp.",40],["Velocidad",60]],"meta":"1,0 m · 35,0 kg · Gen I"},
 {"id":115,"name":"Kangaskhan","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/115.png","cat":"Pokémon Maternal","desc":"Lleva a su cría en el marsupio. Solo deja que salga a jugar cuando no advierte peligro.","stats":[["PS",105],["Ataque",95],["Defensa",80],["At. Esp.",40],["Def. Esp.",80],["Velocidad",90]],"meta":"2,2 m · 80,0 kg · Gen I"},
 {"id":116,"name":"Horsea","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/116.png","cat":"Pokémon Dragón","desc":"Se vale de su cola enroscada para mantener el equilibrio. En ocasiones, expulsa tinta por la boca.","stats":[["PS",30],["Ataque",40],["Defensa",70],["At. Esp.",70],["Def. Esp.",25],["Velocidad",60]],"meta":"0,4 m · 8,0 kg · Gen I"},
 {"id":117,"name":"Seadra","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/117.png","cat":"Pokémon Dragón","desc":"Segrega veneno por la punta de las aletas. Estas y sus huesos son ingredientes muy valorados en la medicina tradicional.","stats":[["PS",55],["Ataque",65],["Defensa",95],["At. Esp.",95],["Def. Esp.",45],["Velocidad",85]],"meta":"1,2 m · 25,0 kg · Gen I"},
 {"id":118,"name":"Goldeen","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/118.png","cat":"Pokémon Pez Color","desc":"Nada a una velocidad de cinco nudos. Si se encuentra en peligro, usa su afilado cuerno para contraatacar.","stats":[["PS",45],["Ataque",67],["Defensa",60],["At. Esp.",35],["Def. Esp.",50],["Velocidad",63]],"meta":"0,6 m · 15,0 kg · Gen I"},
 {"id":119,"name":"Seaking","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/119.png","cat":"Pokémon Pez Color","desc":"Lucha con su cuerno afilado como un taladro para proteger a su familia. Vive en agujeros horadados en las piedras del lecho del río.","stats":[["PS",80],["Ataque",92],["Defensa",65],["At. Esp.",65],["Def. Esp.",80],["Velocidad",68]],"meta":"1,3 m · 39,0 kg · Gen I"},
 {"id":120,"name":"Staryu","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/120.png","cat":"Pokémon Estrella","desc":"Puede regenerarse aunque le desgarren el cuerpo, siempre que su núcleo luminoso siga intacto.","stats":[["PS",30],["Ataque",45],["Defensa",55],["At. Esp.",70],["Def. Esp.",55],["Velocidad",85]],"meta":"0,8 m · 34,5 kg · Gen I"},
 {"id":121,"name":"Starmie","types":["Agua","Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/121.png","cat":"Pokémon Misterioso","desc":"El núcleo rojo que tiene en el centro del cuerpo emite extrañas señales de radio hacia el cielo nocturno.","stats":[["PS",60],["Ataque",75],["Defensa",85],["At. Esp.",100],["Def. Esp.",85],["Velocidad",115]],"meta":"1,1 m · 80,0 kg · Gen I"},
 {"id":122,"name":"Mr. Mime","types":["Psíquico","Hada"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/122.png","cat":"Pokémon Barrera","desc":"Su aspecto recuerda al de un payaso, y su comportamiento al de un mimo. De la punta de sus dedos emana una energía con la que crea muros invisibles.","stats":[["PS",40],["Ataque",45],["Defensa",65],["At. Esp.",100],["Def. Esp.",120],["Velocidad",90]],"meta":"1,3 m · 54,5 kg · Gen I"},
 {"id":123,"name":"Scyther","types":["Bicho","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/123.png","cat":"Pokémon Mantis","desc":"Destroza a su presa con las guadañas que tiene. No es común que use las alas para volar.","stats":[["PS",70],["Ataque",110],["Defensa",80],["At. Esp.",55],["Def. Esp.",80],["Velocidad",105]],"meta":"1,5 m · 56,0 kg · Gen I"},
 {"id":124,"name":"Jynx","types":["Hielo","Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/124.png","cat":"Pokémon Forma Humana","desc":"Sus gritos se parecen al lenguaje humano, pero es imposible entender lo que dice.","stats":[["PS",65],["Ataque",50],["Defensa",35],["At. Esp.",115],["Def. Esp.",95],["Velocidad",95]],"meta":"1,4 m · 40,6 kg · Gen I"},
 {"id":125,"name":"Electabuzz","types":["Eléctrico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/125.png","cat":"Pokémon Eléctrico","desc":"La comunidad científica estudia la posibilidad de almacenar en los Electabuzz la energía de los rayos para su posterior utilización.","stats":[["PS",65],["Ataque",83],["Defensa",57],["At. Esp.",95],["Def. Esp.",85],["Velocidad",105]],"meta":"1,1 m · 30,0 kg · Gen I"},
 {"id":126,"name":"Magmar","types":["Fuego"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/126.png","cat":"Pokémon Escupefuego","desc":"La superficie de su cuerpo desprende unas ondeantes llamaradas que recuerdan a las fulguraciones solares.","stats":[["PS",65],["Ataque",95],["Defensa",57],["At. Esp.",100],["Def. Esp.",85],["Velocidad",93]],"meta":"1,3 m · 44,5 kg · Gen I"},
 {"id":127,"name":"Pinsir","types":["Bicho"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/127.png","cat":"Pokémon Escarabajo","desc":"Arremete violentamente con su cornamenta. Cuando llega el frío, se adentra en los bosques.","stats":[["PS",65],["Ataque",125],["Defensa",100],["At. Esp.",55],["Def. Esp.",70],["Velocidad",85]],"meta":"1,5 m · 55,0 kg · Gen I"},
 {"id":128,"name":"Tauros","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/128.png","cat":"Pokémon Toro Bravo","desc":"Luchan entre sí con sus cuernos. Los miembros más fuertes de la manada, a cargo de protegerla, alardean de las cicatrices de su cornamenta.","stats":[["PS",75],["Ataque",100],["Defensa",95],["At. Esp.",40],["Def. Esp.",70],["Velocidad",110]],"meta":"1,4 m · 88,4 kg · Gen I"},
 {"id":129,"name":"Magikarp","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/129.png","cat":"Pokémon Pez","desc":"Es el Pokémon más débil y patético que existe, con una fuerza y velocidad prácticamente nulas.","stats":[["PS",20],["Ataque",10],["Defensa",55],["At. Esp.",15],["Def. Esp.",20],["Velocidad",80]],"meta":"0,9 m · 10,0 kg · Gen I"},
 {"id":130,"name":"Gyarados","types":["Agua","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/130.png","cat":"Pokémon Atrocidad","desc":"Se conservan escritos antiguos que narran cómo un Gyarados redujo a cenizas un poblado que había sido consumido por la violencia.","stats":[["PS",95],["Ataque",125],["Defensa",79],["At. Esp.",60],["Def. Esp.",100],["Velocidad",81]],"meta":"6,5 m · 235,0 kg · Gen I"},
 {"id":131,"name":"Lapras","types":["Agua","Hielo"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/131.png","cat":"Pokémon Transporte","desc":"Dotado de una gran inteligencia y capaz de comprender el lenguaje humano. Le gusta surcar los mares llevando a gente sobre el lomo.","stats":[["PS",130],["Ataque",85],["Defensa",80],["At. Esp.",85],["Def. Esp.",95],["Velocidad",60]],"meta":"2,5 m · 220,0 kg · Gen I"},
 {"id":132,"name":"Ditto","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/132.png","cat":"Pokémon Transformación","desc":"Tiene la capacidad de reorganizar su estructura celular para convertirse en otras formas de vida.","stats":[["PS",48],["Ataque",48],["Defensa",48],["At. Esp.",48],["Def. Esp.",48],["Velocidad",48]],"meta":"0,3 m · 4,0 kg · Gen I"},
 {id:133,name:"Eevee",types:["Normal"],img:"/scene/faithful/33ea993d3478ee92.png",cat:"Pokémon Evolución",desc:"Su código genético es irregular, lo que le permite evolucionar de muchas maneras distintas.",stats:[["PS",55],["Ataque",55],["Defensa",50],["At. Esp.",45],["Def. Esp.",65],["Velocidad",55]],meta:"0,3 m · 6,5 kg · Gen I"},
 {"id":134,"name":"Vaporeon","types":["Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/134.png","cat":"Pokémon Burbuja","desc":"Ha evolucionado para adaptarse a la vida acuática. Se mimetiza a la perfección con el agua.","stats":[["PS",130],["Ataque",65],["Defensa",60],["At. Esp.",110],["Def. Esp.",95],["Velocidad",65]],"meta":"1,0 m · 29,0 kg · Gen I"},
 {"id":135,"name":"Jolteon","types":["Eléctrico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/135.png","cat":"Pokémon Relámpago","desc":"Acumula iones negativos de la atmósfera para lanzar rayos de 10 000 V de potencia.","stats":[["PS",65],["Ataque",65],["Defensa",60],["At. Esp.",110],["Def. Esp.",95],["Velocidad",130]],"meta":"0,8 m · 24,5 kg · Gen I"},
 {"id":136,"name":"Flareon","types":["Fuego"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/136.png","cat":"Pokémon Llama","desc":"Almacena llamas en el interior del cuerpo. Tras inhalar profundamente, las lanza a una temperatura de 1700 ºC.","stats":[["PS",65],["Ataque",130],["Defensa",60],["At. Esp.",95],["Def. Esp.",110],["Velocidad",65]],"meta":"0,9 m · 25,0 kg · Gen I"},
 {"id":137,"name":"Porygon","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/137.png","cat":"Pokémon Virtual","desc":"Un Pokémon artificial creado con la tecnología más avanzada. Puede viajar por el ciberespacio.","stats":[["PS",65],["Ataque",60],["Defensa",70],["At. Esp.",85],["Def. Esp.",75],["Velocidad",40]],"meta":"0,8 m · 36,5 kg · Gen I"},
 {"id":138,"name":"Omanyte","types":["Roca","Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/138.png","cat":"Pokémon Espiral","desc":"Fue regenerado a partir de un fósil gracias a la ciencia moderna. Habitó los océanos de la antigüedad.","stats":[["PS",35],["Ataque",40],["Defensa",100],["At. Esp.",90],["Def. Esp.",55],["Velocidad",35]],"meta":"0,4 m · 7,5 kg · Gen I"},
 {"id":139,"name":"Omastar","types":["Roca","Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/139.png","cat":"Pokémon Espiral","desc":"Se cree que este Pokémon se extinguió porque su concha en forma de espiral creció demasiado.","stats":[["PS",70],["Ataque",60],["Defensa",125],["At. Esp.",115],["Def. Esp.",70],["Velocidad",55]],"meta":"1,0 m · 35,0 kg · Gen I"},
 {"id":140,"name":"Kabuto","types":["Roca","Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/140.png","cat":"Pokémon Armazón","desc":"Se cree que habitó las playas hace 300 millones de años. Posee una dura coraza que lo protege.","stats":[["PS",30],["Ataque",80],["Defensa",90],["At. Esp.",55],["Def. Esp.",45],["Velocidad",55]],"meta":"0,5 m · 11,5 kg · Gen I"},
 {"id":141,"name":"Kabutops","types":["Roca","Agua"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/141.png","cat":"Pokémon Armazón","desc":"Se cree que este Pokémon cambió de hábitat y pasó del mar a la tierra cuando sus presas se adaptaron a vivir fuera del agua.","stats":[["PS",60],["Ataque",115],["Defensa",105],["At. Esp.",65],["Def. Esp.",70],["Velocidad",80]],"meta":"1,3 m · 40,5 kg · Gen I"},
 {"id":142,"name":"Aerodactyl","types":["Roca","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/142.png","cat":"Pokémon Fósil","desc":"Ha sido regenerado a partir del material genético de un pterosaurio encontrado en ámbar. Cuando vuela, emite escandalosos alaridos.","stats":[["PS",80],["Ataque",105],["Defensa",65],["At. Esp.",60],["Def. Esp.",75],["Velocidad",130]],"meta":"1,8 m · 59,0 kg · Gen I"},
 {"id":143,"name":"Snorlax","types":["Normal"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png","cat":"Pokémon Dormir","desc":"Sus jugos gástricos pueden digerir cualquier toxina, lo que le permite comer sin problema todo lo que encuentra por el suelo.","stats":[["PS",160],["Ataque",110],["Defensa",65],["At. Esp.",65],["Def. Esp.",110],["Velocidad",30]],"meta":"2,1 m · 460,0 kg · Gen I"},
 {"id":144,"name":"Articuno","types":["Hielo","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/144.png","cat":"Pokémon Congelar","desc":"Una de las aves legendarias. Es capaz de generar ventiscas congelando la humedad del aire.","stats":[["PS",90],["Ataque",85],["Defensa",100],["At. Esp.",95],["Def. Esp.",125],["Velocidad",85]],"meta":"1,7 m · 55,4 kg · Gen I"},
 {"id":145,"name":"Zapdos","types":["Eléctrico","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/145.png","cat":"Pokémon Eléctrico","desc":"Una de las aves legendarias. Según dicen, vive en los nubarrones y controla los rayos a su antojo.","stats":[["PS",90],["Ataque",90],["Defensa",85],["At. Esp.",125],["Def. Esp.",90],["Velocidad",100]],"meta":"1,6 m · 52,6 kg · Gen I"},
 {"id":146,"name":"Moltres","types":["Fuego","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/146.png","cat":"Pokémon Llama","desc":"Una de las aves legendarias. Dicen que su presencia anuncia la llegada de la primavera.","stats":[["PS",90],["Ataque",100],["Defensa",90],["At. Esp.",125],["Def. Esp.",85],["Velocidad",90]],"meta":"2,0 m · 60,0 kg · Gen I"},
 {"id":147,"name":"Dratini","types":["Dragón"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/147.png","cat":"Pokémon Dragón","desc":"Este Pokémon está lleno de vida. Muda su piel continuamente y crece cada vez más.","stats":[["PS",41],["Ataque",64],["Defensa",45],["At. Esp.",50],["Def. Esp.",50],["Velocidad",50]],"meta":"1,8 m · 3,3 kg · Gen I"},
 {"id":148,"name":"Dragonair","types":["Dragón"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/148.png","cat":"Pokémon Dragón","desc":"Sus cristalinos orbes parecen darle al Pokémon el poder de controlar el clima libremente.","stats":[["PS",61],["Ataque",84],["Defensa",65],["At. Esp.",70],["Def. Esp.",70],["Velocidad",70]],"meta":"4,0 m · 16,5 kg · Gen I"},
 {"id":149,"name":"Dragonite","types":["Dragón","Volador"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/149.png","cat":"Pokémon Dragón","desc":"Se dice que vive en algún lugar del mar. Guía a la costa a las tripulaciones de los barcos que han naufragado.","stats":[["PS",91],["Ataque",134],["Defensa",95],["At. Esp.",100],["Def. Esp.",100],["Velocidad",80]],"meta":"2,2 m · 210,0 kg · Gen I"},
 {id:150,name:"Mewtwo",types:["Psíquico"],img:"/scene/faithful/d99adeb9b4523073.png",cat:"Pokémon Genético",desc:"Fue creado por manipulación genética. Dicen que es el Pokémon con el corazón más salvaje.",stats:[["PS",106],["Ataque",110],["Defensa",90],["At. Esp.",154],["Def. Esp.",90],["Velocidad",130]],meta:"2,0 m · 122,0 kg · Gen I"},
 {"id":151,"name":"Mew","types":["Psíquico"],"img":"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/151.png","cat":"Pokémon Nueva Especie","desc":"Debido a su capacidad para utilizar todo tipo de movimientos, muchos científicos lo consideran el ancestro de todos los Pokémon.","stats":[["PS",100],["Ataque",100],["Defensa",100],["At. Esp.",100],["Def. Esp.",100],["Velocidad",100]],"meta":"0,4 m · 4,0 kg · Gen I"}

];
var TYPE_META={"Fuego":{c:"#EE8130",ink:"#fff"},"Agua":{c:"#6390F0",ink:"#fff"},"Planta":{c:"#7AC74C",ink:"#1E3A0E"},"Eléctrico":{c:"#F7D02C",ink:"#3A2E00"},"Fantasma":{c:"#735797",ink:"#fff"},"Psíquico":{c:"#F95587",ink:"#fff"},"Normal":{c:"#A8A77A",ink:"#2E2E1A"},"Hada":{c:"#D685AD",ink:"#4A1030"},"Veneno":{c:"#A33EA1",ink:"#fff"},"Volador":{c:"#A98FF3",ink:"#241A4A"},"Hielo":{c:"#96D9D6",ink:"#10303A"},"Lucha":{c:"#C22E28",ink:"#fff"},"Tierra":{c:"#E2BF65",ink:"#3A2A05"},"Bicho":{c:"#A6B91A",ink:"#26300A"},"Roca":{c:"#B6A136",ink:"#2E2708"},"Dragón":{c:"#6F35FC",ink:"#fff"},"Acero":{c:"#B7B7CE",ink:"#23233A"},"Siniestro":{c:"#705746",ink:"#fff"}};
function typeMeta(t){return TYPE_META[t]||{c:"#888",ink:"#fff"}}

/* ===== ICONOS DE LOS JUEGOS =====
   Poké Balls, Pokédex, escudo, hélice evolutiva, categorías de
   movimiento oficiales (físico / especial / estado) y el glifo
   de cada tipo, dibujados como SVG propios en el lenguaje de
   los juegos, sin salir del sistema de diseño de la app. */
function ballIco(top,bottom,band){
  top=top||'#EE1515';bottom=bottom||'#F8F8F8';band=band||'#22242A';
  return '<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
  +'<circle cx="12" cy="12" r="10" fill="'+bottom+'"/>'
  +'<path d="M2.2 12a9.8 9.8 0 0 1 19.6 0z" fill="'+top+'"/>'
  +'<rect x="2" y="11" width="20" height="2.1" fill="'+band+'"/>'
  +'<circle cx="12" cy="12" r="10" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.1"/>'
  +'<circle cx="12" cy="12" r="3.3" fill="#F8F8F8" stroke="'+band+'" stroke-width="1.7"/>'
  +'<circle cx="12" cy="12" r="1.35" fill="#D7DEE8"/></svg>';
}
var TYPE_ICON={
  "Fuego":'<path d="M12 1.8c.9 3.8-2.9 5-2.9 7.9a2.9 2.9 0 0 0 5.8 0c0-1-.5-1.9-1-2.8 2.9 1.9 4.9 4.9 4.9 8A6.9 6.9 0 1 1 5.1 15c0-5 4.9-8.1 6.9-13.2z"/>',
  "Agua":'<path d="M12 2.6c3.1 4.1 6.1 7.6 6.1 11a6.1 6.1 0 1 1-12.2 0c0-3.4 3-6.9 6.1-11z"/>',
  "Planta":'<path d="M4.8 19.2C4.8 10.4 10.8 4.4 19.6 4.4c0 8.8-6 14.8-14.8 14.8z"/><path d="M4.8 19.2C7.6 13.4 11.8 9.2 17.6 6.4" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.7" stroke-linecap="round"/>',
  "Eléctrico":'<path d="M13.2 1.8L4 14.2h5.8L8.6 22.2l9.4-12.4h-5.8z"/>',
  "Hielo":'<g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2L3.8 16.8"/><path d="M8.8 4.6L12 7.4l3.2-2.8M8.8 19.4L12 16.6l3.2 2.8"/></g>',
  "Lucha":'<path d="M7.2 11.2V6.4a1.9 1.9 0 0 1 3.8 0V5.2a1.9 1.9 0 0 1 3.8 0v1a1.9 1.9 0 0 1 3.8 0v6.1c0 4.9-3 8.9-7.9 8.9-4.4 0-6.1-2.8-6.1-6.8v-2.9a1.9 1.9 0 0 1 2.6-1.7z"/>',
  "Veneno":'<circle cx="9" cy="15.4" r="5.2"/><circle cx="16.4" cy="9.6" r="4.1"/><circle cx="17.4" cy="17.2" r="3"/><circle cx="7.6" cy="6.4" r="2.2"/>',
  "Tierra":'<path d="M2.6 20.4l6-9.4 4 5 3-3.8 5.8 8.2z"/><path d="M10.8 15.4l-1.6 3 2.2 2" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="1.6" stroke-linecap="round"/>',
  "Volador":'<path d="M2.8 19.4C5.6 9.2 12.4 4.4 21.2 3.2c-.9 8.6-6 14.6-15.4 15.8 2-1.9 3.2-3.9 3.4-6-2 2.4-4.2 4.6-6.4 6.4z"/>',
  "Psíquico":'<path d="M2.4 12C5 6.8 8.3 4.4 12 4.4S19 6.8 21.6 12C19 17.2 15.7 19.6 12 19.6S5 17.2 2.4 12z"/><circle cx="12" cy="12" r="3.4" fill="rgba(0,0,0,.32)"/>',
  "Bicho":'<ellipse cx="12" cy="13.6" rx="5.4" ry="6.6"/><circle cx="12" cy="5.4" r="2.9"/><path d="M12 7.6v12.4" stroke="rgba(0,0,0,.3)" stroke-width="1.7"/><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6.8 10.4L3 8M6.6 15.4L2.8 16.4M17.2 10.4L21 8M17.4 15.4l3.8 1"/></g>',
  "Roca":'<path d="M7.4 3.6h9.2l4.6 7-3.8 9.8H6.6L2.8 10.6z"/><path d="M7.4 3.6L12 10.6l4.6-7M2.8 10.6h18.4M12 10.6v9.8" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.6"/>',
  "Fantasma":'<path d="M5.6 21.2v-8.4a6.4 6.4 0 0 1 12.8 0v8.4l-3.2-2.7-3.2 2.7-3.2-2.7z"/><circle cx="9.4" cy="11.6" r="1.5" fill="rgba(0,0,0,.4)"/><circle cx="14.6" cy="11.6" r="1.5" fill="rgba(0,0,0,.4)"/>',
  "Dragón":'<path d="M5.4 3.4c1.2 5.4.4 10.6-2 15.4 4-2.6 6.6-7 7.4-12.4zM11.6 2.6c1 5.6.2 11-2.4 16 4.2-2.8 6.8-7.4 7.6-13zM17.8 3.4c.8 5.2-.2 10.2-2.8 14.8 4-2.6 6.2-6.8 6.8-12z"/>',
  "Acero":'<path fill-rule="evenodd" d="M12 2.4l8.3 4.8v9.6L12 21.6l-8.3-4.8V7.2zM12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z"/>',
  "Hada":'<path d="M11 3l1.9 6.1L19 11l-6.1 1.9L11 19l-1.9-6.1L3 11l6.1-1.9z"/><path d="M18.6 14.6l.9 2.8 2.8.9-2.8.9-.9 2.8-.9-2.8-2.8-.9 2.8-.9z"/>',
  "Normal":'<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="12" cy="12" r="3"/>',
  "Siniestro":'<path d="M19.8 15.6A8.6 8.6 0 1 1 8.4 4.2a7 7 0 1 0 11.4 11.4z"/>'
};
function typeIco(t){
  return '<svg class="pico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">'+(TYPE_ICON[t]||TYPE_ICON.Normal)+'</svg>';
}
/* Categorías de movimiento tal como las dibujan los juegos:
   físico = estallido naranja, especial = círculos concéntricos,
   estado = remolino gris. */
function catIcoSvg(cat){
  if(cat==='Especial')return '<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9.4" fill="#5B4B8A"/><circle cx="12" cy="12" r="6.2" fill="#8E7CC3"/><circle cx="12" cy="12" r="3" fill="#EDE9FF"/></svg>';
  if(cat==='Estado')return '<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3a9 9 0 0 1 0 18 4.5 4.5 0 0 1 0-9 4.5 4.5 0 0 0 0-9z" fill="#C9CDD6"/><path d="M12 21a9 9 0 0 1 0-18 4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9z" fill="#7C828E"/></svg>';
  return '<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polygon points="12,1.6 14.6,6.4 19.8,3.8 18.6,9.2 23,11.4 18.8,14.6 21.2,19.8 15.8,18.6 13.6,23 10.6,18.8 5.6,21.2 6.6,15.8 1.8,14.2 5.4,10.8 2.8,5.8 8.2,7.2 9.8,2" fill="#F08030" stroke="#9C4A08" stroke-width="1.1" stroke-linejoin="round"/></svg>';
}
var ICO={
  ball:function(){return ballIco()},
  great:function(){return ballIco('#2A75BB')},
  ultra:function(){return ballIco('#2B2B2B','#F8F8F8','#F5C400')},
  master:function(){return ballIco('#7B3FA0','#F8F8F8','#2B2B2B')},
  premier:function(){return ballIco('#F8F8F8','#F8F8F8','#EE1515')},
  luxury:function(){return ballIco('#1C1C22','#1C1C22','#D8A928')},
  pokedex:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="4" y="2.6" width="16" height="18.8" rx="3" fill="#DC2626"/><rect x="7" y="7.2" width="10" height="6.8" rx="1.4" fill="#BAE6FD"/><circle cx="8.2" cy="5.2" r="1.7" fill="#38BDF8" stroke="#fff" stroke-width=".9"/><circle cx="17.4" cy="17.6" r="1.9" fill="#FACC15"/><rect x="7" y="16.6" width="6" height="2" rx="1" fill="rgba(255,255,255,.9)"/></svg>',
  battle:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><polygon points="12,1.4 14.8,6.2 20.2,3.4 19,9 23.4,11.2 19.2,14.6 21.8,20 16.2,18.8 14,23.2 10.8,19 5.4,21.6 6.6,16 1.4,14.4 5.2,10.8 2.4,5.4 8.2,7 9.8,1.8" fill="#F97316" stroke="#9A3412" stroke-width="1" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.6" fill="#F8F8F8"/><path d="M8.5 12a3.5 3.5 0 0 1 7 0z" fill="#EE1515"/><circle cx="12" cy="12" r="1.15" fill="#22242A"/></svg>',
  shield:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 1.8l8.2 3v6.4c0 5-3.5 9.1-8.2 11-4.7-1.9-8.2-6-8.2-11V4.8z" fill="#3B82F6"/><path d="M12 4l5.8 2.1v5.1c0 3.7-2.4 6.8-5.8 8.4-3.4-1.6-5.8-4.7-5.8-8.4V6.1z" fill="#93C5FD"/><circle cx="12" cy="11.6" r="3.1" fill="#F8F8F8"/><path d="M9 11.6a3 3 0 0 1 6 0z" fill="#EE1515"/><circle cx="12" cy="11.6" r="1" fill="#22242A"/></svg>',
  evo:'<svg class="pico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M8 2.8c8.4 3.2 8.4 6.2 0 9.4s-8.4 6.2 0 9.4"/><path d="M16 2.8c-8.4 3.2-8.4 6.2 0 9.4s8.4 6.2 0 9.4"/><path d="M9.4 5.6h5.2M8.6 12.2h6.8M9.4 18.8h5.2" stroke-width="1.8"/></svg>',
  cry:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3.6 9.6v4.8h3.2l5 4V5.6l-5 4z" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 9.2a4 4 0 0 1 0 5.6M17.6 6.8a7.4 7.4 0 0 1 0 10.4"/></g></svg>',
  shiny:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10.4 2.4l2 6.6 6.6 2-6.6 2-2 6.6-2-6.6-6.6-2 6.6-2z" fill="#FACC15" stroke="#B45309" stroke-width=".9" stroke-linejoin="round"/><path d="M18.8 14.8l1 3.2 3.2 1-3.2 1-1 3.2-1-3.2-3.2-1 3.2-1z" fill="#FDE68A"/></svg>',
  camera:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8.2 7L9.8 3.8h4.4L15.8 7z" fill="currentColor"/><rect x="2.8" y="7" width="18.4" height="13" rx="3" fill="currentColor"/><circle cx="12" cy="13.5" r="4.1" fill="#F8F8F8"/><path d="M8 13.5a4 4 0 0 1 8 0z" fill="#EE1515"/><circle cx="12" cy="13.5" r="1.25" fill="#22242A"/><circle cx="19" cy="9.8" r="1.05" fill="#FACC15"/></svg>',
  flip:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M20.4 8.6A9.4 9.4 0 0 0 5 5.4"/><path d="M3.6 15.4A9.4 9.4 0 0 0 19 18.6"/></g><path d="M4.2 2.6l.9 3.4-3.4.6zM19.8 21.4l-.9-3.4 3.4-.6z" fill="currentColor"/><circle cx="12" cy="12" r="4.4" fill="#F8F8F8"/><path d="M7.7 12a4.3 4.3 0 0 1 8.6 0z" fill="#EE1515"/><circle cx="12" cy="12" r="1.4" fill="#22242A"/></svg>',
  map:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8.6 4L3 6v14l5.6-2 6.8 2L21 18V4l-5.6 2z" fill="currentColor" opacity=".92"/><path d="M8.6 4v14M15.4 6v14" stroke="rgba(0,0,0,.3)" stroke-width="1.5"/><path d="M12 8.2a2.9 2.9 0 0 1 2.9 2.9c0 2.1-2.9 4.7-2.9 4.7S9.1 13.2 9.1 11.1A2.9 2.9 0 0 1 12 8.2z" fill="#EE1515"/><circle cx="12" cy="11" r="1.15" fill="#fff"/></svg>',
  pin:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.4a7.4 7.4 0 0 1 7.4 7.4c0 5.4-7.4 11.8-7.4 11.8S4.6 15.2 4.6 9.8A7.4 7.4 0 0 1 12 2.4z" fill="#EE1515"/><circle cx="12" cy="9.8" r="3.3" fill="#F8F8F8"/><circle cx="12" cy="9.8" r="1.35" fill="#22242A"/></svg>',
  route:'<svg class="pico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5.4 19.4c6.4 0 2.4-6.2 7.2-8.4 3.6-1.7 4-3.8 6-6.2" stroke-dasharray="0.1 4.6"/><circle cx="5.4" cy="19.4" r="2.3" fill="#4ADE80" stroke="none"/><path d="M18.6 2.8a3.4 3.4 0 0 1 3.4 3.4c0 2.5-3.4 5.6-3.4 5.6S15.2 8.7 15.2 6.2a3.4 3.4 0 0 1 3.4-3.4z" fill="#EE1515" stroke="none"/><circle cx="18.6" cy="6.1" r="1.3" fill="#fff" stroke="none"/></svg>',
  cloud:'<svg class="pico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M7 18.6a4.4 4.4 0 0 1-.6-8.8 6 6 0 0 1 11.5 1.4 3.9 3.9 0 0 1-.5 7.4z"/></svg>',
  radar:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9.6" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="5.8" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".65"/><path d="M12 12L19.4 5.8A9.6 9.6 0 0 1 21.4 10z" fill="currentColor" opacity=".45"/><circle cx="12" cy="12" r="2.5" fill="#EE1515"/><circle cx="12" cy="12" r=".95" fill="#fff"/></svg>',
  target:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9.4" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="12" cy="12" r="5.2" fill="none" stroke="currentColor" stroke-width="1.8" opacity=".7"/><circle cx="12" cy="12" r="2.4" fill="#EE1515"/></svg>',
  sun:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g stroke="#F59E0B" stroke-width="2.2" stroke-linecap="round"><path d="M12 2.4v3M12 18.6v3M2.4 12h3M18.6 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1"/></g><circle cx="12" cy="12" r="4.6" fill="#FACC15" stroke="#F59E0B" stroke-width="1.4"/></svg>',
  moon:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.2 15.8A8.8 8.8 0 1 1 8.2 3.8a7.2 7.2 0 1 0 12 12z" fill="#FDE68A" stroke="#D8A928" stroke-width="1.1"/><path d="M18.4 3.4l.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8z" fill="#FACC15"/></svg>',
  dawn:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.4 16.4a5.6 5.6 0 0 1 11.2 0z" fill="#FB923C"/><g stroke="#F59E0B" stroke-width="2.1" stroke-linecap="round"><path d="M12 4.6v2.8M4.8 9l2 2M19.2 9l-2 2"/></g><path d="M2.8 16.4h18.4M5.4 20h13.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
  dusk:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.4 16.4a5.6 5.6 0 0 1 11.2 0z" fill="#E11D63"/><g stroke="#9333EA" stroke-width="2.1" stroke-linecap="round"><path d="M12 4.6v2.8M4.8 9l2 2M19.2 9l-2 2"/></g><path d="M2.8 16.4h18.4M5.4 20h13.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
  filter:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 5h18l-7 8v5.4l-4 2V13z" fill="currentColor"/></svg>',
  settings:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10.2 2.8h3.6l.7 3.1 2.9-1.2 2.5 2.5-1.2 2.9 3.1.7v3.6l-3.1.7 1.2 2.9-2.5 2.5-2.9-1.2-.7 3.1h-3.6l-.7-3.1-2.9 1.2-2.5-2.5 1.2-2.9-3.1-.7V10.8l3.1-.7L5.5 7.2 8 4.7l2.9 1.2z" fill="currentColor"/><circle cx="12" cy="12" r="3.4" fill="#0B1D10"/><circle cx="12" cy="12" r="2.2" fill="#F8F8F8"/><path d="M9.9 12a2.1 2.1 0 0 1 4.2 0z" fill="#EE1515"/></svg>',
  grass:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 21c0-6 1-11 3-15 1 5 1 10 0 15zm5 0c0-8 1.5-14 4-18 1 6 .8 12-.5 18zm5.5 0c-.5-7 .5-13 3-17 1.2 6 1 12-.5 17zm5 0c-.2-5 .8-9.5 2.5-13 .8 4.5.5 9-.5 13z" fill="#22C55E"/></svg>',
  arrowR:'<svg class="pico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h14M13 5.4L19.6 12 13 18.6"/></svg>',
  stop:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5.4" y="5.4" width="13.2" height="13.2" rx="2.6" fill="currentColor"/></svg>',
  cube:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.2l8.6 4.9v9.8L12 21.8l-8.6-4.9V7.1z" fill="currentColor" opacity=".28"/><path d="M12 2.2l8.6 4.9-8.6 4.9L3.4 7.1z" fill="currentColor"/><path d="M3.4 7.1L12 12v9.8L3.4 16.9z" fill="currentColor" opacity=".62"/><path d="M20.6 7.1L12 12v9.8l8.6-4.9z" fill="currentColor" opacity=".85"/><circle cx="12" cy="12" r="2.5" fill="#F8F8F8"/><path d="M9.6 12a2.4 2.4 0 0 1 4.8 0z" fill="#EE1515"/><circle cx="12" cy="12" r=".95" fill="#22242A"/></svg>',
  sprite:'<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="currentColor"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="10" y="3" width="5" height="5" rx="1" opacity=".55"/><rect x="17" y="3" width="4" height="5" rx="1" opacity=".3"/><rect x="3" y="10" width="5" height="5" rx="1" opacity=".55"/><rect x="17" y="10" width="4" height="5" rx="1" opacity=".55"/><rect x="3" y="17" width="5" height="4" rx="1" opacity=".3"/><rect x="10" y="17" width="5" height="4" rx="1" opacity=".55"/><rect x="17" y="17" width="4" height="4" rx="1"/></g><path d="M10.2 8.6l5.4 3.4-5.4 3.4z" fill="#EE1515"/></svg>',
  caught:function(){return '<svg class="pico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="#F8F8F8"/><path d="M2.2 12a9.8 9.8 0 0 1 19.6 0z" fill="#EE1515"/><rect x="2" y="11" width="20" height="2.1" fill="#22242A"/><circle cx="12" cy="12" r="10" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.1"/><circle cx="12" cy="12" r="3.6" fill="#4ADE80" stroke="#22242A" stroke-width="1.6"/><path d="M10.2 12.1l1.3 1.3 2.4-2.7" fill="none" stroke="#14532D" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
};
function ico(name){var v=ICO[name];return typeof v==='function'?v():(v||ICO.ball())}
function artUrl(p){return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/"+p.id+".png"}
function shinyArtUrl(p){return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/"+p.id+".png"}
function animSpriteUrl(p,shiny){return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/"+(shiny?"shiny/":"")+p.id+".gif"}
var ENV_BY_TYPE={"Fuego":"/scene/env-fire.webp","Agua":"/scene/env-water.webp","Planta":"/scene/env-forest.webp","Eléctrico":"/scene/env-storm.webp","Hielo":"/scene/env-ice.webp","Bicho":"/scene/env-bug.webp","Tierra":"/scene/env-desert.webp","Roca":"/scene/env-cave.webp","Fantasma":"/scene/env-ghost.webp","Psíquico":"/scene/env-psychic.webp","Normal":"/scene/env-normal.webp","Hada":"/scene/env-fairy.webp","Veneno":"/scene/env-poison.webp","Volador":"/scene/env-sky.webp","Lucha":"/scene/env-fighting.webp","Dragón":"/scene/env-dragon.webp","Acero":"/scene/env-steel.webp","Siniestro":"/scene/env-dark.webp"};
function envOpt(src){var w=window.innerWidth<=899?1280:1920;var avif=false;try{avif=CSS.supports('background-image','image-set(url("/x.avif") type("image/avif"))')}catch(e){}return src.replace('/scene/env-','/scene/opt/env-').replace('/scene/faithful/bd47570cb0282927.webp','/scene/opt/bd47570cb0282927-'+w+'.webp').replace(/(\/scene\/opt\/env-[a-z]+)\.webp$/,'$1-'+w+(avif?'.avif':'.webp'))}
function envFor(p){for(var i=0;i<p.types.length;i++){if(ENV_BY_TYPE[p.types[i]])return envOpt(ENV_BY_TYPE[p.types[i]])}var zz=KZ[ZONE_OF[p.id]];return envOpt(zz?zz.env:"/scene/env-cosmos.webp")}
function artImg(p,alt){return '<img src="'+artUrl(p)+'" alt="'+(alt||"")+'" loading="lazy" onerror="this.onerror=null;this.src=\''+p.img+'\'"/>'}
/* ===== KANTO REAL: lugares canónicos sobre el mundo 2560×1707 y hábitats con sitio para las 151 ===== */
var KZ={
 bosque:{n:"Bosque Verde",x:610,y:540,rx:200,ry:320,env:"/scene/env-forest.webp",kind:"bosque",fx:"#7CFC9A"},
 meseta:{n:"Meseta Añil · Ruta Victoria",x:320,y:330,rx:90,ry:260,env:"/scene/env-desert.webp",kind:"cueva",fx:"#D8B45A"},
 paleta:{n:"Rutas de Pueblo Paleta",x:627,y:1255,rx:170,ry:150,env:"/scene/faithful/bd47570cb0282927.webp",kind:"pradera",fx:"#FFE9A8"},
 monteluna:{n:"Monte Luna",x:1062,y:240,rx:300,ry:110,env:"/scene/env-fairy.webp",kind:"cueva",fx:"#C9B8FF"},
 celeste:{n:"Ciudad Celeste y su cueva",x:1850,y:170,rx:330,ry:110,env:"/scene/env-water.webp",kind:"mar",fx:"#9ADFFF"},
 tunel:{n:"Túnel Roca",x:2138,y:282,rx:170,ry:110,env:"/scene/env-cave.webp",kind:"cueva",fx:"#E0C08A"},
 central:{n:"Central Eléctrica",x:1984,y:430,rx:230,ry:140,env:"/scene/env-storm.webp",kind:"central",fx:"#FFD94D"},
 lavanda:{n:"Pueblo Lavanda · Torre Pokémon",x:2266,y:640,rx:170,ry:150,env:"/scene/env-ghost.webp",kind:"lavanda",fx:"#C4A6FF"},
 azafran:{n:"Ciudad Azafrán",x:1651,y:600,rx:200,ry:130,env:"/scene/env-psychic.webp",kind:"pradera",fx:"#FFF3C4"},
 azulona:{n:"Ciudad Azulona y sus jardines",x:1216,y:600,rx:230,ry:130,env:"/scene/env-fairy.webp",kind:"bosque",fx:"#8FE3A8"},
 carmin:{n:"Bahía de Ciudad Carmín",x:1702,y:940,rx:220,ry:130,env:"/scene/env-water.webp",kind:"mar",fx:"#8FD8FF"},
 marsur:{n:"Mar del Sur · Ruta 21",x:1100,y:1545,rx:620,ry:95,env:"/scene/env-water.webp",kind:"mar",fx:"#8FD8FF"},
 canela:{n:"Isla Canela",x:422,y:1536,rx:130,ry:85,env:"/scene/env-fire.webp",kind:"volcan",fx:"#FF9A4D"},
 safari:{n:"Zona Safari · Ciudad Fucsia",x:1250,y:1180,rx:330,ry:260,env:"/scene/faithful/bd47570cb0282927.webp",kind:"pradera",fx:"#FFE9A8"},
 espuma:{n:"Islas Espuma",x:1574,y:1562,rx:200,ry:80,env:"/scene/env-ice.webp",kind:"nieve",fx:"#EAF7FF"},
 nieve:{n:"Cordillera del Norte",x:1500,y:95,rx:700,ry:55,env:"/scene/env-ice.webp",kind:"nieve",fx:"#EAF7FF"}
};
/* [nombre, x, y, principal, nombre corto, visible en móvil a mapa completo, clase de ajuste]
   En móvil a mapa completo solo quedan las etiquetas «fit-show», con nombre corto y
   desplazamientos (edge-l / edge-r / drop-dn / stag-up / stag-dn) para que ninguna
   se corte contra el borde del marco ni se solape con su vecina. */
var CITIES=[["Meseta Añil",320,140,1,"MESETA",0,"edge-l"],["Cordillera Norte",1500,95,0,"CORDILLERA",0,""],["Pueblo Paleta",627,1255,1,"PALETA",1,""],["Ciudad Verde",320,683,0,"VERDE",0,""],["Bosque Verde",610,430,0,"BOSQUE",0,""],["Ciudad Plateada",320,460,1,"PLATEADA",1,""],["Monte Luna",1062,240,0,"M. LUNA",0,""],["Ciudad Celeste",1850,150,1,"CELESTE",1,""],["Túnel Roca",2138,282,0,"T. ROCA",0,""],["Central Eléctrica",1984,430,0,"CENTRAL",0,""],["Pueblo Lavanda",2266,640,1,"LAVANDA",1,"edge-r"],["Ciudad Azafrán",1651,600,1,"AZAFRÁN",1,"stag-dn"],["Ciudad Azulona",1216,600,1,"AZULONA",1,"stag-up"],["Ciudad Carmín",1702,940,1,"CARMÍN",1,""],["Ciudad Fucsia",1216,1357,1,"FUCSIA",1,""],["Zona Safari",1280,1101,0,"SAFARI",1,""],["Isla Canela",422,1536,1,"CANELA",1,"drop-dn shift-r"],["Islas Espuma",1574,1562,0,"ESPUMA",1,""]];
var TYPE_ZONE={"Fuego":["canela","safari"],"Agua":["carmin","marsur"],"Planta":["bosque","azulona"],"Bicho":["bosque","safari"],"Eléctrico":["central","azafran"],"Psíquico":["azafran","lavanda"],"Fantasma":["lavanda"],"Veneno":["azulona","lavanda"],"Normal":["paleta","azafran"],"Hada":["monteluna","paleta"],"Lucha":["azafran","monteluna"],"Tierra":["monteluna","tunel"],"Roca":["tunel","meseta"],"Hielo":["espuma","nieve"],"Dragón":["safari","celeste"],"Volador":["paleta","safari"],"Acero":["central"],"Siniestro":["lavanda"]};
var ID_ZONE={144:"espuma",145:"central",146:"meseta",150:"celeste",151:"safari",129:"carmin",130:"marsur",131:"marsur",147:"safari",148:"safari",92:"lavanda",93:"lavanda",94:"lavanda",35:"monteluna",36:"monteluna",81:"central",82:"central",100:"central",101:"central",125:"central",95:"tunel",104:"tunel",105:"tunel",142:"meseta",126:"canela",136:"canela",59:"paleta",78:"safari",128:"safari",115:"safari",123:"bosque",127:"bosque",114:"bosque",143:"azafran",132:"azafran",137:"azafran",122:"azafran",113:"azafran",86:"espuma",87:"espuma",91:"espuma",124:"espuma",138:"marsur",139:"marsur",140:"marsur",141:"marsur",72:"marsur",73:"marsur",90:"carmin",98:"carmin",99:"carmin",116:"carmin",117:"carmin",118:"celeste",119:"celeste",120:"carmin",121:"carmin",54:"celeste",55:"celeste",60:"celeste",61:"celeste",62:"celeste",79:"celeste",80:"celeste",134:"celeste",25:"bosque",26:"bosque",39:"monteluna",133:"azulona"};
var NAMES151=["Bulbasaur","Ivysaur","Venusaur","Charmander","Charmeleon","Charizard","Squirtle","Wartortle","Blastoise","Caterpie","Metapod","Butterfree","Weedle","Kakuna","Beedrill","Pidgey","Pidgeotto","Pidgeot","Rattata","Raticate","Spearow","Fearow","Ekans","Arbok","Pikachu","Raichu","Sandshrew","Sandslash","Nidoran♀","Nidorina","Nidoqueen","Nidoran♂","Nidorino","Nidoking","Clefairy","Clefable","Vulpix","Ninetales","Jigglypuff","Wigglypuff","Zubat","Golbat","Oddish","Gloom","Vileplume","Paras","Parasect","Venonat","Venomoth","Diglett","Dugtrio","Meowth","Persian","Psyduck","Golduck","Mankey","Primeape","Growlithe","Arcanine","Poliwag","Poliwhirl","Poliwrath","Abra","Kadabra","Alakazam","Machop","Machoke","Machamp","Bellsprout","Weepinbell","Victreebel","Tentacool","Tentacruel","Geodude","Graveler","Golem","Ponyta","Rapidash","Slowpoke","Slowbro","Magnemite","Magneton","Farfetch'd","Doduo","Dodrio","Seel","Dewgong","Grimer","Muk","Shellder","Cloyster","Gastly","Haunter","Gengar","Onix","Drowzee","Hypno","Krabby","Kingler","Voltorb","Electrode","Exeggcute","Exeggutor","Cubone","Marowak","Hitmonlee","Hitmonchan","Lickitung","Koffing","Weezing","Rhyhorn","Rhydon","Chansey","Tangela","Kangaskhan","Horsea","Seadra","Goldeen","Seaking","Staryu","Starmie","Mr. Mime","Scyther","Jynx","Electabuzz","Magmar","Pinsir","Tauros","Magikarp","Gyarados","Lapras","Ditto","Eevee","Vaporeon","Jolteon","Flareon","Porygon","Omanyte","Omastar","Kabuto","Kabutops","Aerodactyl","Snorlax","Articuno","Zapdos","Moltres","Dratini","Dragonair","Dragonite","Mewtwo","Mew"];
var POS={},ZONE_OF={};
(function(){
  var seed=20261210;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  var byZone={};
  /* Zona canónica de cada especie en Kanto (dónde se la encuentra
     en los juegos de la primera generación), en orden de Pokédex:
     iniciales en Pueblo Paleta, Caterpie y Pikachu en el Bosque
     Verde, Clefairy y Zubat en el Monte Luna, Mankey y Abra junto
     a Ciudad Celeste, Gastly y Cubone en Lavanda, Voltorb y
     Electabuzz en la Central, Ponyta y Magmar en Isla Canela,
     Tauros, Chansey y Dratini en la Zona Safari, Articuno en las
     Islas Espuma, Zapdos en la Central, Moltres en la Meseta
     Añil y Mewtwo en la cueva de Ciudad Celeste. */
  var ZONE_BY_ID=["paleta","paleta","paleta","paleta","paleta","paleta","paleta","paleta","paleta","bosque","bosque","bosque","bosque","bosque","bosque","paleta","paleta","paleta","paleta","paleta","celeste","celeste","azulona","azulona","bosque","central","monteluna","monteluna","bosque","safari","safari","bosque","safari","safari","monteluna","monteluna","azulona","azulona","monteluna","monteluna","monteluna","monteluna","azulona","azulona","azulona","monteluna","monteluna","safari","safari","tunel","tunel","azulona","azulona","celeste","celeste","celeste","celeste","azulona","azulona","celeste","celeste","celeste","celeste","celeste","celeste","tunel","tunel","tunel","celeste","celeste","celeste","marsur","marsur","monteluna","tunel","meseta","canela","canela","safari","safari","central","central","carmin","safari","safari","espuma","espuma","canela","canela","carmin","espuma","lavanda","lavanda","lavanda","tunel","carmin","carmin","carmin","carmin","central","central","safari","safari","lavanda","lavanda","azafran","azafran","celeste","canela","canela","safari","safari","safari","paleta","safari","carmin","carmin","celeste","celeste","carmin","carmin","paleta","safari","celeste","central","canela","safari","safari","carmin","marsur","marsur","celeste","azulona","azulona","azulona","azulona","azulona","canela","canela","canela","canela","canela","azulona","espuma","central","meseta","safari","safari","marsur","celeste","safari"];
  DATA.forEach(function(p){
    var zk=ZONE_BY_ID[p.id-1]||"paleta";
    ZONE_OF[p.id]=zk;(byZone[zk]=byZone[zk]||[]).push(p.id);
  });
  Object.keys(byZone).forEach(function(zk){
    var z=KZ[zk],list=byZone[zk];
    list.forEach(function(id,k){
      var a=k*2.399963+zk.length*1.7, fr=list.length<=1?0:Math.sqrt((k+0.5)/list.length);
      var px=z.x+Math.cos(a)*z.rx*fr+(rnd()*36-18), py=z.y+Math.sin(a)*z.ry*fr+(rnd()*30-15);
      POS[id]=[Math.round(Math.max(40,Math.min(2520,px))),Math.round(Math.max(40,Math.min(1667,py)))];
    });
  });
  /* Separación mínima entre pines: en los hábitats más densos dos pines
     podían caer casi en el mismo punto y uno tapaba el centro del otro,
     dejándolo sin clic posible a mapa completo. Esta relajación determinista
     los aparta hasta 58 unidades de mundo sin sacarlos de su zona. */
  for(var iter=0;iter<80;iter++){
    var moved=false;
    for(var i=1;i<=151;i++)for(var j=i+1;j<=151;j++){
      var A=POS[i],B=POS[j];if(!A||!B)continue;
      var dx=B[0]-A[0],dy=B[1]-A[1],d=Math.sqrt(dx*dx+dy*dy);
      if(d>=58)continue;
      if(d<0.01){dx=Math.cos(i*2.4);dy=Math.sin(i*2.4);d=1}
      var push=(58-d)/2+0.5,ux=dx/d,uy=dy/d;
      A[0]-=ux*push;A[1]-=uy*push;B[0]+=ux*push;B[1]+=uy*push;moved=true;
    }
    for(var c=1;c<=151;c++){if(POS[c]){
      /* Nadie sale de su zona al apartarse: el pin queda dentro
         de la elipse de su hábitat canónico. */
      var zz=KZ[ZONE_OF[c]];
      if(zz){var ex=(POS[c][0]-zz.x)/(zz.rx*1.12),ey=(POS[c][1]-zz.y)/(zz.ry*1.12),ee=ex*ex+ey*ey;
        if(ee>1){var sc=1/Math.sqrt(ee);POS[c][0]=zz.x+(POS[c][0]-zz.x)*sc;POS[c][1]=zz.y+(POS[c][1]-zz.y)*sc}}
      POS[c][0]=Math.round(Math.max(40,Math.min(2520,POS[c][0])));POS[c][1]=Math.round(Math.max(40,Math.min(1667,POS[c][1])))}}
    if(!moved)break;
  }
})();
function heroById(id){return DATA.find(function(x){return x.id===id})}
function zoneOf(id){return KZ[ZONE_OF[id]]||KZ.paleta}
function biomeOf(id){return zoneOf(id).n}
function zoneKeyOf(id){return ZONE_OF[id]||'paleta'}
function zoneMembers(key){return DATA.filter(function(p){return ZONE_OF[p.id]===key})}
var zoneFocus=null;
function showReticle(mode){
  var rt=document.getElementById('map-reticle'),lock=document.getElementById('map-lock'),sonar=document.getElementById('map-sonar');
  if(rt){rt.classList.add('show');rt.classList.toggle('hunting',mode==='hunting');rt.classList.remove('free')}
  if(lock)lock.classList.add('show');
  if(sonar)sonar.classList.add('show');
}
function hideReticle(){
  var rt=document.getElementById('map-reticle'),lock=document.getElementById('map-lock'),sonar=document.getElementById('map-sonar');
  if(rt)rt.classList.remove('show','hunting','free','locked');
  if(lock)lock.classList.remove('show');
  if(sonar)sonar.classList.remove('show','go');
}
function clearZoneFocus(){
  zoneFocus=null;
  var vp=document.getElementById('map-viewport');if(vp)vp.classList.remove('zone-focus');
  var pins=document.querySelectorAll('.map-pin.zone-hit,.map-pin.zone-dim');
  for(var i=0;i<pins.length;i++)pins[i].classList.remove('zone-hit','zone-dim');
}
function goToZone(key){
  var z=KZ[key];if(!z)return;
  var members=zoneMembers(key);
  var vp=document.getElementById('map-viewport');if(!vp)return;
  var hv=document.getElementById('habitat-view');
  function arrive(){
    closeHabitat(true);
    zoneFocus=key;
    vp.classList.add('zone-focus');
    var pins=vp.querySelectorAll('.map-pin');
    for(var i=0;i<pins.length;i++){
      var hit=ZONE_OF[+pins[i].getAttribute('data-id')]===key;
      pins[i].classList.toggle('zone-hit',hit);
      pins[i].classList.toggle('zone-dim',!hit);
    }
    hasSel=false;renderSelectors();hideReticle();
    retWorld=[z.x,z.y];placeReticle();
    var biome=document.getElementById('map-biome');
    if(biome)biome.innerHTML='<span>Zona fijada</span><b>'+z.n+'</b>';
    var frame=vp.closest('.map-frame');
    if(frame&&frame.scrollIntoView)frame.scrollIntoView({behavior:reducedM?'auto':'smooth',block:'center'});
    var scale=Math.max(fitScale(),Math.min(1.05,Math.min(vp.clientWidth/(z.rx*2.7),vp.clientHeight/(z.ry*2.7))));
    tweenCam(scale,vp.clientWidth/2-z.x*scale,vp.clientHeight/2-z.y*scale,1150,null);
    showToast(z.n+' · '+members.length+' especies viven aquí, destacadas en el mapa');
  }
  if(habitatOpen&&hv&&!reducedM){
    hv.classList.remove('entering');hv.classList.add('closing');
    setTimeout(function(){hv.classList.remove('closing');arrive()},620);
  }else arrive();
}
function biomeAt(x,y){var b="Praderas de Kanto",bd=1e18;for(var k in KZ){var z=KZ[k];var d=(z.x-x)*(z.x-x)+(z.y-y)*(z.y-y);if(d<bd){bd=d;b=z.n}}return b}
function envOpt(src){var w=window.innerWidth<=899?1280:1920;var avif=false;try{avif=CSS.supports('background-image','image-set(url("/x.avif") type("image/avif"))')}catch(e){}return src.replace('/scene/env-','/scene/opt/env-').replace('/scene/faithful/bd47570cb0282927.webp','/scene/opt/bd47570cb0282927-'+w+'.webp').replace(/(\/scene\/opt\/env-[a-z]+)\.webp$/,'$1-'+w+(avif?'.avif':'.webp'))}
function envFor(p){for(var i=0;i<p.types.length;i++){if(ENV_BY_TYPE[p.types[i]])return envOpt(ENV_BY_TYPE[p.types[i]])}var zz=KZ[ZONE_OF[p.id]];return envOpt(zz?zz.env:"/scene/env-cosmos.webp")}
var selected=6, filter="all", query="", extraFilter="";
var hasSel=false;
/* Diario persistente en este navegador: los encuentros vistos
   (y el equipo) se guardan al momento y se restauran al volver.
   El reinicio es deliberado, desde Configuración, en dos toques. */
var JOURNAL_KEY='pokedb-diario-v1';
var visited={}, team=[], journalRestored=0, radarChain=0, lastRadarId=0, justCaughtId=0, capturing=false;
(function(){
  try{
    var raw=window.localStorage?localStorage.getItem(JOURNAL_KEY):null;
    if(raw){
      var saved=JSON.parse(raw);
      (saved.visited||[]).forEach(function(id){if(id>=1&&id<=151)visited[id]=true});
      team=(saved.team||[]).filter(function(id){return id>=1&&id<=151}).slice(0,6);
      radarChain=Math.max(0,+saved.radarChain||0);lastRadarId=+saved.lastRadarId||0;
      journalRestored=Object.keys(visited).length;
    }
  }catch(e){}
  if(!journalRestored)visited[6]=true;
})();
function saveJournal(){
  try{
    if(window.localStorage)localStorage.setItem(JOURNAL_KEY,JSON.stringify({
      visited:Object.keys(visited).map(Number),team:team.slice(0,6),radarChain:radarChain,lastRadarId:lastRadarId,savedAt:Date.now()
    }));
  }catch(e){}
}
var shinyOn=false, cryAudio=null;
/* Cadenas evolutivas reales según PokeAPI, restringidas a las 151 de Kanto:
   cada especie aparece una sola vez. Farfetch'd (83), Hitmonlee (106),
   Hitmonchan (107) y Lickitung (108) no evolucionan entre sí ni unos de
   otros dentro de las 151: son especies independientes. Eevee (133) es una
   ramificación única y completa: Vaporeon (134), Jolteon (135) y Flareon
   (136) son evoluciones alternativas suyas, no una secuencia. */
var EVO_CHAINS=[[1,2,3],[4,5,6],[7,8,9],[10,11,12],[13,14,15],[16,17,18],[19,20],[21,22],[23,24],[25,26],[27,28],[29,30,31],[32,33,34],[35,36],[37,38],[39,40],[41,42],[43,44,45],[46,47],[48,49],[50,51],[52,53],[54,55],[56,57],[58,59],[60,61,62],[63,64,65],[66,67,68],[69,70,71],[72,73],[74,75,76],[77,78],[79,80],[81,82],[83],[84,85],[86,87],[88,89],[90,91],[92,93,94],[95],[96,97],[98,99],[100,101],[102,103],[104,105],[106],[107],[108],[109,110],[111,112],[113],[114],[115],[116,117],[118,119],[120,121],[122],[123],[124],[125],[126],[127],[128],[129,130],[131],[132],[133,134,135,136],[137],[138,139],[140,141],[142],[143],[144],[145],[146],[147,148,149],[150],[151]];
/* Ataques característicos y potentes de cada especie, con sus datos
   reales de PokeAPI (nombre en español, tipo, potencia, precisión, PP
   y categoría): [nombre, tipo, potencia, precisión, PP, categoría].
   Metapod tiene tres y Ditto uno porque así es su repertorio real. */
var MOVESETS={1:[["Latigazo","Planta",120,85,10,"Físico"],["Rayo Solar","Planta",120,100,10,"Especial"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Bomba Germen","Planta",80,100,15,"Físico"]],2:[["Latigazo","Planta",120,85,10,"Físico"],["Rayo Solar","Planta",120,100,10,"Especial"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Bomba Germen","Planta",80,100,15,"Físico"]],3:[["Rayo Solar","Planta",120,100,10,"Especial"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Latigazo","Planta",120,85,10,"Físico"],["Onda Tóxica","Veneno",95,100,10,"Especial"]],4:[["Envite Ígneo","Fuego",120,100,15,"Físico"],["Infierno","Fuego",100,50,5,"Especial"],["Carga Dragón","Dragón",100,75,10,"Físico"],["Lanzallamas","Fuego",90,100,15,"Especial"]],5:[["Envite Ígneo","Fuego",120,100,15,"Físico"],["Infierno","Fuego",100,50,5,"Especial"],["Carga Dragón","Dragón",100,75,10,"Físico"],["Lanzallamas","Fuego",90,100,15,"Especial"]],6:[["Lanzallamas","Fuego",90,100,15,"Especial"],["Tajo Aéreo","Volador",75,95,15,"Especial"],["Envite Ígneo","Fuego",120,100,15,"Físico"],["Carga Dragón","Dragón",100,75,10,"Físico"]],7:[["Envite Acuático","Agua",120,100,10,"Físico"],["Hidrobomba","Agua",110,80,5,"Especial"],["Acua Cola","Agua",90,90,10,"Físico"],["Esfera Aural","Lucha",80,null,20,"Especial"]],8:[["Envite Acuático","Agua",120,100,10,"Físico"],["Hidrobomba","Agua",110,80,5,"Especial"],["Acua Cola","Agua",90,90,10,"Físico"],["Esfera Aural","Lucha",80,null,20,"Especial"]],9:[["Hidrobomba","Agua",110,80,5,"Especial"],["Rayo Hielo","Hielo",90,100,10,"Especial"],["Envite Acuático","Agua",120,100,10,"Físico"],["Cañón Resplandor","Acero",80,100,10,"Especial"]],10:[["Picadura","Bicho",60,100,20,"Físico"],["Electrotela","Eléctrico",55,95,15,"Especial"],["Placaje","Normal",40,100,35,"Físico"],["Disparo Demora","Bicho",null,95,40,"Estado"]],11:[["Electrotela","Eléctrico",55,95,15,"Especial"],["Fortaleza","Normal",null,null,30,"Estado"],["Defensa Férrea","Acero",null,null,15,"Estado"]],12:[["Vendaval","Volador",110,70,10,"Especial"],["Zumbido","Bicho",90,100,10,"Especial"],["Tajo Aéreo","Volador",75,95,15,"Especial"],["Picadura","Bicho",60,100,20,"Físico"]],13:[["Fachada","Normal",70,100,20,"Físico"],["Picadura","Bicho",60,100,20,"Físico"],["Electrotela","Eléctrico",55,95,15,"Especial"],["Picotazo Veneno","Veneno",15,100,35,"Físico"]],14:[["Fachada","Normal",70,100,20,"Físico"],["Electrotela","Eléctrico",55,95,15,"Especial"],["Picotazo Veneno","Veneno",15,100,35,"Físico"],["Disparo Demora","Bicho",null,95,40,"Estado"]],15:[["Enfado","Dragón",120,100,10,"Físico"],["Zumbido","Bicho",90,100,10,"Especial"],["Puya Nociva","Veneno",80,100,20,"Físico"],["Tijera X","Bicho",80,100,15,"Físico"]],16:[["Pájaro Osado","Volador",120,100,15,"Físico"],["Doble Filo","Normal",120,100,15,"Físico"],["Vendaval","Volador",110,70,10,"Especial"],["Tajo Aéreo","Volador",75,95,15,"Especial"]],17:[["Pájaro Osado","Volador",120,100,15,"Físico"],["Doble Filo","Normal",120,100,15,"Físico"],["Vendaval","Volador",110,70,10,"Especial"],["Tajo Aéreo","Volador",75,95,15,"Especial"]],18:[["Gigaimpacto","Normal",150,90,5,"Físico"],["Pájaro Osado","Volador",120,100,15,"Físico"],["Vendaval","Volador",110,70,10,"Especial"],["Onda Ígnea","Fuego",95,90,10,"Especial"]],19:[["Doble Filo","Normal",120,100,15,"Físico"],["Trueno","Eléctrico",110,70,10,"Especial"],["Hipercolmillo","Normal",80,90,15,"Físico"],["Triturar","Siniestro",80,100,15,"Físico"]],20:[["Doble Filo","Normal",120,100,15,"Físico"],["Trueno","Eléctrico",110,70,10,"Especial"],["Hipercolmillo","Normal",80,90,15,"Físico"],["Triturar","Siniestro",80,100,15,"Físico"]],21:[["Derribo","Normal",90,85,20,"Físico"],["Pico Taladro","Volador",80,100,20,"Físico"],["Triataque","Normal",80,100,10,"Especial"],["Ataque Ala","Volador",60,100,35,"Físico"]],22:[["Hiperrayo","Normal",150,90,5,"Especial"],["Derribo","Normal",90,85,20,"Físico"],["Pico Taladro","Volador",80,100,20,"Físico"],["Taladradora","Tierra",80,95,10,"Físico"]],23:[["Lanzamugre","Veneno",120,80,5,"Físico"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Chupavidas","Bicho",80,100,10,"Físico"],["Bomba Fango","Tierra",65,85,10,"Especial"]],24:[["Lanzamugre","Veneno",120,80,5,"Físico"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Chupavidas","Bicho",80,100,10,"Físico"],["Triturar","Siniestro",80,100,15,"Físico"]],25:[["Rayo","Eléctrico",90,100,15,"Especial"],["Placaje Eléctrico","Eléctrico",120,100,15,"Físico"],["Trueno","Eléctrico",110,70,10,"Especial"],["Cola Férrea","Acero",100,75,15,"Físico"]],26:[["Trueno","Eléctrico",110,70,10,"Especial"],["Rayo","Eléctrico",90,100,15,"Especial"],["Placaje Eléctrico","Eléctrico",120,100,15,"Físico"],["Cola Férrea","Acero",100,75,15,"Físico"]],27:[["Terremoto","Tierra",100,100,10,"Físico"],["Roca Afilada","Roca",100,80,5,"Físico"],["Tierra Viva","Tierra",90,100,10,"Especial"],["Excavar","Tierra",80,100,10,"Físico"]],28:[["Onda Certera","Lucha",120,70,5,"Especial"],["Terremoto","Tierra",100,100,10,"Físico"],["Excavar","Tierra",80,100,10,"Físico"],["Garra Brutal","Normal",75,95,10,"Físico"]],29:[["Tierra Viva","Tierra",90,100,10,"Especial"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Triturar","Siniestro",80,100,15,"Físico"],["Colmillo Veneno","Veneno",50,100,15,"Físico"]],30:[["Tierra Viva","Tierra",90,100,10,"Especial"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Triturar","Siniestro",80,100,15,"Físico"],["Colmillo Veneno","Veneno",50,100,15,"Físico"]],31:[["Fuerza Bruta","Lucha",120,100,5,"Físico"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Tierra Viva","Tierra",90,100,10,"Especial"],["Triturar","Siniestro",80,100,15,"Físico"]],32:[["Tierra Viva","Tierra",90,100,10,"Especial"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Puya Nociva","Veneno",80,100,20,"Físico"],["Cornada","Normal",65,100,25,"Físico"]],33:[["Tierra Viva","Tierra",90,100,10,"Especial"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Puya Nociva","Veneno",80,100,20,"Físico"],["Cornada","Normal",65,100,25,"Físico"]],34:[["Megacuerno","Bicho",120,85,10,"Físico"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Tierra Viva","Tierra",90,100,10,"Especial"],["Puya Nociva","Veneno",80,100,20,"Físico"]],35:[["Fuerza Lunar","Hada",95,100,15,"Especial"],["Metrónomo","Normal",null,null,10,"Estado"],["Puño Meteoro","Acero",90,90,10,"Físico"],["Brillo Mágico","Hada",80,100,10,"Especial"]],36:[["Fuerza Lunar","Hada",95,100,15,"Especial"],["Metrónomo","Normal",null,null,10,"Estado"],["Puño Meteoro","Acero",90,90,10,"Físico"],["Brillo Mágico","Hada",80,100,10,"Especial"]],37:[["Llamarada","Fuego",110,85,5,"Especial"],["Infierno","Fuego",100,50,5,"Especial"],["Paranormal","Psíquico",80,100,20,"Especial"],["Finta","Siniestro",60,null,20,"Físico"]],38:[["Envite Ígneo","Fuego",120,100,15,"Físico"],["Llamarada","Fuego",110,85,5,"Especial"],["Infierno","Fuego",100,50,5,"Especial"],["Paranormal","Psíquico",80,100,20,"Especial"]],39:[["Canto","Normal",null,55,15,"Estado"],["Brillo Mágico","Hada",80,100,10,"Especial"],["Fuerza Lunar","Hada",95,100,15,"Especial"],["Vozarrón","Normal",90,100,10,"Especial"]],40:[["Doble Filo","Normal",120,100,15,"Físico"],["Fuerza Lunar","Hada",95,100,15,"Especial"],["Vozarrón","Normal",90,100,10,"Especial"],["Carantoña","Hada",90,90,10,"Físico"]],41:[["Pájaro Osado","Volador",120,100,15,"Físico"],["Chupavidas","Bicho",80,100,10,"Físico"],["Tajo Aéreo","Volador",75,95,15,"Especial"],["Veneno X","Veneno",70,100,20,"Físico"]],42:[["Pájaro Osado","Volador",120,100,15,"Físico"],["Chupavidas","Bicho",80,100,10,"Físico"],["Tajo Aéreo","Volador",75,95,15,"Especial"],["Veneno X","Veneno",70,100,20,"Físico"]],43:[["Rayo Solar","Planta",120,100,10,"Especial"],["Danza Pétalo","Planta",120,100,10,"Especial"],["Fuerza Lunar","Hada",95,100,15,"Especial"],["Bomba Lodo","Veneno",90,100,10,"Especial"]],44:[["Rayo Solar","Planta",120,100,10,"Especial"],["Danza Pétalo","Planta",120,100,10,"Especial"],["Fuerza Lunar","Hada",95,100,15,"Especial"],["Tormenta Floral","Planta",90,100,15,"Físico"]],45:[["Rayo Solar","Planta",120,100,10,"Especial"],["Fuerza Lunar","Hada",95,100,15,"Especial"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Tormenta Floral","Planta",90,100,15,"Físico"]],46:[["Rayo Solar","Planta",120,100,10,"Especial"],["Energibola","Planta",90,100,10,"Especial"],["Tijera X","Bicho",80,100,15,"Físico"],["Chupavidas","Bicho",80,100,10,"Físico"]],47:[["Rayo Solar","Planta",120,100,10,"Especial"],["Energibola","Planta",90,100,10,"Especial"],["Tijera X","Bicho",80,100,15,"Físico"],["Chupavidas","Bicho",80,100,10,"Físico"]],48:[["Zumbido","Bicho",90,100,10,"Especial"],["Psíquico","Psíquico",90,100,10,"Especial"],["Rayo Señal","Bicho",75,100,15,"Especial"],["Colmillo Veneno","Veneno",50,100,15,"Físico"]],49:[["Zumbido","Bicho",90,100,10,"Especial"],["Psíquico","Psíquico",90,100,10,"Especial"],["Rayo Señal","Bicho",75,100,15,"Especial"],["Colmillo Veneno","Veneno",50,100,15,"Físico"]],50:[["Terremoto","Tierra",100,100,10,"Físico"],["Tierra Viva","Tierra",90,100,10,"Especial"],["Golpe Bajo","Siniestro",70,100,5,"Físico"],["Bomba Fango","Tierra",65,85,10,"Especial"]],51:[["Terremoto","Tierra",100,100,10,"Físico"],["Tierra Viva","Tierra",90,100,10,"Especial"],["Triataque","Normal",80,100,10,"Especial"],["Tajo Umbrío","Siniestro",70,100,15,"Físico"]],52:[["Día de Pago","Normal",40,100,20,"Físico"],["Cuchillada","Normal",70,100,20,"Físico"],["Carantoña","Hada",90,90,10,"Físico"],["Tajo Umbrío","Siniestro",70,100,15,"Físico"]],53:[["Carantoña","Hada",90,90,10,"Físico"],["Joya de Luz","Roca",80,100,20,"Especial"],["Cuchillada","Normal",70,100,20,"Físico"],["Tajo Umbrío","Siniestro",70,100,15,"Físico"]],54:[["Hidrobomba","Agua",110,80,5,"Especial"],["Acua Cola","Agua",90,90,10,"Físico"],["Surf","Agua",90,100,15,"Especial"],["Cabezazo Zen","Psíquico",80,90,15,"Físico"]],55:[["Hidrobomba","Agua",110,80,5,"Especial"],["Acua Cola","Agua",90,90,10,"Físico"],["Surf","Agua",90,100,15,"Especial"],["Cabezazo Zen","Psíquico",80,90,15,"Físico"]],56:[["Sofoco","Fuego",130,90,5,"Especial"],["A Bocajarro","Lucha",120,100,5,"Físico"],["Enfado","Dragón",120,100,10,"Físico"],["Tajo Cruzado","Lucha",100,80,5,"Físico"]],57:[["Sofoco","Fuego",130,90,5,"Especial"],["A Bocajarro","Lucha",120,100,5,"Físico"],["Enfado","Dragón",120,100,10,"Físico"],["Tajo Cruzado","Lucha",100,80,5,"Físico"]],58:[["Envite Ígneo","Fuego",120,100,15,"Físico"],["Enfado","Dragón",120,100,10,"Físico"],["Onda Ígnea","Fuego",95,90,10,"Especial"],["Carantoña","Hada",90,90,10,"Físico"]],59:[["Llama Final","Fuego",130,100,5,"Especial"],["Envite Ígneo","Fuego",120,100,15,"Físico"],["Rayo Solar","Planta",120,100,10,"Especial"],["Carantoña","Hada",90,90,10,"Físico"]],60:[["Hidrobomba","Agua",110,80,5,"Especial"],["Tierra Viva","Tierra",90,100,10,"Especial"],["Hidroariete","Agua",85,100,10,"Físico"],["Espabila","Lucha",70,100,10,"Físico"]],61:[["Hidrobomba","Agua",110,80,5,"Especial"],["Tierra Viva","Tierra",90,100,10,"Especial"],["Hidroariete","Agua",85,100,10,"Físico"],["Espabila","Lucha",70,100,10,"Físico"]],62:[["Fuerza Bruta","Lucha",120,100,5,"Físico"],["A Bocajarro","Lucha",120,100,5,"Físico"],["Hidrobomba","Agua",110,80,5,"Especial"],["Tierra Viva","Tierra",90,100,10,"Especial"]],63:[["Teletransporte","Psíquico",null,null,20,"Estado"],["Electrocañón","Eléctrico",120,50,5,"Especial"],["Juego Sucio","Siniestro",95,100,15,"Físico"],["Psíquico","Psíquico",90,100,10,"Especial"]],64:[["Juego Sucio","Siniestro",95,100,15,"Físico"],["Psíquico","Psíquico",90,100,10,"Especial"],["Psicocarga","Psíquico",80,100,10,"Especial"],["Psicocorte","Psíquico",70,100,20,"Físico"]],65:[["Juego Sucio","Siniestro",95,100,15,"Físico"],["Psíquico","Psíquico",90,100,10,"Especial"],["Psicocarga","Psíquico",80,100,10,"Especial"],["Psicocorte","Psíquico",70,100,20,"Físico"]],66:[["A Bocajarro","Lucha",120,100,5,"Físico"],["Fuerza Bruta","Lucha",120,100,5,"Físico"],["Llamarada","Fuego",110,85,5,"Especial"],["Tajo Cruzado","Lucha",100,80,5,"Físico"]],67:[["A Bocajarro","Lucha",120,100,5,"Físico"],["Fuerza Bruta","Lucha",120,100,5,"Físico"],["Llamarada","Fuego",110,85,5,"Especial"],["Tajo Cruzado","Lucha",100,80,5,"Físico"]],68:[["A Bocajarro","Lucha",120,100,5,"Físico"],["Fuerza Bruta","Lucha",120,100,5,"Físico"],["Llamarada","Fuego",110,85,5,"Especial"],["Tajo Cruzado","Lucha",100,80,5,"Físico"]],69:[["Lluevehojas","Planta",130,90,5,"Especial"],["Latigazo","Planta",120,85,10,"Físico"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Puya Nociva","Veneno",80,100,20,"Físico"]],70:[["Lluevehojas","Planta",130,90,5,"Especial"],["Latigazo","Planta",120,85,10,"Físico"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Puya Nociva","Veneno",80,100,20,"Físico"]],71:[["Lluevehojas","Planta",130,90,5,"Especial"],["Latigazo","Planta",120,85,10,"Físico"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Hoja Aguda","Planta",90,100,15,"Físico"]],72:[["Hidrobomba","Agua",110,80,5,"Especial"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Surf","Agua",90,100,15,"Especial"],["Puya Nociva","Veneno",80,100,20,"Físico"]],73:[["Hidrobomba","Agua",110,80,5,"Especial"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Surf","Agua",90,100,15,"Especial"],["Puya Nociva","Veneno",80,100,20,"Físico"]],74:[["Fuerza Bruta","Lucha",120,100,5,"Físico"],["Terremoto","Tierra",100,100,10,"Físico"],["Roca Afilada","Roca",100,80,5,"Físico"],["Tierra Viva","Tierra",90,100,10,"Especial"]],75:[["Fuerza Bruta","Lucha",120,100,5,"Físico"],["Terremoto","Tierra",100,100,10,"Físico"],["Roca Afilada","Roca",100,80,5,"Físico"],["Tierra Viva","Tierra",90,100,10,"Especial"]],76:[["Terremoto","Tierra",100,100,10,"Físico"],["Roca Afilada","Roca",100,80,5,"Físico"],["Tierra Viva","Tierra",90,100,10,"Especial"],["Rodillo de Púas","Bicho",65,100,20,"Físico"]],77:[["Envite Ígneo","Fuego",120,100,15,"Físico"],["Llamarada","Fuego",110,85,5,"Especial"],["Infierno","Fuego",100,50,5,"Especial"],["Bote","Volador",85,85,5,"Físico"]],78:[["Envite Ígneo","Fuego",120,100,15,"Físico"],["Megacuerno","Bicho",120,85,10,"Físico"],["Llamarada","Fuego",110,85,5,"Especial"],["Bote","Volador",85,85,5,"Físico"]],79:[["Hidrobomba","Agua",110,80,5,"Especial"],["Psíquico","Psíquico",90,100,10,"Especial"],["Surf","Agua",90,100,15,"Especial"],["Cabezazo Zen","Psíquico",80,90,15,"Físico"]],80:[["Hidrobomba","Agua",110,80,5,"Especial"],["Psíquico","Psíquico",90,100,10,"Especial"],["Surf","Agua",90,100,15,"Especial"],["Cabezazo Zen","Psíquico",80,90,15,"Físico"]],81:[["Electrocañón","Eléctrico",120,50,5,"Especial"],["Trueno","Eléctrico",110,70,10,"Especial"],["Cañón Resplandor","Acero",80,100,10,"Especial"],["Bomba Imán","Acero",60,null,20,"Físico"]],82:[["Electrocañón","Eléctrico",120,50,5,"Especial"],["Trueno","Eléctrico",110,70,10,"Especial"],["Cañón Resplandor","Acero",80,100,10,"Especial"],["Bomba Imán","Acero",60,null,20,"Físico"]],83:[["Hoja Aguda","Planta",90,100,15,"Físico"],["Pájaro Osado","Volador",120,100,15,"Físico"],["Tajo Aéreo","Volador",75,95,15,"Especial"],["Cuchillada","Normal",70,100,20,"Físico"]],84:[["Saña","Normal",120,100,10,"Físico"],["Patada Salto","Lucha",100,95,10,"Físico"],["Alboroto","Normal",90,100,10,"Especial"],["Pico Taladro","Volador",80,100,20,"Físico"]],85:[["Saña","Normal",120,100,10,"Físico"],["Patada Salto","Lucha",100,95,10,"Físico"],["Alboroto","Normal",90,100,10,"Especial"],["Pico Taladro","Volador",80,100,20,"Físico"]],86:[["Megacuerno","Bicho",120,85,10,"Físico"],["Acua Cola","Agua",90,90,10,"Físico"],["Rayo Hielo","Hielo",90,100,10,"Especial"],["Cascada","Agua",80,100,15,"Físico"]],87:[["Megacuerno","Bicho",120,85,10,"Físico"],["Acua Cola","Agua",90,90,10,"Físico"],["Rayo Hielo","Hielo",90,100,10,"Especial"],["Rayo Aurora","Hielo",65,100,20,"Especial"]],88:[["Lanzamugre","Veneno",120,80,5,"Físico"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Bomba Fango","Tierra",65,85,10,"Especial"]],89:[["Lanzamugre","Veneno",120,80,5,"Físico"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Fuerza Lunar","Hada",95,100,15,"Especial"],["Bomba Fango","Tierra",65,85,10,"Especial"]],90:[["Hidrobomba","Agua",110,80,5,"Especial"],["Rayo Hielo","Hielo",90,100,10,"Especial"],["Concha Filo","Agua",75,95,10,"Físico"],["Rayo Aurora","Hielo",65,100,20,"Especial"]],91:[["Hidrobomba","Agua",110,80,5,"Especial"],["Rayo Hielo","Hielo",90,100,10,"Especial"],["Chuzos","Hielo",85,90,10,"Físico"],["Concha Filo","Agua",75,95,10,"Físico"]],92:[["Lanzamugre","Veneno",120,80,5,"Físico"],["Poltergeist","Fantasma",110,90,5,"Físico"],["Bola Sombra","Fantasma",80,100,15,"Especial"],["Pulso Umbrío","Siniestro",80,100,15,"Especial"]],93:[["Poltergeist","Fantasma",110,90,5,"Físico"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Golpe Fantasma","Fantasma",90,100,10,"Físico"],["Pulso Umbrío","Siniestro",80,100,15,"Especial"]],94:[["Bola Sombra","Fantasma",80,100,15,"Especial"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Onda Tóxica","Veneno",95,100,10,"Especial"],["Golpe Fantasma","Fantasma",90,100,10,"Físico"]],95:[["Avalancha","Roca",75,90,10,"Físico"],["Terremoto","Tierra",100,100,10,"Físico"],["Testarazo","Roca",150,80,5,"Físico"],["Fuerza Equina","Tierra",95,95,10,"Físico"]],96:[["Juego Sucio","Siniestro",95,100,15,"Físico"],["Psíquico","Psíquico",90,100,10,"Especial"],["Psicocarga","Psíquico",80,100,10,"Especial"],["Espabila","Lucha",70,100,10,"Físico"]],97:[["Juego Sucio","Siniestro",95,100,15,"Físico"],["Psíquico","Psíquico",90,100,10,"Especial"],["Psicocarga","Psíquico",80,100,10,"Especial"],["Espabila","Lucha",70,100,10,"Físico"]],98:[["Fuerza Bruta","Lucha",120,100,5,"Físico"],["Ventisca","Hielo",110,70,5,"Especial"],["Martillazo","Agua",100,90,10,"Físico"],["Concha Filo","Agua",75,95,10,"Físico"]],99:[["Ventisca","Hielo",110,70,5,"Especial"],["Martillazo","Agua",100,90,10,"Físico"],["Machada","Lucha",100,90,10,"Físico"],["Concha Filo","Agua",75,95,10,"Físico"]],100:[["Juego Sucio","Siniestro",95,100,15,"Físico"],["Rayo","Eléctrico",90,100,15,"Especial"],["Chispazo","Eléctrico",80,100,15,"Especial"],["Chispa","Eléctrico",65,100,20,"Físico"]],101:[["Plancha Voltaica","Eléctrico",100,95,15,"Físico"],["Juego Sucio","Siniestro",95,100,15,"Físico"],["Rayo","Eléctrico",90,100,15,"Especial"],["Chispazo","Eléctrico",80,100,15,"Especial"]],102:[["Lluevehojas","Planta",130,90,5,"Especial"],["Rayo Solar","Planta",120,100,10,"Especial"],["Psíquico","Psíquico",90,100,10,"Especial"],["Paranormal","Psíquico",80,100,20,"Especial"]],103:[["Lluevehojas","Planta",130,90,5,"Especial"],["Mazazo","Planta",120,100,15,"Físico"],["Latigazo","Planta",120,85,10,"Físico"],["Paranormal","Psíquico",80,100,20,"Especial"]],104:[["Huesomerang","Tierra",50,90,10,"Físico"],["Ataque Óseo","Tierra",25,90,10,"Físico"],["Saña","Normal",120,100,10,"Físico"],["Llamarada","Fuego",110,85,5,"Especial"]],105:[["Huesomerang","Tierra",50,90,10,"Físico"],["Saña","Normal",120,100,10,"Físico"],["Onda Certera","Lucha",120,70,5,"Especial"],["Hueso Palo","Tierra",65,85,20,"Físico"]],106:[["Patada Salto Alta","Lucha",130,90,10,"Físico"],["A Bocajarro","Lucha",120,100,5,"Físico"],["Patada Hacha","Lucha",120,90,10,"Físico"],["Patada Ígnea","Fuego",85,90,10,"Físico"]],107:[["A Bocajarro","Lucha",120,100,5,"Físico"],["Puño Hielo","Hielo",75,100,15,"Físico"],["Gancho Alto","Lucha",85,90,15,"Físico"],["Puño Mareo","Normal",70,100,10,"Físico"]],108:[["Lengüetazo","Fantasma",30,100,30,"Físico"],["Golpe Cuerpo","Normal",85,100,15,"Físico"],["Latigazo","Planta",120,85,10,"Físico"],["Saña","Normal",120,100,10,"Físico"]],109:[["Llamarada","Fuego",110,85,5,"Especial"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Residuos","Veneno",65,100,20,"Especial"],["Buena Baza","Siniestro",60,100,10,"Físico"]],110:[["Onda Ígnea","Fuego",95,90,10,"Especial"],["Bomba Lodo","Veneno",90,100,10,"Especial"],["Residuos","Veneno",65,100,20,"Especial"],["Buena Baza","Siniestro",60,100,10,"Físico"]],111:[["Megacuerno","Bicho",120,85,10,"Físico"],["Roca Afilada","Roca",100,80,5,"Físico"],["Terremoto","Tierra",100,100,10,"Físico"],["Fuerza Equina","Tierra",95,95,10,"Físico"]],112:[["Megacuerno","Bicho",120,85,10,"Físico"],["Roca Afilada","Roca",100,80,5,"Físico"],["Machada","Lucha",100,90,10,"Físico"],["Fuerza Equina","Tierra",95,95,10,"Físico"]],113:[["Ovocuración","Normal",null,null,5,"Estado"],["Bomba Huevo","Normal",100,75,10,"Físico"],["Rayo Solar","Planta",120,100,10,"Especial"],["Onda Certera","Lucha",120,70,5,"Especial"]],114:[["Latigazo","Planta",120,85,10,"Físico"],["Somnífero","Planta",null,75,15,"Estado"],["Energibola","Planta",90,100,10,"Especial"],["Poder Pasado","Roca",60,100,5,"Especial"]],115:[["Puño Mareo","Normal",70,100,10,"Físico"],["Golpe Bajo","Siniestro",70,100,5,"Físico"],["Rayo Solar","Planta",120,100,10,"Especial"],["Guardia Baja","Normal",70,100,20,"Físico"]],116:[["Hidrobomba","Agua",110,80,5,"Especial"],["Pulso Dragón","Dragón",85,100,10,"Especial"],["Bote","Volador",85,85,5,"Físico"],["Cascada","Agua",80,100,15,"Físico"]],117:[["Hidrobomba","Agua",110,80,5,"Especial"],["Pulso Dragón","Dragón",85,100,10,"Especial"],["Cascada","Agua",80,100,15,"Físico"],["Niebla Clara","Veneno",50,null,15,"Especial"]],118:[["Megacuerno","Bicho",120,85,10,"Físico"],["Hidrobomba","Agua",110,80,5,"Especial"],["Ventisca","Hielo",110,70,5,"Especial"],["Cascada","Agua",80,100,15,"Físico"]],119:[["Megacuerno","Bicho",120,85,10,"Físico"],["Hidrobomba","Agua",110,80,5,"Especial"],["Cascada","Agua",80,100,15,"Físico"],["Puya Nociva","Veneno",80,100,20,"Físico"]],120:[["Hidrobomba","Agua",110,80,5,"Especial"],["Surf","Agua",90,100,15,"Especial"],["Psíquico","Psíquico",90,100,10,"Especial"],["Joya de Luz","Roca",80,100,20,"Especial"]],121:[["Hidrobomba","Agua",110,80,5,"Especial"],["Psíquico","Psíquico",90,100,10,"Especial"],["Hidroariete","Agua",85,100,10,"Físico"],["Joya de Luz","Roca",80,100,20,"Especial"]],122:[["Psíquico","Psíquico",90,100,10,"Especial"],["Brillo Mágico","Hada",80,100,10,"Especial"],["Escaramuza","Bicho",90,100,10,"Físico"],["Cabezazo Zen","Psíquico",80,90,15,"Físico"]],123:[["Tijera X","Bicho",80,100,15,"Físico"],["Tajo Aéreo","Volador",75,95,15,"Especial"],["A Bocajarro","Lucha",120,100,5,"Físico"],["Zumbido","Bicho",90,100,10,"Especial"]],124:[["Rayo Hielo","Hielo",90,100,10,"Especial"],["Psíquico","Psíquico",90,100,10,"Especial"],["Ventisca","Hielo",110,70,5,"Especial"],["Arrumaco","Psíquico",60,100,25,"Físico"]],125:[["Puño Trueno","Eléctrico",75,100,15,"Físico"],["Rayo","Eléctrico",90,100,15,"Especial"],["Gigaimpacto","Normal",150,90,5,"Físico"],["Trueno","Eléctrico",110,70,10,"Especial"]],126:[["Llamarada","Fuego",110,85,5,"Especial"],["Puño Trueno","Eléctrico",75,100,15,"Físico"],["Humareda","Fuego",80,100,15,"Especial"],["Finta","Siniestro",60,null,20,"Físico"]],127:[["Tijera X","Bicho",80,100,15,"Físico"],["A Bocajarro","Lucha",120,100,5,"Físico"],["Fuerza Bruta","Lucha",120,100,5,"Físico"],["Plancha","Bicho",80,100,15,"Físico"]],128:[["Saña","Normal",120,100,10,"Físico"],["A Bocajarro","Lucha",120,100,5,"Físico"],["Rayo Solar","Planta",120,100,10,"Especial"],["Furia Taurina","Normal",90,100,10,"Físico"]],129:[["Salpicadura","Normal",null,null,40,"Estado"],["Placaje","Normal",40,100,35,"Físico"],["Hidrobomba","Agua",110,80,5,"Especial"],["Bote","Volador",85,85,5,"Físico"]],130:[["Hidrobomba","Agua",110,80,5,"Especial"],["Pulso Dragón","Dragón",85,100,10,"Especial"],["Vendaval","Volador",110,70,10,"Especial"],["Acua Cola","Agua",90,90,10,"Físico"]],131:[["Rayo Hielo","Hielo",90,100,10,"Especial"],["Surf","Agua",90,100,15,"Especial"],["Megacuerno","Bicho",120,85,10,"Físico"],["Hidrobomba","Agua",110,80,5,"Especial"]],132:[["Transformación","Normal",null,null,10,"Estado"]],133:[["Meteoros","Normal",60,null,20,"Especial"],["Ataque Rápido","Normal",40,100,30,"Físico"],["Doble Filo","Normal",120,100,15,"Físico"],["Canto Encantador","Hada",80,100,10,"Especial"]],134:[["Hidrobomba","Agua",110,80,5,"Especial"],["Acua Cola","Agua",90,90,10,"Físico"],["Agua Lodosa","Agua",90,85,10,"Especial"],["Rayo Aurora","Hielo",65,100,20,"Especial"]],135:[["Trueno","Eléctrico",110,70,10,"Especial"],["Rayo","Eléctrico",90,100,15,"Especial"],["Chispazo","Eléctrico",80,100,15,"Especial"],["Mordisco","Siniestro",60,100,25,"Físico"]],136:[["Envite Ígneo","Fuego",120,100,15,"Físico"],["Fuerza Bruta","Lucha",120,100,5,"Físico"],["Llamarada","Fuego",110,85,5,"Especial"],["Humareda","Fuego",80,100,15,"Especial"]],137:[["Triataque","Normal",80,100,10,"Especial"],["Hiperrayo","Normal",150,90,5,"Especial"],["Electrocañón","Eléctrico",120,50,5,"Especial"],["Rayo Señal","Bicho",75,100,15,"Especial"]],138:[["Hidrobomba","Agua",110,80,5,"Especial"],["Surf","Agua",90,100,15,"Especial"],["Avalancha","Roca",75,90,10,"Físico"],["Poder Pasado","Roca",60,100,5,"Especial"]],139:[["Hidrobomba","Agua",110,80,5,"Especial"],["Surf","Agua",90,100,15,"Especial"],["Triturar","Siniestro",80,100,15,"Físico"],["Avalancha","Roca",75,90,10,"Físico"]],140:[["Hidrobomba","Agua",110,80,5,"Especial"],["Roca Afilada","Roca",100,80,5,"Físico"],["Hidroariete","Agua",85,100,10,"Físico"],["Chupavidas","Bicho",80,100,10,"Físico"]],141:[["Hidrobomba","Agua",110,80,5,"Especial"],["Roca Afilada","Roca",100,80,5,"Físico"],["Hidroariete","Agua",85,100,10,"Físico"],["Chupavidas","Bicho",80,100,10,"Físico"]],142:[["Avalancha","Roca",75,90,10,"Físico"],["Vendaval","Volador",110,70,10,"Especial"],["Roca Afilada","Roca",100,80,5,"Físico"],["Vuelo","Volador",90,95,15,"Físico"]],143:[["Golpe Cuerpo","Normal",85,100,15,"Físico"],["Hiperrayo","Normal",150,90,5,"Especial"],["Fuerza Bruta","Lucha",120,100,5,"Físico"],["Fuerza Equina","Tierra",95,95,10,"Físico"]],144:[["Rayo Hielo","Hielo",90,100,10,"Especial"],["Vendaval","Volador",110,70,10,"Especial"],["Pájaro Osado","Volador",120,100,15,"Físico"],["Liofilización","Hielo",70,100,20,"Especial"]],145:[["Trueno","Eléctrico",110,70,10,"Especial"],["Pico Taladro","Volador",80,100,20,"Físico"],["Electrocañón","Eléctrico",120,50,5,"Especial"],["Pájaro Osado","Volador",120,100,15,"Físico"]],146:[["Llamarada","Fuego",110,85,5,"Especial"],["Vendaval","Volador",110,70,10,"Especial"],["Llama Final","Fuego",130,100,5,"Especial"],["Rayo Solar","Planta",120,100,10,"Especial"]],147:[["Cometa Draco","Dragón",130,90,5,"Especial"],["Carga Dragón","Dragón",100,75,10,"Físico"],["Acua Cola","Agua",90,90,10,"Físico"],["Velocidad Extrema","Normal",80,100,5,"Físico"]],148:[["Cometa Draco","Dragón",130,90,5,"Especial"],["Carga Dragón","Dragón",100,75,10,"Físico"],["Acua Cola","Agua",90,90,10,"Físico"],["Velocidad Extrema","Normal",80,100,5,"Físico"]],149:[["Garra Dragón","Dragón",80,100,15,"Físico"],["Vendaval","Volador",110,70,10,"Especial"],["Carga Dragón","Dragón",100,75,10,"Físico"],["Tajo Aéreo","Volador",75,95,15,"Especial"]],150:[["Psíquico","Psíquico",90,100,10,"Especial"],["Esfera Aural","Lucha",80,null,20,"Especial"],["Onda Mental","Psíquico",100,100,10,"Especial"],["Psicocorte","Psíquico",70,100,20,"Físico"]],151:[["Psíquico","Psíquico",90,100,10,"Especial"],["Esfera Aural","Lucha",80,null,20,"Especial"],["Megacuerno","Bicho",120,85,10,"Físico"],["Poltergeist","Fantasma",110,90,5,"Físico"]]};
var movePP={};
function ppLeft(p,i,mv){var k=p.id+':'+i;return movePP[k]==null?mv[4]:movePP[k]}
function evoChain(id){var best=null;EVO_CHAINS.forEach(function(c){if(c.indexOf(id)>-1&&(!best||c.length>best.length))best=c});return best||[id]}
function renderTeam(){
  saveJournal();
  var tc=document.getElementById('team-count');if(tc)tc.textContent=team.length+'/6';
  var box=document.getElementById('team-slots');if(!box)return;var html='';
  for(var i=0;i<6;i++){var id=team[i];
    if(id){var tp=heroById(id);var ps=statOf(tp,'PS');var power=tp.stats.reduce(function(a,x){return a+x[1]},0);
      /* Hueco ocupado: sin icono de Poké Ball; la imagen del
         Pokémon preside la tarjeta y sus PS van al completo,
         como en la pantalla de equipo de los juegos. */
      html+='<button type="button" class="team-slot full'+(id===justCaughtId?' just-caught':'')+'" data-team-id="'+id+'" style="--tc:'+typeMeta(tp.types[0]).c+'" aria-label="Volar hasta '+tp.name+'"><span class="team-main"><img class="team-art team-sprite" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-vii/ultra-sun-ultra-moon/'+id+'.gif" alt="'+tp.name+'" draggable="false" onerror="this.onerror=null;this.src=\'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'+id+'.png\'"/><span><span class="team-name">'+tp.name+'</span><span class="team-meta">N.º '+pad(id)+' · '+tp.types.join(' / ')+' · Poder '+power+'</span></span></span><span class="hp-row">PS<span class="hp-track"><span class="hp-fill" style="display:block;width:100%"></span></span>'+ps+'/'+ps+'</span></button>'}
    else html+='<div class="team-slot empty">'+ico(['ball','great','ultra','master','premier','luxury'][i])+'<span>Hueco '+(i+1)+'</span><small>Vacío</small></div>'}
  box.innerHTML=html;
  var btns=box.querySelectorAll('[data-team-id]');
  for(var b=0;b<btns.length;b++)btns[b].addEventListener('click',function(){closeDrawers();flyToPokemon(+this.getAttribute('data-team-id'))});
}
var detailEl=document.getElementById('detail'), toast=document.getElementById('toast');
var reducedM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function showToast(m){toast.textContent=m;toast.classList.add('show');setTimeout(function(){toast.classList.remove('show')},1900)}
function pad(n){return String(n).padStart(3,'0')}
function filteredItems(){return DATA.filter(function(p){var okF=filter==="all"||p.types.indexOf(filter)>-1;var okQ=!query||p.name.toLowerCase().indexOf(query)>-1||pad(p.id).indexOf(query)>-1;var okX=!extraFilter||(extraFilter==='unseen'?!visited[p.id]:team.indexOf(p.id)>-1);return okF&&okQ&&okX})}
function selPoke(){return DATA.find(function(x){return x.id===selected})||DATA[0]}
function cycle(dir){var items=filteredItems();if(!items.length)return;var i=items.findIndex(function(p){return p.id===selected});if(i<0)i=0;var nid=items[(i+dir+items.length)%items.length].id;
  if(habitatOpen){selected=nid;hasSel=true;shinyOn=false;visited[nid]=true;swapDir=dir;habEnterFx=true;renderSelectors();renderHabitat();renderFieldLog(true)}
  else selectPokemon(nid)}
function selectPokemon(id){
  selected=id;hasSel=true;visited[id]=true;
  if(isMobileMap()&&mapScale<homeScale()*0.85){mapScale=homeScale();atFit=false;atHome=false}
  renderSelectors();layoutMapa(true);renderFieldLog(true);showReticle('selected');
}
/* ===== VUELO 2D → HÁBITAT 3D ===== */
var habitatOpen=false, camAnim=null, habEnterFx=false, swapDir=0, closeTimer=null, deckTab='resumen';
function easeIO(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function tweenCam(toScale,toX,toY,dur,done){
  atFit=false;atHome=false;
  if(camAnim)cancelAnimationFrame(camAnim);
  var vp=document.getElementById('map-viewport');if(!vp){if(done)done();return}
  /* El destino del vuelo respeta los límites del mundo extendido:
     ni durante el vuelo ni al aterrizar se revela vacío. */
  var clamped=clampOffFor(vp,toScale,toX,toY);toX=clamped[0];toY=clamped[1];
  var fromS=mapScale,fromX=mapOff.x,fromY=mapOff.y,t0=performance.now();
  if(reducedM||dur<=0){mapScale=toScale;mapOff.x=toX;mapOff.y=toY;clampMapOff(vp);applyTransform(false);updateZoomLabel();if(done)done();return}
  function step(now){
    var t=Math.min(1,(now-t0)/dur),e=easeIO(t);
    mapScale=fromS+(toScale-fromS)*e;mapOff.x=fromX+(toX-fromX)*e;mapOff.y=fromY+(toY-fromY)*e;
    clampMapOff(vp);
    applyTransform(false);updateZoomLabel();
    if(t<1)camAnim=requestAnimationFrame(step);else{camAnim=null;if(done)done()}
  }
  camAnim=requestAnimationFrame(step);
}
function flyToPokemon(id,opts){
  /* Hábitat 3D en camino durante el vuelo: este runtime va en
     IIFE y las llamadas internas no pasan por los wrappers de
     window de la isla Astro; sin este puente el modelo nunca
     cargaba al entrar desde el mapa. */
  if(window.__ensureHabitat)window.__ensureHabitat().catch(function(){});
  clearZoneFocus();
  selected=id;hasSel=true;if(!(opts&&opts.preserveShiny))shinyOn=false;visited[id]=true;
  renderSelectors();renderFieldLog(true);
  var vp=document.getElementById('map-viewport');if(!vp)return;
  var h=POS[id];retWorld=h.slice();placeReticle();layoutLockOnly();showReticle('selected');
  var cr=document.getElementById('coord-readout');if(cr)cr.textContent=hasSel?('X '+String(h[0]).padStart(4,'0')+' · Y '+String(h[1]).padStart(4,'0')):'Kanto · 151';
  showToast('Volando hacia '+NAMES151[id-1]+' · '+biomeOf(id));
  sonarPulse();
  vp.classList.add('flying');
  /* La ficha se presenta entera: el marco del mapa se centra en
     pantalla durante el vuelo, sin quedar cortado por arriba. */
  var frame=vp.closest('.map-frame');
  if(frame&&frame.scrollIntoView)frame.scrollIntoView({behavior:reducedM?'auto':'smooth',block:'center'});
  tweenCam(1.04,vp.clientWidth/2-h[0]*1.04,vp.clientHeight/2-h[1]*1.04,1150,function(){openHabitat()});
}
function flyToPlace(x,y,label){
  closeHabitat(true);hasSel=false;hideReticle();
  var vp=document.getElementById('map-viewport');if(!vp)return;
  retWorld=[x,y];placeReticle();
  showToast('Volando a '+label);
  tweenCam(0.8,vp.clientWidth/2-x*0.8,vp.clientHeight/2-y*0.8,1000,null);
}
function openHabitat(){
  /* Si el hábitat 3D aún no llegó (entrada directa sin vuelo),
     cargarlo y re-renderizar la ficha al llegar: setPokemon
     pone el modelo. Nunca pedestal vacío para siempre. */
  if(!window.HabStage&&window.__ensureHabitat){
    window.__ensureHabitat().then(function(){if(habitatOpen)renderHabitat()}).catch(function(){});
  }
  if(closeTimer){clearTimeout(closeTimer);closeTimer=null}
  habitatOpen=true;document.body.classList.add('hab-open');habEnterFx=true;deckTab='resumen';sheetIx=0;
  var hv0=document.getElementById('habitat-view');if(hv0)hv0.style.removeProperty('--sheet-h');document.body.style.removeProperty('--sheet-h');
  var vp=document.getElementById('map-viewport');if(vp){vp.classList.add('hab-open');vp.classList.remove('flying')}
  var hv=document.getElementById('habitat-view');if(!hv)return;
  hv.classList.remove('closing');
  /* La ficha se desoculta ANTES de renderizar (sigue a opacidad 0
     hasta .open): layoutStage/sizeSprite miden el hueco real y el
     sprite nace ya centrado en su eje. Antes se renderizaba con
     hv.hidden, la medida daba 0, el sprite se pintaba a la
     derecha del centro con su CSS por defecto y al cargar el GIF
     saltaba al centro: ese era el parpadeo. */
  hv.hidden=false;
  renderHabitat();
  requestAnimationFrame(function(){hv.classList.add('open');hv.classList.add('entering');setTimeout(function(){hv.classList.remove('entering')},1650)});
  if(window.innerWidth<=820&&vp){var fr=vp.closest('.map-frame');if(fr&&fr.scrollIntoView)setTimeout(function(){fr.scrollIntoView({behavior:reducedM?'auto':'smooth',block:'start'})},60)}
  var b=document.getElementById('hab-back');if(b)setTimeout(function(){b.focus({preventScroll:true})},420);
}
function clearSelection(){
  hasSel=false;hideReticle();
  var pins=document.querySelectorAll('.map-pin.on');for(var i=0;i<pins.length;i++)pins[i].classList.remove('on');
  var biome=document.getElementById('map-biome');if(biome)biome.innerHTML='<span>Bioma fijado</span><b>Sin selección</b>';
  var pos=document.getElementById('console-pos');if(pos)pos.textContent='Sin selección · Mapa completo';
}
function closeHabitat(instant){
  var wasOpen=habitatOpen;
  habitatOpen=false;document.body.classList.remove('hab-open');
  if(wasOpen)clearSelection();
  var vp=document.getElementById('map-viewport');if(vp)vp.classList.remove('hab-open');
  var hv=document.getElementById('habitat-view');if(!hv)return;
  hv.classList.remove('open');
  setTimeout(function(){if(!habitatOpen)hv.hidden=true},instant?60:380);
}
function backToMap(){
  var hv=document.getElementById('habitat-view');
  var mob=isMobileMap();
  showToast(mob?'De vuelta en Kanto · elige otra especie':'Mapa completo · selección liberada, elige otra especie');
  if(habitatOpen&&hv&&!reducedM){
    /* Salida coreografiada: la especie se desmaterializa y el panel sale
       antes de que la cámara inicie el vuelo de vuelta al mapa completo. */
    hv.classList.remove('entering');hv.classList.add('closing');
    closeTimer=setTimeout(function(){closeTimer=null;hv.classList.remove('closing');closeHabitat(false);if(mob)homeMap(true);else fitMap()},860);
  }else{closeHabitat(false);if(mob)homeMap(true);else fitMap()}
}
/* ===== FICHA A FONDO: análisis de campo con datos reales =====
   Tabla de tipos oficial (Gen VI+): solo se anotan los multiplicadores
   distintos de ×1 de cada tipo atacante contra cada tipo defensor. Con ella
   se calcula, para los tipos de la especie, ante qué tipos es débil, cuáles
   resiste y a cuáles es inmune. La media de Kanto se calcula de las propias
   151 fichas de DATA, no es un número inventado. */
var TYPE_CHART={"Normal":{"Roca":0.5,"Fantasma":0,"Acero":0.5},"Fuego":{"Fuego":0.5,"Agua":0.5,"Planta":2,"Hielo":2,"Bicho":2,"Roca":0.5,"Dragón":0.5,"Acero":2},"Agua":{"Fuego":2,"Agua":0.5,"Planta":0.5,"Tierra":2,"Roca":2,"Dragón":0.5},"Eléctrico":{"Agua":2,"Eléctrico":0.5,"Planta":0.5,"Tierra":0,"Volador":2,"Dragón":0.5},"Planta":{"Fuego":0.5,"Agua":2,"Planta":0.5,"Veneno":0.5,"Tierra":2,"Volador":0.5,"Bicho":0.5,"Roca":2,"Dragón":0.5,"Acero":0.5},"Hielo":{"Fuego":0.5,"Agua":0.5,"Planta":2,"Hielo":0.5,"Tierra":2,"Volador":2,"Dragón":2,"Acero":0.5},"Lucha":{"Normal":2,"Hielo":2,"Veneno":0.5,"Volador":0.5,"Psíquico":0.5,"Bicho":0.5,"Roca":2,"Fantasma":0,"Siniestro":2,"Acero":2,"Hada":0.5},"Veneno":{"Planta":2,"Veneno":0.5,"Tierra":0.5,"Roca":0.5,"Fantasma":0.5,"Acero":0,"Hada":2},"Tierra":{"Fuego":2,"Eléctrico":2,"Planta":0.5,"Veneno":2,"Volador":0,"Bicho":0.5,"Roca":2,"Acero":2},"Volador":{"Eléctrico":0.5,"Planta":2,"Lucha":2,"Bicho":2,"Roca":0.5,"Acero":0.5},"Psíquico":{"Lucha":2,"Veneno":2,"Psíquico":0.5,"Siniestro":0,"Acero":0.5},"Bicho":{"Fuego":0.5,"Planta":2,"Lucha":0.5,"Veneno":0.5,"Volador":0.5,"Psíquico":2,"Fantasma":0.5,"Siniestro":2,"Acero":0.5,"Hada":0.5},"Roca":{"Fuego":2,"Hielo":2,"Lucha":0.5,"Tierra":0.5,"Volador":2,"Bicho":2,"Acero":0.5},"Fantasma":{"Normal":0,"Psíquico":2,"Fantasma":2,"Siniestro":0.5},"Dragón":{"Dragón":2,"Acero":0.5,"Hada":0},"Siniestro":{"Lucha":0.5,"Psíquico":2,"Fantasma":2,"Siniestro":0.5,"Hada":0.5},"Acero":{"Hielo":2,"Roca":2,"Fuego":0.5,"Agua":0.5,"Eléctrico":0.5,"Acero":0.5,"Hada":2},"Hada":{"Fuego":0.5,"Lucha":2,"Veneno":0.5,"Dragón":2,"Siniestro":2,"Acero":0.5}};
function defGroups(types){
  var weak=[],res=[],imm=[];
  Object.keys(TYPE_META).forEach(function(a){
    var m=1,row=TYPE_CHART[a]||{};
    types.forEach(function(d){if(row[d]!=null)m*=row[d]});
    if(m===0)imm.push([a,m]);else if(m>1)weak.push([a,m]);else if(m<1)res.push([a,m]);
  });
  weak.sort(function(x,y){return y[1]-x[1]});res.sort(function(x,y){return x[1]-y[1]});
  return {weak:weak,res:res,imm:imm};
}
var DEX_AVG=(function(){var t=0;DATA.forEach(function(p){t+=p.stats.reduce(function(a,s){return a+s[1]},0)});return Math.round(t/DATA.length)})();
function radarSVG(p,tm){
  var labels=['PS','ATQ','DEF','AtE','DeE','VEL'];
  var vals=p.stats.map(function(s){return s[1]});
  var maxV=160;vals.forEach(function(v){if(v>maxV)maxV=v});
  var cx=90,cy=82,R=56;
  function pt(i,f){var a=-Math.PI/2+i*Math.PI/3;return[cx+Math.cos(a)*R*f,cy+Math.sin(a)*R*f]}
  function pts(f){var o=[];for(var i=0;i<6;i++){var q=pt(i,f);o.push(q[0].toFixed(1)+','+q[1].toFixed(1))}return o.join(' ')}
  var s='<svg viewBox="0 0 180 164" role="img" aria-label="Radar de estadísticas de '+p.name+'">';
  [0.25,0.5,0.75,1].forEach(function(f){s+='<polygon points="'+pts(f)+'" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="1"/>'});
  for(var i=0;i<6;i++){var e=pt(i,1);s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+e[0].toFixed(1)+'" y2="'+e[1].toFixed(1)+'" stroke="rgba(255,255,255,.10)"/>'}
  var poly=vals.map(function(v,i){var q=pt(i,Math.min(1,v/maxV));return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' ');
  s+='<polygon class="radar-poly" points="'+poly+'" fill="'+tm.c+'38" stroke="'+tm.c+'" stroke-width="2" stroke-linejoin="round"/>';
  vals.forEach(function(v,i){var q=pt(i,Math.min(1,v/maxV));s+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="2.6" fill="'+tm.c+'"/>'});
  for(var j=0;j<6;j++){var lp=pt(j,1.24);s+='<text x="'+lp[0].toFixed(1)+'" y="'+(lp[1]+3).toFixed(1)+'" fill="rgba(242,247,234,.78)" font-size="8.5" font-weight="700" text-anchor="middle" font-family="IBM Plex Mono,monospace">'+labels[j]+'</text>'}
  return s+'</svg>';
}
function analysisHTML(p,tm,total){
  var best=p.stats[0],worst=p.stats[0];
  p.stats.forEach(function(s){if(s[1]>best[1])best=s;if(s[1]<worst[1])worst=s});
  var g=defGroups(p.types);
  function badges(list){return list.map(function(e){var m=typeMeta(e[0]);var mult=e[1]===0.5?'×½':(e[1]===0.25?'×¼':('×'+e[1]));return '<span class="eff-badge" style="background:'+m.c+';color:'+m.ink+'">'+typeIco(e[0])+e[0]+' <i>'+mult+'</i></span>'}).join('')}
  var rows='';
  if(g.weak.length)rows+='<div class="eff-row"><span class="eff-k">Débil ante</span>'+badges(g.weak)+'</div>';
  if(g.res.length)rows+='<div class="eff-row"><span class="eff-k">Resiste</span>'+badges(g.res)+'</div>';
  if(g.imm.length)rows+='<div class="eff-row"><span class="eff-k">Inmune a</span>'+badges(g.imm)+'</div>';
  return '<span class="a-label">Huella de combate · Análisis de campo</span><div class="analysis-flex">'+radarSVG(p,tm)+'<div class="a-side"><div>Su mejor arma: <b>'+best[0]+' · '+best[1]+'</b></div><div>Su punto débil: <b>'+worst[0]+' · '+worst[1]+'</b></div><div>Total: <b>'+total+'</b> · Media de Kanto: <b>'+DEX_AVG+'</b></div><div>'+(total>=DEX_AVG?'Por encima de la media de la región.':'Por debajo de la media de la región.')+'</div></div></div>'+rows;
}
/* Medias por estadística calculadas de las propias 151 fichas: cada barra
   de Combate se lee contra la media real de Kanto en esa misma stat. */
var AVG_STATS=(function(){var acc=[0,0,0,0,0,0];DATA.forEach(function(p){p.stats.forEach(function(s,i){acc[i]+=s[1]})});return acc.map(function(v){return Math.round(v/DATA.length)})})();
function statOf(p,name){for(var i=0;i<p.stats.length;i++)if(p.stats[i][0]===name)return p.stats[i][1];return 0}
function combatRole(p){
  var ps=statOf(p,'PS'),at=statOf(p,'Ataque'),df=statOf(p,'Defensa'),ae=statOf(p,'At. Esp.'),de=statOf(p,'Def. Esp.'),ve=statOf(p,'Velocidad');
  if(ve>=100&&(at>=90||ae>=90))return 'Depredador veloz';
  if(df>=90&&de>=90)return 'Muralla viviente';
  if(ps>=100&&(df>=70||de>=70))return 'Tanque de asalto';
  if(ae>=at+18)return 'Cañón especial';
  if(at>=ae+18)return 'Golpeador físico';
  if(ve>=95)return 'Sombra escurridiza';
  if(ps>=90)return 'Reserva inagotable';
  return 'Perfil equilibrado';
}
function fmtMult(m){return m===0.5?'×½':(m===0.25?'×¼':(m===4?'×4':(m===2?'×2':('×'+m))))}
var trainerChoice='ash';
var TRAINERS={
  ash:{name:'Ash Ketchum',src:'/scene/trainers/ash.png',bbox:[24/80,13/80,53/80,77/80]},
  misty:{name:'Misty',src:'/scene/trainers/misty.png',bbox:[14/80,5/80,65/80,77/80]}
};
function trainerFigureHTML(trainerH){
  var t=TRAINERS[trainerChoice]||TRAINERS.ash;
  var imgH=Math.round(trainerH/(t.bbox[3]-t.bbox[1]));
  var dy=Math.round(imgH*(1-t.bbox[3]));
  return '<figure class="scale-fig trainer" style="height:'+trainerH+'px"><img src="'+t.src+'" alt="'+t.name+', sprite oficial de entrenador Pokémon" draggable="false" style="height:'+imgH+'px;transform:translateY('+dy+'px)"/></figure>';
}
function normalizeScaleCard(root){
  if(!root)return;
  var img=root.querySelector('.scale-fig.poke img');if(!img)return;
  var visual=+img.getAttribute('data-visual-height')||120;
  function apply(){
    if(!img.naturalWidth||!img.naturalHeight)return;
    try{
      var c=document.createElement('canvas'),max=256;
      var sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
      c.width=Math.max(1,Math.round(img.naturalWidth*sc));c.height=Math.max(1,Math.round(img.naturalHeight*sc));
      var ctx=c.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height);
      var data=ctx.getImageData(0,0,c.width,c.height).data;
      var minX=c.width,minY=c.height,maxX=-1,maxY=-1;
      for(var y=0;y<c.height;y++)for(var x=0;x<c.width;x++){
        if(data[(y*c.width+x)*4+3]>16){if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y}
      }
      if(maxX<0)return;
      var bw=(maxX-minX+1)/c.width,bh=(maxY-minY+1)/c.height;
      var contentW=img.naturalWidth*bw,contentH=img.naturalHeight*bh;
      var scale=Math.min(visual/contentH,168/contentW);
      var dispW=img.naturalWidth*scale,dispH=img.naturalHeight*scale;
      var dx=-(((minX+maxX+1)/2/c.width)-.5)*dispW;
      var dy=(1-(maxY+1)/c.height)*dispH;
      img.style.width=Math.round(dispW)+'px';img.style.height=Math.round(dispH)+'px';
      img.style.transform='translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)';
    }catch(e){}
  }
  if(img.complete&&img.naturalWidth)apply();else img.addEventListener('load',apply,{once:true});
}
function resumenHTML(p,z,tm,total,rarity){
  var parts=p.meta.split('·').map(function(s){return s.trim()});
  var h=parseFloat((parts[0]||'0').replace(',','.'))||0, w=parseFloat((parts[1]||'0').replace(',','.'))||0;
  var lit=rarity==='Legendario'?3:(rarity==='Raro'?2:1);
  var segs='';for(var i=0;i<3;i++)segs+='<i class="'+(i<lit?'lit':'')+'"></i>';
  var scenes=p.types.length>1
    ? '<div class="res-card res-scenes"><span class="panel-label">Su mundo, dos caras · toca y mira el fondo</span><div class="scene-row">'+p.types.map(function(t,ix){var m=typeMeta(t);return '<button type="button" class="scene-chip'+(ix===0?' on':'')+'" data-scene="'+t+'" style="--sc:'+m.c+'" aria-label="Ver el fondo de su tipo '+t+'">'+typeIco(t)+(ix===0?'Mundo principal':'Mundo secundario')+'</button>'}).join('')+'</div></div>'
    : '';
  /* Comparativa a escala real: entrenador de 1,7 m y 70 kg y el
     Pokémon sobre la misma línea de suelo, con la misma escala
     para los dos. Un Mew llega a la rodilla; un Onix deja al
     entrenador como una miniatura. La altura visual del render
     se corrige por el margen transparente de su lienzo. */
  var stageH=150, maxM=Math.max(h,1.7)*1.14, ppm=stageH/maxM;
  var trainerH=Math.round(1.7*ppm), pokeVisual=Math.max(14,Math.round(h*ppm));
  var pokeBox=pokeVisual;
  var hRatio=(h/1.7), wRatio=(w/70);
  function fmtR(r){return r>=10?Math.round(r):String(Math.round(r*100)/100).replace('.',',')}
  var members=zoneMembers(zoneKeyOf(p.id)).length;
  var trainerName=(TRAINERS[trainerChoice]||TRAINERS.ash).name;
  var scaleCard='<div class="res-card res-scale"><span class="panel-label">Tamaño junto a un entrenador · escala real</span>'
    +'<div class="trainer-switch" role="group" aria-label="Entrenador de referencia">'
    +'<button type="button" data-trainer="ash" class="'+(trainerChoice==='ash'?'on':'')+'" aria-pressed="'+(trainerChoice==='ash')+'">Ash Ketchum</button>'
    +'<button type="button" data-trainer="misty" class="'+(trainerChoice==='misty'?'on':'')+'" aria-pressed="'+(trainerChoice==='misty')+'">Misty</button></div>'
    +'<div class="scale-stage" role="img" aria-label="'+p.name+' mide '+parts[0]+' y pesa '+parts[1]+'; '+trainerName+' marca la referencia de 1,7 metros y 70 kilos">'
    +'<span class="scale-headline" style="bottom:'+(trainerH+24)+'px"></span>'
    +trainerFigureHTML(trainerH)
    +'<figure class="scale-fig poke"><img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/'+p.id+'.png" alt="" draggable="false" data-visual-height="'+pokeVisual+'" style="height:'+pokeBox+'px" onerror="this.onerror=null;this.src=\''+p.img+'\';this.style.height=\''+pokeVisual+'px\'"/></figure>'
    +'<span class="scale-ground"></span></div>'
    +'<div class="scale-labels"><span><b>'+trainerName+'</b>1,7 m · 70 kg</span>'
    +'<span class="scale-vs">'+fmtR(hRatio)+'× su altura<br>'+fmtR(wRatio)+'× su peso</span>'
    +'<span class="scale-poke-label"><b>'+p.name+'</b>'+parts[0]+' · '+parts[1]+'</span></div></div>';
  return '<div class="res-entry"><span class="panel-label">Entrada de la Pokédex</span><p>'+p.desc+'</p></div>'
  +'<div class="res-grid"><button type="button" class="res-card res-place-btn" data-zone="'+zoneKeyOf(p.id)+'" aria-label="Ir a '+z.n+' en el mapa y ver las '+members+' especies que viven allí">'
  +'<span class="panel-label">Dónde vive · toca para ir al mapa</span>'
  +'<span class="res-place-row"><span class="res-place">'+ico('pin')+z.n+'</span><span class="res-go">Ver la zona ›</span></span>'
  +'<span class="res-zone-meta"><span class="res-rarity">'+segs+'<b>'+rarity+'</b></span><span class="res-members">'+members+' especies viven aquí</span></span></button>'
  +scaleCard+'</div>'
  +scenes;
}
function combatHTML(p,tm,total){
  var best=p.stats[0];
  p.stats.forEach(function(s){if(s[1]>best[1])best=s});
  var dTot=total-DEX_AVG;
  var bars=p.stats.map(function(s,i){var pct=Math.min(100,Math.round(s[1]/160*100));var avgPct=Math.min(100,Math.round(AVG_STATS[i]/160*100));var d=s[1]-AVG_STATS[i];var isBest=s[0]===best[0]&&s[1]===best[1];
    return '<div class="statbar-row'+(isBest?' best':'')+'"><span>'+s[0].toUpperCase()+(isBest?' ★':'')+'</span><b>'+s[1]+'</b><div class="track"><div class="fill hab-fill" data-w="'+pct+'" style="width:0;transition:width 700ms cubic-bezier(.22,1,.36,1)"></div><i class="avg-tick" style="left:'+avgPct+'%"></i></div><span class="s-delta '+(d>=0?'up':'dn')+'">'+(d>=0?'+':'')+d+'</span></div>'}).join('');
  var mvs=MOVESETS[p.id]||[];
  var movesHtml='<div class="moves-block"><div class="moves-head"><span class="panel-label">Sus ataques</span><span class="moves-hint">Toca uno y lo ejecuta</span></div>'
  +'<div class="moves-grid count-'+mvs.length+'">'
  +mvs.map(function(mv,i){var mm=typeMeta(mv[1]);var pp=ppLeft(p,i,mv);
    var longest=mv[0].split(' ').reduce(function(a,w){return Math.max(a,w.length)},0);
    var nameCls=longest>=13?' mv-xlong':(longest>=10?' mv-long':'');
    return '<button type="button" class="move-btn" data-move="'+i+'" style="--mc:'+mm.c+';--mc-ink:'+mm.ink+'"'+(pp<=0?' disabled':'')
    +' aria-label="Ejecutar '+mv[0]+', tipo '+mv[1]+', '+mv[5].toLowerCase()+(mv[2]?', potencia '+mv[2]:'')+(mv[3]?', precisión '+mv[3]:'')+', PP '+pp+' de '+mv[4]+'">'
    +'<span class="mv-top"><b class="mv-name-txt'+nameCls+'">'+mv[0]+'</b><span class="mv-cat" aria-hidden="true" title="Categoría: '+mv[5]+'">'+catIcoSvg(mv[5])+'</span></span>'
    +'<span class="mv-meta"><span class="mv-type">'+typeIco(mv[1])+mv[1]+'</span><span>'+(mv[2]?'POT '+mv[2]:'POT —')+'</span><span class="mv-pp'+(pp<=Math.ceil(mv[4]/4)?' low':'')+'">PP '+pp+'/'+mv[4]+'</span></span></button>'}).join('')
  +'</div></div>';
  return '<div class="combat-head"><span class="role-badge">'+combatRole(p)+'</span><span class="delta-chip '+(dTot>=0?'up':'dn')+'">'+(dTot>=0?'▲ +':'▼ ')+dTot+' vs Kanto</span><span class="combat-total"><b>'+total+'</b><span>Poder total</span></span></div>'
  +'<div class="combat-body">'+radarSVG(p,tm)+'<div class="combat-bars">'+bars+'</div></div>'
  +movesHtml
  +'<div class="combat-legend"><span class="cat-key">'+catIcoSvg('Físico')+'<span><b>Físico</b> golpe directo</span></span>'
  +'<span class="cat-key">'+catIcoSvg('Especial')+'<span><b>Especial</b> energía a distancia</span></span>'
  +'<span class="cat-key">'+catIcoSvg('Estado')+'<span><b>Estado</b> efecto, sin daño directo</span></span>'
  +'<span><i></i>media de Kanto · ★ mejor arma</span></div>';
}
function defenseHTML(p){
  var g=defGroups(p.types);
  var neutral=18-g.weak.length-g.res.length-g.imm.length;
  var maxWeak=g.weak.length?g.weak[0][1]:0;
  function badges(list,isWeak){return list.map(function(e){var m=typeMeta(e[0]);var mx=isWeak&&e[1]===maxWeak&&maxWeak>=2?' max':'';return '<span class="eff-badge'+mx+'" style="background:'+m.c+';color:'+m.ink+'">'+typeIco(e[0])+e[0]+' <i>'+fmtMult(e[1])+'</i></span>'}).join('')||'<span class="def-none">Ninguno</span>'}
  function group(title,hint,list,cls){return '<div class="def-group '+(cls||'')+'"><div class="def-group-head"><b>'+title+'</b><span>'+hint+'</span></div><div class="eff-row" style="margin-top:0">'+badges(list,cls==='wide')+'</div></div>'}
  var pW=g.weak.length/18*100, pR=pW+g.res.length/18*100, pI=pR+g.imm.length/18*100;
  var barBg='linear-gradient(90deg,#F87171 0 '+pW+'%,#4ADE80 '+pW+'% '+pR+'%,#A78BFA '+pR+'% '+pI+'%,rgba(255,255,255,.16) '+pI+'% 100%)';
  function plural(n,one,many){return n===1?one:many}
  return '<div class="def-bar" role="img" style="background:'+barBg+'" aria-label="Perfil defensivo: '+g.weak.length+' '+plural(g.weak.length,'debilidad','debilidades')+', '+g.res.length+' '+plural(g.res.length,'resistencia','resistencias')+', '+g.imm.length+' '+plural(g.imm.length,'inmunidad','inmunidades')+' y '+neutral+' tipos neutros de 18"></div>'
  +'<div class="def-summary"><span class="def-count"><b>'+g.weak.length+'</b> '+plural(g.weak.length,'debilidad','debilidades')+'</span><span class="def-count"><b>'+g.res.length+'</b> '+plural(g.res.length,'resistencia','resistencias')+'</span><span class="def-count"><b>'+g.imm.length+'</b> '+plural(g.imm.length,'inmunidad','inmunidades')+'</span><span class="def-count"><b>'+neutral+'</b> neutros</span></div>'
  +'<div class="def-groups">'
  +group('Débil ante','daño extra · el borde marca lo peor',g.weak,'wide')
  +group('Resiste','mitad o menos',g.res,'')
  +(g.imm.length?group('Inmune a','daño cero',g.imm,''):group('Inmune a','daño cero',g.imm,''))
  +'</div>';
}
function evoCardHTML(p,cid,stage,extraCls){
  var cp=heroById(cid);
  var power=cp.stats.reduce(function(a,s){return a+s[1]},0);
  var cur=cid===p.id;
  return '<button type="button" class="evo-card'+(cur?' cur':'')+(extraCls?' '+extraCls:'')+'" data-evo="'+cid+'" aria-label="Ver la ficha de '+cp.name+'">'
  +(cur?'<span class="evo-here">Estás aquí</span>':'')
  +'<img class="evo-sprite" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-vii/ultra-sun-ultra-moon/'+(shinyOn?'shiny/':'')+cid+'.gif" alt="" draggable="false" onerror="this.onerror=null;this.src=\'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'+cid+'.png\'"/>'
  +'<b>'+cp.name+'</b><small>'+(cur?stage:'N.º '+pad(cid)+' · '+stage)+'</small>'
  +'<span class="evo-power">Poder <b>'+power+'</b></span></button>';
}
function evoHTML(p,chain){
  var isEeveeChain=chain.indexOf(133)>-1;
  var idx=chain.indexOf(p.id), note='', flow='';
  if(isEeveeChain){
    flow='<div class="evo-branch">'+evoCardHTML(p,chain[0],'La base','evo-base')+'<span class="evo-stem" aria-hidden="true"></span><div class="evo-fork">'
      +chain.slice(1).map(function(cid){return evoCardHTML(p,cid,'Rama','')}).join('')+'</div></div>';
    note=idx===0?'Una encrucijada: desde aquí salen tres caminos distintos, y cada uno es una especie completa, no un paso intermedio.':'Uno de los tres caminos de Eevee: una rama completa en sí misma, no un paso hacia las otras.';
  }else{
    var cards=chain.map(function(cid,ci){
      var stage=ci===0?'Forma base':(ci===chain.length-1?'Forma final':'Fase '+ci);
      var sep=ci===0?'':'<span class="evo-link" aria-hidden="true">'+ico('arrowR')+'</span>';
      return sep+evoCardHTML(p,cid,stage,'');
    }).join('');
    flow='<div class="evo-flow count-'+chain.length+'">'+cards+'</div>';
    if(idx===0)note='Todo empieza aquí: '+(chain.length===2?'una sola evolución le espera':'le esperan '+(chain.length-1)+' evoluciones')+' en su línea. Toca una tarjeta y salta a ella sin salir de la ficha.';
    else if(idx===chain.length-1)note='La forma final de su línea: el final del camino que empezó en '+heroById(chain[0]).name+'.';
    else note='En mitad del camino: viene de '+heroById(chain[idx-1]).name+' y aún le queda crecer hasta '+heroById(chain[chain.length-1]).name+'.';
  }
  return flow+'<div class="evo-note">'+note+'</div>';
}
function playCry(p){
  try{
    if(cryAudio)cryAudio.pause();
    cryAudio=new Audio('https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/'+p.id+'.ogg');
    cryAudio.volume=.55;
    var pr=cryAudio.play();
    if(pr&&pr.catch)pr.catch(function(){showToast('El grito no se pudo reproducir en este navegador')});
    showToast(p.name+' hace oír su grito');
  }catch(err){showToast('El grito no se pudo reproducir')}
}

/* ---------- ATAQUES JUGABLES: anuncio, PP y ejecución en escena ---------- */
var attacking=false, attackToken=0;
function hideBattleBanner(){
  var b=document.getElementById('battle-banner');if(!b||b.hidden)return;
  b.classList.remove('show');b.classList.add('hide');
  setTimeout(function(){b.hidden=true;b.classList.remove('hide')},360);
}
function showBattleBanner(p,mv){
  var b=document.getElementById('battle-banner');if(!b)return;
  var mm=typeMeta(mv[1]);
  b.style.setProperty('--mv-c',mm.c);
  var flavor={'Salpicadura':'…¡Pero no pasó nada!','Transformación':'Su cuerpo se funde con la luz de la escena',
    'Teletransporte':'Desaparece… y reaparece en su sitio','Canto':'Una nana que duerme a quien la oye',
    'Metrónomo':'¡A saber qué saldrá!','Fortaleza':'Su coraza se endurece','Defensa Férrea':'Su piel se vuelve de acero',
    'Ovocuración':'Recupera energía con su huevo','Disparo Demora':'Enreda con un hilo pegajoso',
    'Somnífero':'Esporas que dan mucho sueño'}[mv[0]];
  document.getElementById('battle-banner-main').innerHTML='¡'+p.name+' usó <span class="mv-name">'+mv[0]+'</span>!';
  document.getElementById('battle-banner-sub').textContent=flavor||(mv[1]+' · '+mv[5]+(mv[2]?' · Potencia '+mv[2]:'')+(mv[3]?' · Precisión '+mv[3]:''));
  b.hidden=false;b.classList.remove('hide');b.classList.remove('show');void b.offsetWidth;b.classList.add('show');
}
function useMove(p,idx,btn){
  var mv=(MOVESETS[p.id]||[])[idx];if(!mv||attacking)return;
  var pp=ppLeft(p,idx,mv);
  if(pp<=0){showToast('Sin PP: '+mv[0]+' está agotado');return}
  movePP[p.id+':'+idx]=pp-1;
  attacking=true;var token=++attackToken;
  var hd=document.getElementById('hab-data');
  var btns=hd?hd.querySelectorAll('[data-move]'):[];
  for(var i=0;i<btns.length;i++){btns[i].disabled=true}
  if(btn){btn.classList.add('firing');
    var ppEl=btn.querySelector('.mv-pp');
    if(ppEl){ppEl.textContent='PP '+(pp-1)+'/'+mv[4];ppEl.classList.toggle('low',pp-1<=Math.ceil(mv[4]/4))}}
  showBattleBanner(p,mv);
  var dur=(window.HabStage&&HabStage.attack)?HabStage.attack(p,mv):1500;
  setTimeout(function(){
    if(token!==attackToken)return;
    attacking=false;
    if(btn)btn.classList.remove('firing');
    var hd2=document.getElementById('hab-data');
    var bs=hd2?hd2.querySelectorAll('[data-move]'):[];
    for(var j=0;j<bs.length;j++){var mi=+bs[j].getAttribute('data-move');var m2=(MOVESETS[selected]||[])[mi];
      bs[j].disabled=!(m2&&ppLeft(selPoke(),mi,m2)>0)}
    setTimeout(function(){if(token===attackToken)hideBattleBanner()},650);
  },dur);
}
/* ===== CAPTURA COMO EN LOS JUEGOS =====
   Lanzamiento en arco desde la esquina del entrenador, la bola
   se abre sobre el Pokémon, el haz rojo lo absorbe como
   silueta, la bola cae y se balancea tres veces con el botón
   parpadeando, y al clic final estallan las estrellas y el
   cuadro de diálogo anuncia la captura. Después se muestra
   el equipo automáticamente con el nuevo hueco destacado. */
var captureAudio=null;
function captureTone(f0,f1,dur,gain,delay,type){
  try{
    if(!captureAudio){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;captureAudio=new AC()}
    if(captureAudio.state==='suspended')captureAudio.resume();
    var t=captureAudio.currentTime+(delay||0);
    var o=captureAudio.createOscillator(),g=captureAudio.createGain();
    o.type=type||'sine';o.frequency.setValueAtTime(f0,t);
    o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(gain,t+0.02);
    g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g);g.connect(captureAudio.destination);o.start(t);o.stop(t+dur+0.05);
  }catch(e){}
}
function capturePokemon(p){
  var hv=document.getElementById('habitat-view');
  var fx=document.getElementById('capture-fx');
  var main=document.getElementById('poke-main');
  if(!hv||!fx||capturing)return;
  function finish(){
    capturing=false;
    team.push(p.id);justCaughtId=p.id;
    renderTeam();renderHabitat();
    var drawer=document.querySelector('[data-drawer="team"]');
    if(drawer&&drawer.hidden)toggleDrawer('team');
    showToast('¡'+p.name+' se une a tu equipo ('+team.length+'/6)!');
    setTimeout(function(){justCaughtId=0},2600);
  }
  if(reducedM){finish();return}
  capturing=true;
  var hvR=hv.getBoundingClientRect();
  var hero=(window.HabStage&&HabStage.heroCenter)?HabStage.heroCenter():null;
  var cx=hero?hero.x:hvR.width/2, groundY=hero?hero.groundY:hvR.height*0.82;
  var cy=hero?hero.y:hvR.height*0.46;
  /* El protagonista de la captura es el modelo 3D: se queda en
     escena, se vuelve luz roja y entra en la bola él mismo
     (HabStage.capturePose). El clon 2D solo existe si la ficha
     está en reserva sprite porque el modelo no cargó. */
  var modelShown=!!(window.HabStage&&HabStage.isModelVisible&&HabStage.isModelVisible());
  var clone=document.createElement('img');
  clone.className='capture-clone';clone.alt='';clone.draggable=false;
  var mR=main?main.getBoundingClientRect():null;
  var spriteShown=!modelShown&&main&&main.style.visibility!=='hidden'&&mR&&mR.width>10;
  var cloneW,cloneH,cloneCx,cloneCy;
  if(spriteShown){
    clone.src=main.currentSrc||main.src;
    cloneW=mR.width;cloneH=mR.height;
    cloneCx=mR.left-hvR.left+mR.width/2;cloneCy=mR.top-hvR.top+mR.height/2;
  }else{
    cloneW=cloneH=Math.min(340,hvR.width*0.42);
    cloneCx=cx;cloneCy=groundY-cloneH/2;
    if(!modelShown)clone.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-vii/ultra-sun-ultra-moon/'+(shinyOn?'shiny/':'')+p.id+'.gif';
  }
  clone.style.left=(cloneCx-cloneW/2)+'px';clone.style.top=(cloneCy-cloneH/2)+'px';
  clone.style.width=cloneW+'px';clone.style.height=cloneH+'px';
  var ball=document.createElement('div');
  ball.className='capture-ball';
  ball.innerHTML='<span class="half top"></span><span class="half bottom"></span><span class="band"></span><span class="shine"></span><span class="btn"></span>';
  var shadow=document.createElement('div');
  shadow.className='capture-ground-shadow';
  var beam=document.getElementById('capture-beam');
  var dialog=document.getElementById('capture-dialog');
  if(!modelShown)fx.appendChild(clone);
  fx.appendChild(shadow);fx.appendChild(ball);
  fx.hidden=false;
  requestAnimationFrame(function(){fx.classList.add('on')});
  if(window.HabStage&&HabStage.capture)HabStage.capture(true);
  else if(main)main.style.visibility='hidden';
  function say(txt){if(dialog){dialog.textContent=txt;dialog.classList.add('show')}}
  /* ===== UNA SOLA COREOGRAFÍA, UN SOLO RELOJ =====
     Antes cada fase era una animación WAAPI con fill:forwards
     y al cambiar left/top la transform del fill se sumaba a la
     nueva posición: la bola saltaba fuera de la vista y
     reaparecía en la siguiente fase, y la silueta roja del
     clon quedaba flotando porque su fill pisaba el opacity:0.
     Ahora todo se calcula en un único rAF desde t=0: cada
     fotograma es intencional, la bola está siempre en escena
     y el clon se retira del DOM al terminar la absorción. */
  var startX=Math.max(70,hvR.width*0.10),startY=hvR.height*0.90;
  var hitX=cx,hitY=cy-Math.min(90,hvR.height*0.10);
  var landY=groundY-34; /* centro de la bola apoyada en el claro */
  var T={throw:680,absorb:1330,fall:1880,settle:2400,
         wiggle:[2400,3380,4360],caught:5100,fade:6600,end:7000};
  var WIG=560; /* duración de cada balanceo */
  function clamp01(v){return v<0?0:(v>1?1:v)}
  function easeOut(t){return 1-Math.pow(1-t,3)}
  function easeIn(t){return t*t*t}
  function easeIO(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
  function lerp(a,b,t){return a+(b-a)*t}
  say('¡Poké Ball, ve!');
  captureTone(500,1500,.32,.07,0,'triangle');
  var flags={},stars=[],t0=performance.now();
  function once(key,fn){if(!flags[key]){flags[key]=1;fn()}}
  function frame(now){
    var t=now-t0;
    var bx,by,brot=0,bscale=1,bsx=1,bsy=1;
    /* --- Posición de la bola según la fase --- */
    if(t<T.throw){ /* lanzamiento en arco, girando */
      var k=easeIO(t/T.throw);
      bx=lerp(startX,hitX,k);
      by=lerp(startY,hitY,k)-Math.sin(k*Math.PI)*Math.min(190,hvR.height*0.24);
      brot=k*720;bscale=0.72+0.28*k;
    }else if(t<T.absorb){ /* abierta sobre el Pokémon, absorbiendo */
      var ka=(t-T.throw)/(T.absorb-T.throw);
      bx=hitX;by=hitY+Math.sin(ka*Math.PI)*-6;brot=0;bscale=1;
      once('open',function(){
        ball.classList.add('open');
        captureTone(1400,2400,.22,.09,0,'sine');
        captureTone(900,180,.5,.06,.08,'sawtooth');
      });
      /* Haz rojo: entra, sostiene y se apaga con la absorción */
      if(beam){
        var bw=Math.max(150,cloneW*0.92),bh=Math.max(60,groundY-hitY);
        beam.style.left=(hitX-bw/2)+'px';beam.style.top=(hitY+8)+'px';
        beam.style.width=bw+'px';beam.style.height=bh+'px';
        beam.style.opacity=(ka<0.16?ka/0.16:(ka>0.82?(1-ka)/0.18:0.92)).toFixed(3);
      }
      /* El Pokémon se vuelve luz roja y entra en la bola: el
         modelo 3D en persona, o el clon si va en reserva 2D. */
      var kc=easeIn(clamp01((ka-0.08)/0.84));
      var dx=hitX-cloneCx,dy=hitY-cloneCy;
      var sil=clamp01(ka/0.3);
      if(modelShown&&window.HabStage&&HabStage.capturePose){
        HabStage.capturePose(kc,dx,dy-Math.sin(kc*Math.PI)*26,sil);
      }else{
        clone.style.transform='translate('+(dx*kc).toFixed(1)+'px,'+(dy*kc-Math.sin(kc*Math.PI)*26).toFixed(1)+'px)'
          +' scale('+(1-0.96*kc).toFixed(3)+') rotate('+(kc*26).toFixed(1)+'deg)';
        clone.style.filter='brightness('+(1-sil).toFixed(2)+') sepia('+sil.toFixed(2)+') saturate('+(1+5*sil).toFixed(1)
          +') hue-rotate('+(-48*sil).toFixed(0)+'deg) drop-shadow(0 0 '+(26*sil).toFixed(0)+'px rgba(238,21,21,'+(0.95*sil).toFixed(2)+'))';
        clone.style.opacity=(kc>0.92?Math.max(0,(1-kc)/0.08):1).toFixed(3);
      }
    }else{
      once('absorbed',function(){
        /* Sin residuo: el clon sale del DOM, el modelo ya está
           dentro de la bola y el haz se apaga */
        if(clone.parentNode)clone.remove();
        if(modelShown&&window.HabStage&&HabStage.captureAbsorbed)HabStage.captureAbsorbed();
        if(beam)beam.style.opacity='0';
        ball.classList.remove('open');
        captureTone(220,70,.16,.14,0,'square');
      });
      if(t<T.fall){ /* cae al claro y rebota una vez, con squash */
        var kf=(t-T.absorb)/(T.fall-T.absorb);
        bx=hitX;brot=Math.sin(kf*Math.PI)*-9;
        if(kf<0.62){by=lerp(hitY,landY,easeIn(kf/0.62))}
        else if(kf<0.82){by=lerp(landY,landY-18,easeOut((kf-0.62)/0.2))}
        else{by=lerp(landY-18,landY,easeIn((kf-0.82)/0.18))}
        var sq=(kf>0.56&&kf<0.7)?Math.sin((kf-0.56)/0.14*Math.PI):0;
        bsx=1+0.16*sq;bsy=1-0.18*sq;
        if(kf>=0.62)once('land',function(){captureTone(160,60,.14,.12,0,'sine')});
      }else if(t<T.caught){ /* reposo y tres balanceos, como en los juegos */
        bx=hitX;by=landY;
        var wi=-1;
        for(var i=0;i<3;i++)if(t>=T.wiggle[i]&&t<T.wiggle[i]+WIG)wi=i;
        if(wi>=0){
          var kw=(t-T.wiggle[wi])/WIG,dir=wi%2?1:-1;
          brot=Math.sin(kw*Math.PI*2)*17*dir*(1-kw*0.35);
          by=landY-Math.abs(Math.sin(kw*Math.PI))*4;
          ball.classList.add('blink');
          once('wig'+wi,function(){captureTone(880,880,.09,.06,0,'square')});
          if(kw>0.85)once('wigend'+wi,function(){captureTone(660,660,.08,.05,0,'square')});
        }else{
          ball.classList.remove('blink');
        }
      }else{ /* ¡atrapado!: clic, botón verde y estrellas */
        bx=hitX;by=landY;
        var kca=clamp01((t-T.caught)/520);
        bscale=1+Math.sin(kca*Math.PI)*0.14;
        once('caught',function(){
          ball.classList.remove('blink');
          ball.classList.add('caught');
          captureTone(1568,1568,.14,.09,0,'square');
          captureTone(2093,2093,.2,.09,.13,'square');
          captureTone(2637,2637,.34,.08,.27,'square');
          playCry(p);
          say('¡Ya está! ¡'+p.name+' atrapado!');
          for(var i2=0;i2<16;i2++){
            var st=document.createElement('span');
            st.className='capture-star';
            st.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 1.6l2.7 7.2 7.7.5-5.9 5 1.9 7.5L12 17.5l-6.4 4.3 1.9-7.5-5.9-5 7.7-.5z" fill="currentColor"/></svg>';
            st.style.left=bx+'px';st.style.top=(landY-6)+'px';
            fx.appendChild(st);
            stars.push({el:st,ang:(i2/16)*Math.PI*2+Math.random()*.4,
              dist:96+Math.random()*130,rot:120+Math.random()*180});
          }
        });
        var ks=clamp01((t-T.caught)/1050),ke=easeOut(ks);
        stars.forEach(function(st){
          var sx2=Math.cos(st.ang)*st.dist*ke;
          var sy2=Math.sin(st.ang)*st.dist*0.72*ke-64*ke+92*ks*ks;
          st.el.style.transform='translate('+sx2.toFixed(1)+'px,'+sy2.toFixed(1)+'px)'
            +' scale('+(0.4+0.85*Math.sin(Math.min(1,ks*1.25)*Math.PI)).toFixed(3)+') rotate('+(st.rot*ke).toFixed(0)+'deg)';
          st.el.style.opacity=(ks<0.55?1:Math.max(0,1-(ks-0.55)/0.45)).toFixed(3);
        });
      }
    }
    ball.style.left=bx+'px';ball.style.top=by+'px';
    ball.style.transform='rotate('+brot.toFixed(1)+'deg) scale('+(bscale*bsx).toFixed(3)+','+(bscale*bsy).toFixed(3)+')';
    /* Sombra en el suelo: sigue a la bola y se encoge con la altura */
    var hgt=clamp01((landY-by)/Math.max(1,landY-hitY+120));
    shadow.style.left=bx+'px';shadow.style.top=(groundY+4)+'px';
    shadow.style.transform='scale('+(1-hgt*0.55).toFixed(3)+')';
    shadow.style.opacity=(0.85-hgt*0.5).toFixed(3);
    if(t>=T.fade){
      once('fade',function(){
        fx.classList.remove('on');
        if(dialog)dialog.classList.remove('show');
      });
      var ko=clamp01((t-T.fade)/(T.end-T.fade));
      ball.style.opacity=(1-ko).toFixed(3);
      shadow.style.opacity=((0.85)*(1-ko)).toFixed(3);
    }
    if(t<T.end){requestAnimationFrame(frame);return}
    /* Fin: limpieza total y el equipo se muestra automáticamente */
    fx.hidden=true;
    var junk=fx.querySelectorAll('.capture-clone,.capture-ball,.capture-star,.capture-ground-shadow');
    for(var j=0;j<junk.length;j++)junk[j].remove();
    if(beam)beam.style.opacity='0';
    if(window.HabStage&&HabStage.capture)HabStage.capture(false);
    else if(main)main.style.visibility='visible';
    finish();
  }
  requestAnimationFrame(frame);
}
function renderHabitat(){
  var p=selPoke(),z=zoneOf(p.id),tm=typeMeta(p.types[0]),dirIn=swapDir;
  attackToken++;attacking=false;hideBattleBanner();
  var hvEl=document.getElementById('habitat-view');if(hvEl){hvEl.style.setProperty('--beam-c',tm.c);hvEl.style.setProperty('--flash-c',tm.c);hvEl.style.setProperty('--type-color',tm.c);
    hvEl.classList.remove('swap-next','swap-prev');if(dirIn&&habitatOpen){void hvEl.offsetWidth;hvEl.classList.add(dirIn>0?'swap-next':'swap-prev')}}
  var total=p.stats.reduce(function(a,s){return a+s[1]},0);
  var rarity=([144,145,146,150,151].indexOf(p.id)>-1)?'Legendario':(total>=500?'Raro':'Común');
  var bg=document.getElementById('hab-bg');if(bg)bg.src=envFor(p);
  /* El número de la Pokédex vive SOLO aquí, monumental sobre el
     sprite: ya no se repite en la tarjeta de identidad. */
  var ghost=document.getElementById('hab-ghost');if(ghost){ghost.innerHTML='<small>N.º</small>'+pad(p.id);ghost.setAttribute('aria-label','Número '+pad(p.id)+' de la Pokédex')}
  var stage=document.getElementById('hab-stage');if(stage)stage.setAttribute('data-kind',z.kind);
  /* El Pokémon central es un <img> DOM con el GIF animado oficial
     de PokeAPI: el navegador lo anima fotograma a fotograma y
     siempre se ve de frente; HabStage.setPokemon (al final de
     renderHabitat) lo carga y le aplica la inclinación limitada
     y el movimiento vivo dentro de la escena 3D del hábitat. */
  var pw=document.getElementById('hab-poke-wrap');if(pw)pw.classList.toggle('shiny',shinyOn);
  var fx=document.getElementById('hab-fx');
  if(fx){var fall=(z.kind==='bosque'||z.kind==='nieve'||z.kind==='pradera');fx.setAttribute('data-fall',fall?'1':'0');
    var shapes={bosque:['p-leaf','p-pollen','p-leaf'],pradera:['p-petal','p-pollen','p-leaf'],mar:['p-bubble','p-bubble','p-spark'],volcan:['p-ember','p-ember','p-spark'],nieve:['p-snow','p-snow','p-crystal'],lavanda:['p-wisp','p-spark','p-pollen'],cueva:['p-crystal','p-pollen','p-spark'],central:['p-spark','p-spark','p-pollen']}[z.kind]||['p-pollen','p-spark','p-petal'];
    var html='';
    for(var i=0;i<30;i++){var sz=(5+Math.random()*10).toFixed(1);var shape=shapes[i%shapes.length];
      html+='<i class="'+shape+'" style="left:'+(Math.random()*98).toFixed(1)+'%;top:'+(fall?(Math.random()*30).toFixed(1):(58+Math.random()*38).toFixed(1))+'%;width:'+sz+'px;height:'+sz+'px;--pc:'+z.fx+';--d:'+(3.8+Math.random()*4.8).toFixed(2)+'s;--dl:'+(-Math.random()*7).toFixed(2)+'s;--dx:'+Math.round(Math.random()*90-45)+'px"></i>'}
    fx.innerHTML=html}
  var parts=p.meta.split('·').map(function(s){return s.trim()});
  var hd=document.getElementById('hab-data');
  if(hd){hd.style.setProperty('--type-color',tm.c);
    var chain=evoChain(p.id);
    var hasEvo=chain.length>1;
    var inTeam=team.indexOf(p.id)>-1;
    /* Sin evolución no hay pestaña de Evolución: ni aparece. Y la
       pestaña elegida se recuerda al cambiar de especie; si la
       nueva no tiene evolución, se cae a Resumen. */
    if(deckTab==='linaje'&&!hasEvo)deckTab='resumen';
    var tabDefs=[['resumen','pokedex','Resumen'],['combate','battle','Combate'],['defensa','shield','Defensa']];
    if(hasEvo)tabDefs.push(['linaje','evo','Evolución']);
    var tabIndex=0;tabDefs.forEach(function(td,ti){if(td[0]===deckTab)tabIndex=ti});
    var tabsHtml='<nav class="deck-tabs" role="tablist" aria-label="Capas de datos de la ficha" style="--tab-count:'+tabDefs.length+';--tab-index:'+tabIndex+'">'
      +tabDefs.map(function(td){var on=td[0]===deckTab;return '<button type="button" role="tab" aria-selected="'+(on?'true':'false')+'" tabindex="'+(on?'0':'-1')+'" class="'+(on?'on':'')+'" data-deck-tab="'+td[0]+'"><span class="tab-ico" aria-hidden="true">'+ico(td[1])+'</span>'+td[2]+'</button>'}).join('')+'</nav>';
    hd.innerHTML=''
    +'<div class="deck-head"><h2>'+p.name+'</h2><span class="deck-cat">'+p.cat+' · '+(parts[2]||'Gen I')+'</span><span class="deck-types">'+p.types.map(function(t){var m=typeMeta(t);return '<span class="badge" style="background:'+m.c+';color:'+m.ink+'">'+typeIco(t)+t+'</span>'}).join('')+'</span>'
    +'<span class="deck-actions"><button type="button" id="hab-team-btn" class="icon-btn'+(inTeam?' in-team':'')+'" aria-label="'+(inTeam?p.name+' está en tu equipo: tocar para soltarlo':'Capturar a '+p.name+' y añadirlo a tu equipo')+'" data-tip="'+(inTeam?'En tu equipo · soltar':'Capturar para tu equipo')+'">'+ico(inTeam?'caught':'ball')+'</button><button type="button" id="hab-cry-btn" class="icon-btn" aria-label="Escuchar el grito de '+p.name+'" data-tip="Grito">'+ico('cry')+'</button><button type="button" id="hab-shiny-btn" class="icon-btn '+(shinyOn?'on':'')+'" aria-label="'+(shinyOn?'Ver la variante normal de '+p.name:'Ver a '+p.name+' shiny')+'" data-tip="'+(shinyOn?'Variante normal':'Shiny')+'">'+ico('shiny')+'</button></span></div>'
    +'<button type="button" class="sheet-grab" id="sheet-grab" aria-label="Hoja de datos: arrastra o toca para cambiar su altura"></button>'
    +tabsHtml
    +'<div class="deck-panels">'
    +'<section class="deck-panel panel-resumen" data-deck-panel="resumen"'+(deckTab==='resumen'?'':' hidden')+'>'+resumenHTML(p,z,tm,total,rarity)+'</section>'
    +'<section class="deck-panel panel-combate" data-deck-panel="combate"'+(deckTab==='combate'?'':' hidden')+'>'+combatHTML(p,tm,total)+'</section>'
    +'<section class="deck-panel panel-defensa" data-deck-panel="defensa"'+(deckTab==='defensa'?'':' hidden')+'>'+defenseHTML(p)+'</section>'
    +(hasEvo?'<section class="deck-panel panel-linaje" data-deck-panel="linaje"'+(deckTab==='linaje'?'':' hidden')+'>'+evoHTML(p,chain)+'</section>':'')
    +'</div>';
    /* Ninguna imagen de la ficha se puede arrastrar con el ratón. */
    var himgs=hd.querySelectorAll('img');for(var hi=0;hi<himgs.length;hi++)himgs[hi].draggable=false;
    var fills=hd.querySelectorAll('.hab-fill');
    for(var f=0;f<fills.length;f++){(function(el,idx){setTimeout(function(){el.style.width=el.getAttribute('data-w')+'%'},80+idx*60)})(fills[f],f)}
    var tabNav=hd.querySelector('.deck-tabs');
    var tabBtns=hd.querySelectorAll('[data-deck-tab]'),panels=hd.querySelectorAll('[data-deck-panel]');
    function activateTab(btn,focusIt){
      var key=btn.getAttribute('data-deck-tab'),prevTab=deckTab;deckTab=key;
      var hvTab=document.getElementById('habitat-view');
      if(hvTab)hvTab.classList.toggle('combat-on',key==='combate');
      for(var a=0;a<tabBtns.length;a++){var on=tabBtns[a]===btn;tabBtns[a].classList.toggle('on',on);tabBtns[a].setAttribute('aria-selected',on?'true':'false');tabBtns[a].tabIndex=on?0:-1;if(on&&tabNav)tabNav.style.setProperty('--tab-index',a)}
      for(var b=0;b<panels.length;b++){var show=panels[b].getAttribute('data-deck-panel')===key;panels[b].hidden=!show;if(show){panels[b].style.animation='none';void panels[b].offsetWidth;panels[b].style.animation='';panels[b].scrollTop=0}}
      if(isMobileMap()&&typeof setSheet==='function'){
        /* v52: por defecto solo dock mínimo y escena total.
           Combate no abre hoja: los ataques viven en la escena.
           Tocar una pestaña de datos despliega su panel; tocar
           la ya activa lo repliega al dock. */
        if(key==='combate'){sheetIx=0;setSheet(sheetSnaps()[0])}
        else if(key===prevTab&&sheetIx>0){sheetIx=0;setSheet(sheetSnaps()[0])}
        else if(sheetIx===0){sheetIx=1;setSheet(sheetSnaps()[1])}
        else setSheet(sheetSnaps()[sheetIx]);
      }
      if(key==='combate'){var fl=hd.querySelectorAll('.hab-fill');for(var c=0;c<fl.length;c++){(function(el,idx){el.style.width='0';setTimeout(function(){el.style.width=el.getAttribute('data-w')+'%'},40+idx*60)})(fl[c],c)}}
      if(focusIt)btn.focus({preventScroll:true});
    }
    for(var tb2=0;tb2<tabBtns.length;tb2++){
      tabBtns[tb2].addEventListener('click',function(){activateTab(this,false)});
      tabBtns[tb2].addEventListener('keydown',function(e){
        var i=Array.prototype.indexOf.call(tabBtns,this),n=tabBtns.length;
        if(e.key==='ArrowRight'){e.preventDefault();activateTab(tabBtns[(i+1)%n],true)}
        else if(e.key==='ArrowLeft'){e.preventDefault();activateTab(tabBtns[(i-1+n)%n],true)}
        else if(e.key==='Home'){e.preventDefault();activateTab(tabBtns[0],true)}
        else if(e.key==='End'){e.preventDefault();activateTab(tabBtns[n-1],true)}
      });
    }
    var eb=hd.querySelectorAll('[data-evo]');
    for(var e2=0;e2<eb.length;e2++)eb[e2].addEventListener('click',function(){var nid=+this.getAttribute('data-evo');if(nid!==selected){selected=nid;hasSel=true;visited[nid]=true;shinyOn=false;habEnterFx=true;renderSelectors();renderHabitat();renderFieldLog(true)}});
    normalizeScaleCard(hd);
    var trb=hd.querySelectorAll('[data-trainer]');
    for(var tr=0;tr<trb.length;tr++)trb[tr].addEventListener('click',function(){trainerChoice=this.getAttribute('data-trainer');renderHabitat();showToast('Referencia de escala: '+(TRAINERS[trainerChoice]||TRAINERS.ash).name)});
    var zb=hd.querySelectorAll('[data-zone]');
    for(var z2=0;z2<zb.length;z2++)zb[z2].addEventListener('click',function(){goToZone(this.getAttribute('data-zone'))});
    var scb=hd.querySelectorAll('[data-scene]');
    for(var s2=0;s2<scb.length;s2++)scb[s2].addEventListener('click',function(){var t=this.getAttribute('data-scene');var b2=document.getElementById('hab-bg');if(b2&&ENV_BY_TYPE[t])b2.src=envOpt(ENV_BY_TYPE[t]);for(var q=0;q<scb.length;q++)scb[q].classList.toggle('on',scb[q]===this);showToast('Escena de tipo '+t+' · fondo propio')});
    var mvb=hd.querySelectorAll('[data-move]');
    for(var mb2=0;mb2<mvb.length;mb2++)mvb[mb2].addEventListener('click',function(){useMove(p,+this.getAttribute('data-move'),this)});
    var tb=document.getElementById('hab-team-btn');
    if(tb)tb.addEventListener('click',function(){
      if(capturing)return;
      var ix=team.indexOf(p.id);
      if(ix>-1){team.splice(ix,1);justCaughtId=0;showToast(p.name+' sale de tu equipo');renderTeam();renderHabitat()}
      else if(team.length>=6){showToast('Equipo completo: quita a alguien antes de capturar')}
      else capturePokemon(p);
    });
    var cb=document.getElementById('hab-cry-btn');
    if(cb)cb.addEventListener('click',function(){playCry(p)});
    var sb=document.getElementById('hab-shiny-btn');
    if(sb)sb.addEventListener('click',function(){shinyOn=!shinyOn;var w=document.getElementById('hab-poke-wrap');if(w)w.classList.toggle('shiny',shinyOn);this.classList.toggle('on',shinyOn);if(window.HabStage&&HabStage.setPokemon)HabStage.setPokemon(p,zoneOf(p.id),'keep');showToast(shinyOn?p.name+' en su variante shiny':'Variante normal de '+p.name)});
  }

  if(habEnterFx){var hdFx=document.getElementById('hab-data');if(hdFx){var kids=hdFx.children;for(var ki=0;ki<kids.length;ki++){kids[ki].classList.add('fx-in');kids[ki].style.setProperty('--d',(70+ki*55)+'ms')}}}
  habEnterFx=false;swapDir=0;
  var items=filteredItems(),idx=items.findIndex(function(x){return x.id===selected});
  var hp=document.getElementById('hab-pos');
  if(hp){hp.textContent=idx>=0?(idx+1)+' / '+items.length:'— / —';hp.setAttribute('aria-label','Especie '+(idx>=0?(idx+1):'?')+' de '+items.length+' en la lista actual')}
  var hnav=document.querySelector('.hab-nav');if(hnav&&idx>=0&&items.length)hnav.style.setProperty('--nav-pct',Math.round((idx+1)/items.length*100)+'%');
  if(window.HabStage&&HabStage.setPokemon)HabStage.setPokemon(p,z,dirIn);
}
function renderCityLabels(){
  var layer=document.getElementById('city-layer');if(!layer||layer.children.length)return;
  CITIES.forEach(function(c){var s=document.createElement('span');s.className='city-label'+(c[3]?' major':'')+(c[5]?' fit-show':'')+(c[6]?' '+c[6]:'');s.style.left=c[1]+'px';s.style.top=c[2]+'px';s.innerHTML='<span class="cf">'+c[0]+'</span><span class="cs">'+(c[4]||c[0])+'</span>';layer.appendChild(s)});
}
function renderStamps(){
  var grid=document.getElementById('stamp-grid');if(!grid||grid.children.length)return;
  var order=['paleta','bosque','monteluna','celeste','tunel','central','lavanda','azafran','azulona','carmin','safari','marsur','espuma','canela','meseta'];
  var cols=['#4ADE80','#22C55E','#C4B5FD','#38BDF8','#D8B45A','#FACC15','#A78BFA','#F472B6','#86EFAC','#60A5FA','#FDE68A','#7DD3FC','#BAE6FD','#FB923C','#FCA5A5','#E0F2FE'];
  order.forEach(function(key,i){var z=KZ[key];if(!z)return;var members=zoneMembers(key).length;
    var b=document.createElement('button');b.type='button';b.className='stamp';b.style.setProperty('--sc',cols[i%cols.length]);
    b.innerHTML=ballIco(cols[i%cols.length])+'<span>'+z.n+'<small>'+members+' especies</small></span>';
    b.setAttribute('aria-label','Viajar a '+z.n+' y destacar sus '+members+' especies');
    b.addEventListener('click',function(){closeDrawers();goToZone(key)});
    grid.appendChild(b)});
}
function renderSelectors(){
  var items=filteredItems();
  var world=document.getElementById('map-world');
  if(world){
    if(!world.querySelector('.map-pin')){
      DATA.forEach(function(p){var mp=document.createElement('button');mp.type='button';mp.className='map-pin mini';mp.style.left=POS[p.id][0]+'px';mp.style.top=POS[p.id][1]+'px';mp.setAttribute('data-id',p.id);mp.setAttribute('aria-label',p.name+' · Nº '+pad(p.id)+' · Volar hasta su hábitat');mp.style.setProperty('--pin-c',typeMeta(p.types[0]).c);mp.innerHTML='<span class="pin-sprite" style="background-position:'+(((p.id-1)%13)/12*100)+'% '+(Math.floor((p.id-1)/13)/11*100)+'%"></span><span class="pin-num">Nº '+pad(p.id)+' · '+p.name+'</span>';mp.addEventListener('click',function(){if(Date.now()<(window.__suppressPinClick||0))return;flyToPokemon(+this.getAttribute('data-id'))});world.appendChild(mp)});
      var cl=document.querySelector('.map-clouds');
      if(cl&&!cl.querySelector('b')){var sh=document.createElement('b');sh.style.left='8%';sh.style.top='30%';cl.appendChild(sh);var sh2=document.createElement('b');sh2.style.left='52%';sh2.style.top='64%';sh2.style.animationDelay='-16s';cl.appendChild(sh2)}
    }
    var match={};items.forEach(function(p){match[p.id]=true});
    var all=world.querySelectorAll('.map-pin');
    for(var ai=0;ai<all.length;ai++){var pid=+all[ai].getAttribute('data-id');all[ai].style.display=match[pid]?'':'none';all[ai].classList.toggle('on',hasSel&&pid===selected);all[ai].classList.toggle('visited',!!visited[pid])}
  }
  var route=document.getElementById('map-route');
  if(route){var pts=items.map(function(p){var hh=POS[p.id]||[640,375];return hh[0]+','+hh[1]}).join(' ');route.innerHTML=items.length>1?'<polyline points="'+pts+'" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 18" opacity=".6"/><polyline class="route-line" points="'+pts+'" fill="none" stroke="#BEF264" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 9"/>':''}
}
var mapOff={x:0,y:0}, WORLD_W=2560, WORLD_H=1707, mapScale=0.42, retWorld=null;
var lastFit=0, atFit=true, atHome=false;
function isMobileMap(){return window.matchMedia('(max-width:820px), (max-height:520px) and (max-width:960px)').matches}
/* Encuadre inicial móvil: Kanto grande y legible, centrado en el corazón
   de la región. El mapa completo queda como zoom-out deliberado. */
function homeScale(){var vp=document.getElementById('map-viewport');if(!vp||!vp.clientWidth)return fitScale();
  var desired=Math.max(fitScale()*2.05,Math.min(coverScale()*0.72,vp.clientWidth/1120));
  return Math.max(fitScale()*1.45,Math.min(coverScale()*0.9,desired))}
function homeMap(animate){clearZoneFocus();var vp=document.getElementById('map-viewport');if(!vp)return;
  mapScale=homeScale();atFit=false;atHome=true;
  mapOff.x=vp.clientWidth/2-1240*mapScale;mapOff.y=vp.clientHeight/2-800*mapScale;clampMapOff(vp);
  applyTransform(animate);updateZoomLabel()}
function fitScale(){var vp=document.getElementById('map-viewport');if(!vp||!vp.clientWidth||!vp.clientHeight)return lastFit||0.3;return Math.min(vp.clientWidth/WORLD_W,vp.clientHeight/WORLD_H)}
function coverScale(){var vp=document.getElementById('map-viewport');if(!vp||!vp.clientWidth||!vp.clientHeight)return fitScale();return Math.max(vp.clientWidth/WORLD_W,vp.clientHeight/WORLD_H)}
/* El mundo pintado se extiende 1707 unidades más allá del mapa por cada
   lado (mar/cielo del arte extendido). La cámara puede asomarse a esa
   extensión —volar a una especie de la esquina ya no revela vacío— pero
   nunca más allá: el viewport siempre está cubierto de mundo. */
var WORLD_EXT_X=1707,WORLD_EXT_Y=2048;
function clampOffFor(vp,scale,x,y){
  var ex=WORLD_EXT_X*scale,ey=WORLD_EXT_Y*scale;
  var minX=vp.clientWidth-(WORLD_W+WORLD_EXT_X)*scale,maxX=ex;
  var minY=vp.clientHeight-(WORLD_H+WORLD_EXT_Y)*scale,maxY=ey;
  return[
    minX>maxX?(vp.clientWidth-(WORLD_W+2*WORLD_EXT_X)*scale)/2+ex:Math.min(maxX,Math.max(minX,x)),
    minY>maxY?(vp.clientHeight-(WORLD_H+2*WORLD_EXT_Y)*scale)/2+ey:Math.min(maxY,Math.max(minY,y))
  ];
}
function clampMapOff(vp){var c=clampOffFor(vp,mapScale,mapOff.x,mapOff.y);mapOff.x=c[0];mapOff.y=c[1]}
function placeReticle(){var vp=document.getElementById('map-viewport');if(!vp||!retWorld)return;vp.style.setProperty('--cx',(mapOff.x+retWorld[0]*mapScale)+'px');vp.style.setProperty('--cy',(mapOff.y+retWorld[1]*mapScale)+'px')}
function syncCity(){var cl=document.getElementById('city-layer'),w=document.getElementById('map-world');if(!cl||!w)return;cl.style.setProperty('--inv',(1/mapScale).toFixed(3));cl.style.transition=w.style.transition;cl.style.transform=w.style.transform}
function cullPins(vp){if(!vp)return;var pins=document.querySelectorAll('.map-pin.mini');
  for(var i=0;i<pins.length;i++){var pos=POS[+pins[i].getAttribute('data-id')];if(!pos)continue;
    var x=mapOff.x+pos[0]*mapScale,y=mapOff.y+pos[1]*mapScale;
    var culled=isMobileMap()?(x<18||y<92||x>vp.clientWidth-18||y>vp.clientHeight-104):(x<-34||y<-34||x>vp.clientWidth+34||y>vp.clientHeight+34);
    pins[i].classList.toggle('pin-culled',culled)}}
function applyTransform(animate){var world=document.getElementById('map-world');if(!world)return;world.style.setProperty('--inv',(1/mapScale).toFixed(3));world.style.transition=animate&&!reducedM?'transform 700ms cubic-bezier(.22,1,.36,1)':'none';world.style.transform='translate('+mapOff.x+'px,'+mapOff.y+'px) scale('+mapScale+')';syncCity();var vp=document.getElementById('map-viewport');if(vp){vp.classList.toggle('at-fit',mapScale<=fitScale()*1.03);vp.classList.toggle('compact-labels',mapScale<(isMobileMap()?0.52:0.34));cullPins(vp)}placeReticle()}
function updateZoomLabel(){var pos=document.getElementById('console-pos');if(!pos)return;if(!hasSel){pos.textContent='Sin selección · zoom '+Math.round(mapScale*100)+'%'+(mapScale<=fitScale()*1.02?' · mapa completo':'');return}var p=selPoke();pos.textContent=p.name+' · Nº '+pad(p.id)+' · zoom '+Math.round(mapScale*100)+'%'+(mapScale<=fitScale()*1.02?' · mapa completo':'')}
function zoomAt(sx,sy,ns){var vp=document.getElementById('map-viewport');if(!vp)return;atHome=false;ns=Math.max(fitScale(),Math.min(isMobileMap()?1.9:1.6,ns));var wx=(sx-mapOff.x)/mapScale,wy=(sy-mapOff.y)/mapScale;mapScale=ns;mapOff.x=sx-wx*mapScale;mapOff.y=sy-wy*mapScale;clampMapOff(vp);atFit=mapScale<=fitScale()*1.02;applyTransform(false);updateZoomLabel()}
function fitMap(){atHome=false;clearZoneFocus();var vp=document.getElementById('map-viewport');if(!vp)return;mapScale=fitScale();lastFit=fitScale();atFit=true;mapOff.x=(vp.clientWidth-WORLD_W*mapScale)/2;mapOff.y=(vp.clientHeight-WORLD_H*mapScale)/2;applyTransform(true);updateZoomLabel();showToast('Mapa completo · las 151 especies a la vista')}
/* Al cambiar el viewport (móvil, rotación, redimensionar la ventana) el encaje
   completo se recalcula para ESE tamaño: si la cámara estaba en «mapa completo»
   se re-encaja y se centra el mundo 2560×1707; si estaba ampliada, solo se
   re-aprieta el desplazamiento para que el mundo siga cubriendo el marco. */
function handleResize(){
  var vp=document.getElementById('map-viewport');if(!vp||habitatOpen)return;
  var nf=fitScale();if(!nf)return;
  if(isMobileMap()&&atHome&&!hasSel&&!zoneFocus){homeMap(false)}
  else if(atFit||(!hasSel&&!zoneFocus&&!isMobileMap())){mapScale=nf;mapOff.x=(vp.clientWidth-WORLD_W*mapScale)/2;mapOff.y=(vp.clientHeight-WORLD_H*mapScale)/2;atFit=true}
  else clampMapOff(vp);
  lastFit=nf;applyTransform(false);updateZoomLabel();
}
function dropReticle(){
  if(!retWorld)return;
  var best=null,bd=1e18;
  for(var n=1;n<=151;n++){var h=POS[n];var d=(h[0]-retWorld[0])*(h[0]-retWorld[0])+(h[1]-retWorld[1])*(h[1]-retWorld[1]);if(d<bd){bd=d;best=n}}
  if(best&&bd<=170*170){if(best!==selected||!hasSel)selectPokemon(best);else{retWorld=POS[best].slice();placeReticle();layoutLockOnly();showReticle('selected')}showToast(NAMES151[best-1]+' fijado · Nº '+pad(best))}
  else{clearSelection();renderSelectors();var biome=document.getElementById('map-biome');if(biome)biome.innerHTML='<span>Kanto</span><b>151 especies localizadas</b>'}
}
function lockText(p,h){return window.innerWidth<=820?'◎ '+p.name.toUpperCase()+' FIJADO':'OBJETIVO FIJADO · '+p.name.toUpperCase()+' · X '+h[0]+' / Y '+h[1]}
function layoutLockOnly(){var p=selPoke(),h=POS[p.id];var lock=document.getElementById('map-lock');if(lock)lock.textContent=lockText(p,h)}
function mapCenter(vp){return[vp.clientWidth/2,vp.clientHeight/2]}
function layoutMapa(animate){
  var vp=document.getElementById('map-viewport'),world=document.getElementById('map-world');if(!vp||!world)return;
  atFit=mapScale<=fitScale()*1.02;
  var p=selPoke(),h=POS[p.id]||[640,375];
  var c=mapCenter(vp);
  var focus=hasSel?h:[WORLD_W/2,WORLD_H/2];
  mapOff.x=c[0]-focus[0]*mapScale;mapOff.y=c[1]-focus[1]*mapScale;clampMapOff(vp);
  retWorld=h.slice();
  applyTransform(animate);
  var pins=world.querySelectorAll('.map-pin');for(var i=0;i<pins.length;i++)pins[i].classList.toggle('on',hasSel&&+pins[i].getAttribute('data-id')===selected);
  var lock=document.getElementById('map-lock');if(lock)lock.textContent=hasSel?lockText(p,h):'';
  if(hasSel)showReticle('selected');else hideReticle();
  var cr=document.getElementById('coord-readout');if(cr)cr.textContent=hasSel?('X '+String(h[0]).padStart(4,'0')+' · Y '+String(h[1]).padStart(4,'0')):'Kanto · 151';
  var biome=document.getElementById('map-biome');if(biome)biome.innerHTML=hasSel?'<span>Bioma fijado</span><b>'+biomeOf(p.id)+'</b>':'<span>Kanto</span><b>151 especies localizadas</b>';
  var rt=document.getElementById('map-reticle');if(rt&&hasSel&&animate&&!reducedM){rt.classList.remove('locked');void rt.offsetWidth;rt.classList.add('locked')}
  var items=filteredItems(),idx=items.findIndex(function(x){return x.id===selected});
  var pos=document.getElementById('console-pos');if(pos)pos.textContent=hasSel?(p.name+' · '+(idx>=0?(idx+1)+' / '+items.length:'Nº '+pad(p.id))+' · zoom '+Math.round(mapScale*100)+'%'+(mapScale<=fitScale()*1.02?' · mapa completo':'')):'Sin selección · zoom '+Math.round(mapScale*100)+'%';
  var comp=document.getElementById('map-compass');if(comp)comp.style.transform='rotate('+Math.round((mapOff.x+mapOff.y)*0.02)+'deg)';
}
function sonarPulse(){var s=document.getElementById('map-sonar');if(!s||reducedM)return;s.classList.remove('go');void s.offsetWidth;s.classList.add('go')}
function logLine(html){
  var el=document.getElementById('journal-line');if(!el)return;
  var d=new Date();
  el.innerHTML=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+' · '+html;
}
function renderFieldLog(announce){
  var p=selPoke();
  var n=Object.keys(visited).length;
  saveJournal();
  var cs=document.getElementById('config-diary-state');
  if(cs)cs.textContent=n+' de 151 encuentros guardados en este navegador';
  var fg=document.getElementById('prog-fg');if(fg)fg.style.strokeDashoffset=(213.6*(1-n/151)).toFixed(1);
  var cnt=document.getElementById('prog-count');if(cnt)cnt.textContent=n;
  var chips=document.getElementById('journal-chips');
  if(chips)chips.innerHTML=Object.keys(visited).map(function(k){return '<span class="done">'+ico('ball')+NAMES151[k-1]+'</span>'}).join('')||'<span>Sin avistamientos todavía</span>';
  if(announce)logLine('<b>'+p.name+'</b> avistado en '+biomeOf(p.id)+' · Nº '+pad(p.id)+(n>=151?' · ¡Las 151 localizadas!':' · te quedan '+(151-n)));
}
function animateStats(){
  var fills=detailEl.querySelectorAll('.fill');
  for(var i=0;i<fills.length;i++){(function(el,idx){el.style.width='0';setTimeout(function(){el.style.width=el.getAttribute('data-w')+'%'},60+idx*70)})(fills[i],i)}
}
function renderDetail(){
  var p=selPoke();
  var tm=typeMeta(p.types[0]);
  var totalStats=p.stats.reduce(function(a,s){return a+s[1]},0);
  var rarity=([144,145,146,150,151].indexOf(p.id)>-1)?'Legendario':(totalStats>=500?'Raro':'Común');
  var parts=p.meta.split('·').map(function(s){return s.trim()});
  var labels=['Altura','Peso','Generación'];
  detailEl.innerHTML='<div class="dex-strip">'+ico('pokedex')+'<span>Pokédex Nacional</span><span class="pill">N.º '+pad(p.id)+'</span><span class="pill">Kanto</span></div><div class="big">'+p.name+'</div><div class="row" style="gap:10px;align-items:center"><span class="mono" style="font-size:13px;opacity:.75">'+p.cat+'</span>'+p.types.map(function(t){var m=typeMeta(t);return '<span class="badge" style="background:'+m.c+';color:'+m.ink+'">'+typeIco(t)+t+'</span>'}).join('')+'</div><div class="demo-stage" id="demo-stage" style="--type-color:'+tm.c+'"><canvas id="demo-3d-canvas" aria-label="Escena Three.js en vivo de '+p.name+' dentro de la ficha"></canvas><img class="stage-env" src="'+envFor(p)+'" alt="" aria-hidden="true"/><span class="stage-shade" aria-hidden="true"></span><span class="stage-aura" aria-hidden="true"></span><span class="stage-rings" aria-hidden="true"><i></i><i></i></span><span class="stage-floor" aria-hidden="true"></span><span class="stage-ghost-num" id="stage-ghost">'+pad(p.id)+'</span><img src="'+artUrl(p)+'" alt="Arte oficial de '+p.name+'" onerror="this.onerror=null;this.src=\''+p.img+'\'"/><span class="stage-live" id="stage-live">Three.js en vivo</span><span class="stage-mode" id="stage-mode">Hábitat vivo</span><div class="laser" aria-hidden="true"></div></div><p>'+p.desc+'</p><div class="meta-chips">'+parts.map(function(v,i){return '<span><small>'+(labels[i]||'')+'</small><b>'+v+'</b></span>'}).join('')+'</div><div class="meta-chips" style="margin-top:8px"><span><small>Hábitat</small><b>'+biomeOf(p.id)+'</b></span><span><small>Rareza</small><b>'+rarity+'</b></span><span><small>Total stats</small><b>'+totalStats+'</b></span></div><div style="margin-top:14px;--type-color:'+tm.c+'">'+p.stats.map(function(s){var pct=Math.round(s[1]/160*100);return '<div class="statbar-row"><span>'+s[0].toUpperCase()+'</span><b>'+s[1]+'</b><div class="track"><div class="fill" data-w="'+pct+'" style="width:0;transition:width 700ms cubic-bezier(.22,1,.36,1)"></div></div></div>'}).join('')+'</div>';
  requestAnimationFrame(animateStats);
  bindTilt(document.getElementById('demo-stage'));
  if(window.DemoStage&&DemoStage.setPokemon)DemoStage.setPokemon(p);
}
function scanStage(){
  var st=document.getElementById('demo-stage');if(!st)return;
  st.classList.remove('scanning');void st.offsetWidth;st.classList.add('scanning');
  animateStats();setTimeout(function(){st.classList.remove('scanning')},950);
}
function bindTilt(el){
  if(!el||reducedM||el.dataset.tiltBound)return;el.dataset.tiltBound="1";
  el.addEventListener('pointermove',function(ev){var r=el.getBoundingClientRect();var x=(ev.clientX-r.left)/r.width-.5;var y=(ev.clientY-r.top)/r.height-.5;el.style.transform='rotateY('+(x*10)+'deg) rotateX('+(-y*8)+'deg)'});
  el.addEventListener('pointerleave',function(){el.style.transform=''});
}
/* ===== BÚSQUEDA: solo mostrar / ocultar pines =====
   Al escribir en la búsqueda NO se auto-selecciona ninguna especie, NO se
   mueve la cámara (nada de layoutMapa, tweenCam, fitMap ni zoomAt), NO se
   cierra el hábitat y NO cambia la selección (selected, hasSel, visited,
   retWorld, mapScale y mapOff quedan intactos). La única acción es
   mostrar u ocultar cada pin según coincida con el texto (y con el filtro
   de tipo activo), marcar los coincidentes con «found» para que el clic
   sobre ellos sea fácil, y anotar el recuento junto al buscador. La ruta
   punteada solo se oculta mientras hay texto: no se reconstruye. Así,
   después de buscar, un clic en un pin filtrado vuela hasta él como siempre. */
function applySearchVisibility(){
  var world=document.getElementById('map-world');if(!world)return;
  var match={};filteredItems().forEach(function(p){match[p.id]=true});
  var pins=world.querySelectorAll('.map-pin'),n=0;
  for(var i=0;i<pins.length;i++){
    var pid=+pins[i].getAttribute('data-id'),show=!!match[pid];
    pins[i].style.display=show?'':'none';
    pins[i].classList.toggle('found',!!query&&show);
    if(show)n++;
  }
  var route=document.getElementById('map-route');if(route)route.style.display=query?'none':'';
  var sc=document.getElementById('search-count');
  if(sc)sc.textContent=query?(n?n+' en el mapa':'Sin resultados'):'';
  var fb=document.querySelector('[data-drawer-btn="filters"]');
  if(fb)fb.classList.toggle('has-filter',filter!=='all'||!!extraFilter);
}
document.getElementById('demo-search').addEventListener('input',function(){
  query=this.value.trim().toLowerCase();
  applySearchVisibility();
});
var fbtns=document.querySelectorAll('[data-filter]');
for(var j=0;j<fbtns.length;j++){fbtns[j].addEventListener('click',function(){closeHabitat(true);clearSelection();filter=this.getAttribute('data-filter');for(var k=0;k<fbtns.length;k++)fbtns[k].classList.remove('on');this.classList.add('on');renderSelectors();applySearchVisibility();closeDrawers();var n=filteredItems().length;var pos=document.getElementById('console-pos');if(pos)pos.textContent=filter==="all"?'Sin selección · Mapa completo':(n?n+' especie'+(n===1?'':'s')+' de tipo '+filter+' en el mapa · toca una para volar':'Sin especies de tipo '+filter);showToast(filter==='all'?'Todas las especies en el mapa':n+' especies de tipo '+filter+' en el mapa')})}
var extraBtns=document.querySelectorAll('[data-extra-filter]');
for(var ej=0;ej<extraBtns.length;ej++){extraBtns[ej].addEventListener('click',function(){
  var key=this.getAttribute('data-extra-filter');
  extraFilter=extraFilter===key?'':key;
  for(var ek=0;ek<extraBtns.length;ek++){var on=extraBtns[ek].getAttribute('data-extra-filter')===extraFilter;extraBtns[ek].classList.toggle('on',on);extraBtns[ek].setAttribute('aria-pressed',on?'true':'false')}
  renderSelectors();applySearchVisibility();
  showToast(extraFilter==='unseen'?'Solo especies no vistas':extraFilter==='team'?'Solo tu equipo':'Todas las especies del filtro');
})}
document.getElementById('console-prev').addEventListener('click',function(){cycle(-1)});
document.getElementById('console-next').addEventListener('click',function(){cycle(1)});
document.getElementById('zoom-in2').addEventListener('click',function(){var vp=document.getElementById('map-viewport');zoomAt(vp.clientWidth/2,vp.clientHeight/2,mapScale*1.3);showToast('Zoom del mapa · '+Math.round(mapScale*100)+'%')});
document.getElementById('zoom-out2').addEventListener('click',function(){var vp=document.getElementById('map-viewport');zoomAt(vp.clientWidth/2,vp.clientHeight/2,mapScale/1.3);showToast(mapScale<=fitScale()*1.02?'Mapa completo · las 151 especies a la vista':'Zoom out · '+Math.round(mapScale*100)+'%')});
document.getElementById('zoom-fit2').addEventListener('click',function(){closeDrawers();closeHabitat(true);clearSelection();fitMap()});
/* ===== POKÉ RADAR =====
   Cuatro parches de hierba alta tiemblan, con exclamaciones y
   un parche blanco cuando hay señal shiny, como en los juegos.
   Al usarlo, las siluetas se estrechan hasta revelar una
   especie; después la mirilla viaja por el mapa hasta fijarla. */
var radarSpinning=false, radarShinyPatch=-1;
function radarPool(){
  var unseen=DATA.filter(function(p){return !visited[p.id]&&p.id!==selected});
  return unseen.length>=8?unseen:DATA.filter(function(p){return p.id!==selected});
}
function radarPatches(){return Array.prototype.slice.call(document.querySelectorAll('.grass-patch'))}
function updateRadarChain(){
  var el=document.getElementById('radar-chain');if(el)el.textContent='Cadena ×'+radarChain;
  var pips=document.querySelectorAll('#radar-chain-pips i');
  for(var i=0;i<pips.length;i++)pips[i].classList.toggle('on',i<Math.min(5,radarChain));
}
function setPatchSignal(patch,strength){
  var bars=patch.querySelectorAll('.patch-signal i');
  for(var i=0;i<bars.length;i++)bars[i].classList.toggle('on',i<strength);
}
function radarLeaves(patch){
  var btn=document.getElementById('encounter-btn');if(!btn||reducedM)return;
  var bR=btn.getBoundingClientRect(),pR=patch.getBoundingClientRect();
  var cx=pR.left-bR.left+pR.width/2,cy=pR.top-bR.top+pR.height*0.55;
  for(var i=0;i<16;i++){
    var leaf=document.createElement('span');
    leaf.className='radar-leaf';
    leaf.innerHTML='<svg viewBox="0 0 24 24" width="'+(13+Math.random()*13)+'" height="20" aria-hidden="true"><path d="M4.8 19.2C4.8 10.4 10.8 4.4 19.6 4.4c0 8.8-6 14.8-14.8 14.8z" fill="currentColor"/></svg>';
    leaf.style.left=cx+'px';leaf.style.top=cy+'px';
    btn.appendChild(leaf);
    var ang=Math.random()*Math.PI*2,dist=42+Math.random()*92;
    leaf.animate([
      {transform:'translate(0,0) rotate(0deg)',opacity:1},
      {transform:'translate('+(Math.cos(ang)*dist)+'px,'+(Math.sin(ang)*dist*0.6-52)+'px) rotate('+(140+Math.random()*220)+'deg)',opacity:1,offset:.55},
      {transform:'translate('+(Math.cos(ang)*dist*1.15)+'px,'+(Math.sin(ang)*dist*0.6+34)+'px) rotate(340deg)',opacity:0}
    ],{duration:950+Math.random()*350,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}).onfinish=(function(el){return function(){el.remove()}})(leaf);
  }
}
function refreshRadarBlips(){
  if(radarSpinning)return;
  var patches=radarPatches();if(!patches.length)return;
  var pool=radarPool().slice(),picks=[];
  for(var i=0;i<patches.length&&pool.length;i++)picks.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  radarShinyPatch=Math.random()<Math.min(.06+radarChain*.012,.28)?Math.floor(Math.random()*patches.length):-1;
  patches.forEach(function(patch,i){
    patch.classList.remove('revealed','alert');
    patch.classList.toggle('shiny-patch',i===radarShinyPatch);
    patch.classList.toggle('trembling',!reducedM);
    patch.classList.toggle('has-signal',!!picks[i]);
    setPatchSignal(patch,i===radarShinyPatch?4:1+Math.floor(Math.random()*3));
    var img=patch.querySelector('img');
    if(img&&picks[i])img.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'+picks[i].id+'.png';
  });
  var active=Math.floor(Math.random()*patches.length);
  if(patches[active])patches[active].classList.add('alert');
  var label=document.getElementById('radar-label');if(label)label.textContent='';
  var readout=document.getElementById('radar-readout');
  if(readout)readout.textContent=radarShinyPatch>-1?'Un parche brilla en blanco…':'La hierba tiembla…';
  updateRadarChain();
}
refreshRadarBlips();
if(!reducedM)setInterval(refreshRadarBlips,5200);
function huntReticle(pick,preserveShiny){
  closeDrawers();closeHabitat(true);clearZoneFocus();
  var vp=document.getElementById('map-viewport');if(!vp){flyToPokemon(pick.id,{preserveShiny:preserveShiny});return}
  var target=POS[pick.id].slice();
  function begin(){
    retWorld=[Math.random()*WORLD_W,Math.random()*WORLD_H];placeReticle();
    var lock=document.getElementById('map-lock');if(lock)lock.textContent='BUSCANDO SEÑAL…';
    showReticle('hunting');sonarPulse();
    if(reducedM){retWorld=target.slice();placeReticle();flyToPokemon(pick.id,{preserveShiny:preserveShiny});return}
    var hops=[],n=5;
    for(var i=0;i<n;i++)hops.push([120+Math.random()*(WORLD_W-240),120+Math.random()*(WORLD_H-240)]);
    hops.push(target);
    var hop=0;
    function nextHop(){
      if(hop>=hops.length){
        var lock2=document.getElementById('map-lock');if(lock2)lock2.textContent=lockText(pick,target);
        showReticle('selected');sonarPulse();
        setTimeout(function(){flyToPokemon(pick.id,{preserveShiny:preserveShiny})},520);
        return;
      }
      var from=retWorld.slice(),to=hops[hop++],t0=performance.now(),dur=hop===hops.length?520:360;
      if(hop<hops.length&&hop%2===0)sonarPulse();
      function step(now){
        var k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);
        retWorld=[from[0]+(to[0]-from[0])*e,from[1]+(to[1]-from[1])*e];
        placeReticle();
        if(k<1)requestAnimationFrame(step);else nextHop();
      }
      requestAnimationFrame(step);
    }
    nextHop();
  }
  if(mapScale>fitScale()*1.02){
    var fs=fitScale();
    tweenCam(fs,(vp.clientWidth-WORLD_W*fs)/2,(vp.clientHeight-WORLD_H*fs)/2,620,begin);
  }else begin();
}
function usePokeRadar(){
  if(radarSpinning)return;
  var btn=document.getElementById('encounter-btn');
  var pool=radarPool();
  var pick=pool[Math.floor(Math.random()*pool.length)];
  var patches=radarPatches();
  var winPatch=radarShinyPatch>-1?radarShinyPatch:Math.floor(Math.random()*patches.length);
  var isShiny=winPatch===radarShinyPatch;
  var readout=document.getElementById('radar-readout');
  var label=document.getElementById('radar-label');
  if(reducedM){
    radarChain=pick.id===lastRadarId?radarChain+1:1;lastRadarId=pick.id;saveJournal();updateRadarChain();
    shinyOn=isShiny;
    showToast('¡Un '+pick.name+(isShiny?' shiny':'')+' salvaje apareció en '+biomeOf(pick.id)+'!');
    huntReticle(pick,isShiny);return;
  }
  radarSpinning=true;
  if(btn){btn.classList.add('spinning');btn.classList.add('scanning')}
  patches.forEach(function(patch){patch.classList.remove('revealed','alert');patch.classList.add('trembling','has-signal')});
  if(readout)readout.textContent='La hierba tiembla…';
  var start=performance.now(),dur=2300,delay=70,alertIx=0;
  function step(){
    var k=(performance.now()-start)/dur;
    if(k>=1){
      patches.forEach(function(patch,i){
        patch.classList.toggle('revealed',i===winPatch);
        patch.classList.toggle('alert',i===winPatch);
        patch.classList.toggle('has-signal',i===winPatch);
        if(i===winPatch){var img=patch.querySelector('img');if(img)img.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'+pick.id+'.png'}
      });
      radarChain=pick.id===lastRadarId?radarChain+1:1;lastRadarId=pick.id;saveJournal();updateRadarChain();
      shinyOn=isShiny;
      if(label)label.textContent='¡'+pick.name+(isShiny?' shiny':'')+' salvaje!';
      if(btn)btn.classList.remove('scanning');
      setPatchSignal(patches[winPatch],4);
      radarLeaves(patches[winPatch]);
      if(readout)readout.textContent=biomeOf(pick.id)+' · Cadena ×'+radarChain+(isShiny?' · ¡parche brillante!':'');
      showToast('¡Un '+pick.name+(isShiny?' shiny':'')+' salvaje apareció en '+biomeOf(pick.id)+'!');
      setTimeout(function(){
        radarSpinning=false;
        if(btn)btn.classList.remove('spinning');
        refreshRadarBlips();
        huntReticle(pick,isShiny);
      },820);
      return;
    }
    patches.forEach(function(patch,i){
      var c=pool[Math.floor(Math.random()*pool.length)];
      var img=patch.querySelector('img');
      if(img)img.src='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'+c.id+'.png';
      patch.classList.toggle('alert',i===alertIx%patches.length);
      setPatchSignal(patch,1+Math.floor(Math.random()*4));
    });
    alertIx++;
    if(readout)readout.textContent=k<.5?'La hierba tiembla…':'¡Algo se acerca…!';
    delay=70+Math.pow(k,2.2)*300;
    setTimeout(step,delay);
  }
  step();
}
document.getElementById('encounter-btn').addEventListener('click',usePokeRadar);
document.getElementById('radar-use-btn').addEventListener('click',usePokeRadar);
document.getElementById('sonar2-btn').addEventListener('click',function(){
  var c=retWorld||POS[selected];
  var best=null,bd=1e18;
  for(var n=1;n<=151;n++){if(visited[n])continue;var h=POS[n];var d=(h[0]-c[0])*(h[0]-c[0])+(h[1]-c[1])*(h[1]-c[1]);if(d<bd){bd=d;best=n}}
  if(best){showToast('Sonar: '+NAMES151[best-1]+' es la no vista más cercana');huntReticle(heroById(best),false)}
  else showToast('Sonar en silencio: ya has visto las 151');
});
/* ===== CICLO SOLAR AUTOMÁTICO =====
   Por defecto sigue la hora del navegador (amanecer 6–8, día 8–18,
   atardecer 18–21, noche 21–6) y se revisa cada minuto. El usuario
   puede fijar una fase a mano en la consola y volver a «Auto» cuando
   quiera. La fase tiñe la página, el mapa (filtro, cielo, astro,
   estrellas, pines) y el hábitat de la ficha (fondo, tinte y paneles),
   todo con transiciones suaves: el cambio se ve, no solo se anuncia. */
var solarMode='auto', solarPhase='day';
var SOLAR_META={
  dawn:{label:'Amanecer',icon:'dawn',climate:'Amanecer rosado',hour:7},
  day:{label:'Día',icon:'sun',climate:'Clima despejado',hour:13},
  dusk:{label:'Atardecer',icon:'dusk',climate:'Atardecer dorado',hour:19.5},
  night:{label:'Noche',icon:'moon',climate:'Noche estrellada',hour:23.5}
};
function solarPhaseForHour(h){return h>=6&&h<8?'dawn':(h>=8&&h<18?'day':(h>=18&&h<21?'dusk':'night'))}
function applySolar(announce){
  var now=new Date(), hour=now.getHours()+now.getMinutes()/60;
  solarPhase=solarMode==='auto'?solarPhaseForHour(hour):solarMode;
  var meta=SOLAR_META[solarPhase];
  var root=document.documentElement;
  root.setAttribute('data-solar',solarPhase);
  /* El astro recorre su arco: el sol de 6 a 20, la luna de 21 a 6. */
  var shownHour=solarMode==='auto'?hour:meta.hour, ax, ay;
  if(solarPhase==='night'){
    var nh=shownHour>=21?shownHour-21:shownHour+3; /* 0..9 */
    ax=12+nh/9*76; ay=30-Math.sin(nh/9*Math.PI)*19;
  }else{
    var dh=Math.max(0,Math.min(1,(shownHour-6)/14));
    ax=10+dh*80; ay=34-Math.sin(dh*Math.PI)*24;
  }
  root.style.setProperty('--sun-x',ax.toFixed(1)+'%');
  root.style.setProperty('--sun-y',ay.toFixed(1)+'%');
  var vp=document.getElementById('map-viewport');
  if(vp){vp.classList.remove('time-dusk','time-night');
    if(solarPhase==='dusk')vp.classList.add('time-dusk');
    if(solarPhase==='night')vp.classList.add('time-night');}
  var hh=String(now.getHours()).padStart(2,'0'), mm=String(now.getMinutes()).padStart(2,'0');
  var title=document.getElementById('solar-title'), sub=document.getElementById('solar-sub'), icon=document.getElementById('solar-icon');
  if(title)title.textContent=(solarMode==='auto'?'Auto · ':'Manual · ')+meta.label;
  if(sub)sub.textContent=solarMode==='auto'?('Según tu hora · '+hh+':'+mm):('Fijado por ti · tu hora es '+hh+':'+mm);
  if(icon)icon.innerHTML=ico(meta.icon);
  var seg=document.getElementById('solar-seg');
  if(seg){var btns=seg.querySelectorAll('button');
    for(var i=0;i<btns.length;i++){var b=btns[i];
      var on=b.getAttribute('data-solar-mode')==='auto'?solarMode==='auto':solarMode===b.getAttribute('data-solar-phase');
      b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');}}
  var cr=document.getElementById('coord-readout');
  if(cr&&!hasSel)cr.textContent=meta.climate+' · Kanto';
  if(announce)showToast(solarMode==='auto'?('Ciclo solar automático · '+meta.label+' según tu hora'):('Kanto a la hora: '+meta.label+' · pulsa Auto para seguir tu reloj'));
}
(function(){
  var seg=document.getElementById('solar-seg');if(!seg)return;
  seg.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    solarMode=b.getAttribute('data-solar-mode')==='auto'?'auto':b.getAttribute('data-solar-phase');
    applySolar(true);
  });
  applySolar(false);
  setInterval(function(){if(solarMode==='auto')applySolar(false)},60000);
})();
document.getElementById('hab-back').addEventListener('click',backToMap);
document.getElementById('hab-prev').addEventListener('click',function(){cycle(-1)});
document.getElementById('hab-next').addEventListener('click',function(){cycle(1)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&habitatOpen)backToMap()});
/* Dentro de la ficha: ←/→ cambian de especie sin salir del hábitat, y tocar
   la especie la hace saltar y hacer oír su grito real. */
document.addEventListener('keydown',function(e){
  if(!habitatOpen)return;
  var t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;
  if(e.key==='ArrowRight'){e.preventDefault();cycle(1)}
  else if(e.key==='ArrowLeft'){e.preventDefault();cycle(-1)}
});
(function(){
  /* Tocar la zona del sprite animado: el sprite salta dentro del
     render WebGL (HabStage.hop) y suena el grito real de la especie. */
  var wrap=document.getElementById('hab-poke-wrap');
  if(!wrap)return;
  function pokeTap(){
    if(!habitatOpen)return;
    if(window.HabStage&&HabStage.hop)HabStage.hop();
    playCry(selPoke());
  }
  wrap.addEventListener('click',pokeTap);
  wrap.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pokeTap()}});
})();
var ltoggles=document.querySelectorAll('[data-layer]');
for(var li=0;li<ltoggles.length;li++){ltoggles[li].addEventListener('click',function(){var mvp=document.getElementById('map-viewport');var layer=this.getAttribute('data-layer');var cls=layer==='zones'?'hide-zones':(layer==='route'?'hide-route':'hide-clouds');var hidden=mvp.classList.toggle(cls);this.classList.toggle('on',!hidden);showToast('Capa '+layer+(hidden?' oculta':' visible'))})}

detailEl.addEventListener('pointerdown',function(e){e.stopPropagation()});
/* Nada de lo dibujado o colocado en la ficha (ni en el mapa) se puede
   arrastrar como imagen fantasma al hacer clic y mantener con el ratón:
   se cancela cualquier inicio de arrastre dentro de esas zonas. */
document.addEventListener('dragstart',function(e){var t=e.target;if(t&&t.closest&&(t.closest('.habitat-view')||t.closest('.map-frame')))e.preventDefault()});
(function(){
  var vp=document.getElementById('map-viewport'),world=document.getElementById('map-world');if(!vp||!world)return;
  var drag=false,sx=0,sy=0,ox=0,oy=0,moved=false;
  var pointers={},pinch=null;
  /* v42 — EL TAP EN UN PIN ABRE SU FICHA, SIEMPRE.
     Causa raíz del bug: se capturaba el puntero en el viewport en
     el pointerdown, y la captura retargeta también el click al
     viewport: el botón-pin nunca recibía su click y tocar un
     Pokémon no hacía nada. Ahora la captura solo se toma cuando
     el gesto ya es arrastre o pellizco (cuando el click debe
     suprimirse de todos modos), y el tap se resuelve aquí mismo,
     en el pointerup, sin depender de que el click sobreviva al
     gesto: pin tocado + poco desplazamiento + toque breve =
     vuelo a su ficha. El click del pin queda para teclado. */
  var downPin=null,downAt=0,downX=0,downY=0,captured={};
  function ptrList(){return Object.keys(pointers).map(function(k){return pointers[k]})}
  function capture(id){if(!captured[id]&&vp.setPointerCapture){try{vp.setPointerCapture(id);captured[id]=true}catch(err){}}}
  vp.addEventListener('pointerdown',function(e){
    if(habitatOpen||e.target.closest('.detail')||e.target.closest('.habitat-view')||e.target.closest('.m-map-tools'))return;
    pointers[e.pointerId]={x:e.clientX,y:e.clientY};
    var list=ptrList();
    if(list.length===2){
      downPin=null;
      Object.keys(pointers).forEach(function(k){capture(+k)});
      var r=vp.getBoundingClientRect();
      var mx=(list[0].x+list[1].x)/2-r.left,my=(list[0].y+list[1].y)/2-r.top;
      pinch={d:Math.hypot(list[0].x-list[1].x,list[0].y-list[1].y)||1,scale:mapScale,
        wx:(mx-mapOff.x)/mapScale,wy:(my-mapOff.y)/mapScale};
      drag=false;moved=true;atHome=false;world.style.transition='none';
    }else{
      drag=true;moved=false;sx=e.clientX;sy=e.clientY;ox=mapOff.x;oy=mapOff.y;world.style.transition='none';
      downX=e.clientX;downY=e.clientY;downAt=Date.now();
      downPin=(e.target.closest&&e.target.closest('.map-pin'))||null;
    }
  });
  vp.addEventListener('pointermove',function(e){
    if(!pointers[e.pointerId])return;
    pointers[e.pointerId]={x:e.clientX,y:e.clientY};
    var list=ptrList();
    if(pinch&&list.length>=2){
      var r=vp.getBoundingClientRect();
      var mx=(list[0].x+list[1].x)/2-r.left,my=(list[0].y+list[1].y)/2-r.top;
      var d=Math.hypot(list[0].x-list[1].x,list[0].y-list[1].y)||1;
      mapScale=Math.max(fitScale(),Math.min(isMobileMap()?1.9:1.6,pinch.scale*d/pinch.d));
      mapOff.x=mx-pinch.wx*mapScale;mapOff.y=my-pinch.wy*mapScale;
      clampMapOff(vp);atFit=mapScale<=fitScale()*1.02;
      applyTransform(false);updateZoomLabel();return;
    }
    if(!drag)return;
    var dx=e.clientX-sx,dy=e.clientY-sy;
    if(Math.abs(dx)+Math.abs(dy)>9){if(!moved)capture(e.pointerId);moved=true;atHome=false;downPin=null}
    if(!moved)return;
    mapOff.x=ox+dx;mapOff.y=oy+dy;clampMapOff(vp);
    world.style.transition='none';
    world.style.transform='translate('+mapOff.x+'px,'+mapOff.y+'px) scale('+mapScale+')';
    syncCity();placeReticle();cullPins(vp);
  });
  function end(e){
    var wasPinch=!!pinch;
    if(e&&pointers[e.pointerId])delete pointers[e.pointerId];
    if(e&&captured[e.pointerId])delete captured[e.pointerId];
    if(wasPinch){
      if(ptrList().length<2)pinch=null;
      window.__suppressPinClick=Date.now()+350;
      downPin=null;
      var rest=ptrList();
      if(rest.length===1){drag=true;moved=true;sx=rest[0].x;sy=rest[0].y;ox=mapOff.x;oy=mapOff.y}
      else drag=false;
      placeReticle();return;
    }
    if(!drag){downPin=null;return}
    drag=false;
    if(moved){window.__suppressPinClick=Date.now()+350;downPin=null;placeReticle();return}
    /* Tap limpio: si empezó (o terminó) sobre un pin, a su ficha.
       Se suprime el click sintético posterior para no volar dos
       veces; el pin sigue siendo botón para teclado y lector. */
    var pin=downPin;downPin=null;
    if(!pin&&e&&typeof e.clientX==='number'&&document.elementFromPoint){
      var el=document.elementFromPoint(e.clientX,e.clientY);
      if(el&&el.closest)pin=el.closest('.map-pin');
    }
    var tapDist=e?Math.hypot(e.clientX-downX,e.clientY-downY):99;
    if(pin&&tapDist<14&&Date.now()-downAt<800){
      window.__suppressPinClick=Date.now()+450;
      flyToPokemon(+pin.getAttribute('data-id'));
      return;
    }
    if(e&&typeof e.clientX==='number'&&!(e.target&&e.target.closest&&e.target.closest('.map-pin'))){
      var r=vp.getBoundingClientRect();
      retWorld=[Math.max(30,Math.min(WORLD_W-30,(e.clientX-r.left-mapOff.x)/mapScale)),Math.max(30,Math.min(WORLD_H-30,(e.clientY-r.top-mapOff.y)/mapScale))];
      placeReticle();dropReticle();
    }
  }
  vp.addEventListener('pointerup',end);
  vp.addEventListener('pointercancel',function(e){
    if(e&&pointers[e.pointerId])delete pointers[e.pointerId];
    if(e&&captured[e.pointerId])delete captured[e.pointerId];
    if(ptrList().length<2)pinch=null;
    drag=false;moved=false;downPin=null;
  });
  vp.addEventListener('wheel',function(e){if(habitatOpen)return;e.preventDefault();var r=vp.getBoundingClientRect();zoomAt(e.clientX-r.left,e.clientY-r.top,mapScale*(e.deltaY<0?1.12:0.89))},{passive:false});
  vp.addEventListener('keydown',function(e){
    if(habitatOpen)return;
    if(!retWorld)retWorld=(POS[selected]||[640,375]).slice();
    var step=e.shiftKey?120:45,mv=false;
    if(e.key==='ArrowRight'){retWorld[0]=Math.min(WORLD_W-30,retWorld[0]+step);mv=true}
    else if(e.key==='ArrowLeft'){retWorld[0]=Math.max(30,retWorld[0]-step);mv=true}
    else if(e.key==='ArrowDown'){retWorld[1]=Math.min(WORLD_H-30,retWorld[1]+step);mv=true}
    else if(e.key==='ArrowUp'){retWorld[1]=Math.max(30,retWorld[1]-step);mv=true}
    else if(e.key==='Enter'){e.preventDefault();dropReticle();return}
    else return;
    e.preventDefault();placeReticle();hideReticle();
    var cr=document.getElementById('coord-readout');if(cr)cr.textContent='X '+String(Math.round(retWorld[0])).padStart(4,'0')+' · Y '+String(Math.round(retWorld[1])).padStart(4,'0');
  });
  var rzQueued=false;
  function onVpResize(){if(rzQueued)return;rzQueued=true;requestAnimationFrame(function(){rzQueued=false;handleResize()})}
  window.addEventListener('resize',onVpResize);
  window.addEventListener('orientationchange',onVpResize);
  if(window.ResizeObserver){try{new ResizeObserver(onVpResize).observe(vp)}catch(e){}}
})();
/* La diana es solo visual (pointer-events:none): se coloca con un clic o un
   arrastre sobre el territorio y con las flechas + Intro del teclado. Antes
   capturaba el puntero con un círculo de 124px sobre la especie fijada y
   bloqueaba los clics de los pines que quedaban debajo, sobre todo tras
   filtrar en la búsqueda. */
mapScale=fitScale();lastFit=fitScale();atFit=true;
function closeDrawers(){
  var ds=document.querySelectorAll('[data-drawer]');
  for(var i=0;i<ds.length;i++)ds[i].hidden=true;
  var bs=document.querySelectorAll('[data-drawer-btn]');
  for(var j=0;j<bs.length;j++)bs[j].setAttribute('aria-expanded','false');
}
function toggleDrawer(key){
  var target=document.querySelector('[data-drawer="'+key+'"]');
  var wasOpen=target&&!target.hidden;
  closeDrawers();
  if(target&&!wasOpen){
    target.hidden=false;
    var btn=document.querySelector('[data-drawer-btn="'+key+'"]');
    if(btn)btn.setAttribute('aria-expanded','true');
    if(key==='radar')refreshRadarBlips();
    if(key==='team')renderTeam();
  }
}
(function(){
  var brand=document.querySelector('.brand');if(brand)brand.innerHTML=ico('ball')+brand.textContent;
  var drawerIco={filters:'filter',zones:'map',team:'ball',radar:'grass',config:'settings'};
  var dbs=document.querySelectorAll('[data-drawer-btn]');
  for(var d=0;d<dbs.length;d++){(function(btn){
    btn.insertAdjacentHTML('afterbegin',ico(drawerIco[btn.getAttribute('data-drawer-btn')]||'ball'));
    btn.addEventListener('click',function(){toggleDrawer(btn.getAttribute('data-drawer-btn'))});
  })(dbs[d])}
  var closers=document.querySelectorAll('[data-close-drawer]');
  for(var c=0;c<closers.length;c++)closers[c].addEventListener('click',closeDrawers);
  document.addEventListener('pointerdown',function(e){
    if(e.target.closest('.drawer')||e.target.closest('.command'))return;
    closeDrawers();
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&document.querySelector('[data-drawer]:not([hidden])')){e.stopPropagation();closeDrawers()}
  },true);
  var fbtns2=document.querySelectorAll('[data-filter]');
  for(var i=0;i<fbtns2.length;i++){var f=fbtns2[i].getAttribute('data-filter');fbtns2[i].innerHTML=(f==='all'?ico('ball'):typeIco(f))+fbtns2[i].textContent}
  var lensIco={zones:['pin','Lugares'],route:['route','Ruta'],clouds:['cloud','Nubes']};
  var lenses=document.querySelectorAll('.lens[data-layer]');
  for(var j=0;j<lenses.length;j++){var li=lensIco[lenses[j].getAttribute('data-layer')]||['pin','Lugares'];lenses[j].innerHTML=ico(li[0])+li[1]}
  var sonar=document.getElementById('sonar2-btn');if(sonar)sonar.innerHTML=ico('radar')+'Sonar';
  var radarUse=document.getElementById('radar-use-btn');if(radarUse)radarUse.innerHTML=ico('grass')+'Usar Poké Radar';
  var fit=document.getElementById('zoom-fit2');if(fit)fit.innerHTML=ico('target')+'Mapa completo';
  var back=document.getElementById('hab-back');if(back)back.innerHTML=ico('map');
})();
renderCityLabels();renderStamps();renderTeam();
renderSelectors();layoutMapa(false);if(isMobileMap())homeMap(false);renderFieldLog(false);
if(journalRestored>1){
  logLine('Diario restaurado · <b>'+journalRestored+' especies</b> avistadas en este navegador · te quedan '+(151-journalRestored));
}else{
  logLine('Expedición lista · toca una especie en el mapa');
}
/* Reinicio deliberado del diario: dos toques, sin accidentes. */
(function(){
  var btn=document.getElementById('journal-reset');if(!btn)return;
  var armed=false,armTimer=null;
  btn.addEventListener('click',function(){
    if(!armed){
      armed=true;btn.classList.add('armed');btn.textContent='¿Seguro? Toca otra vez para borrar';
      armTimer=setTimeout(function(){armed=false;btn.classList.remove('armed');btn.textContent='Reiniciar diario'},3200);
      return;
    }
    clearTimeout(armTimer);armed=false;
    btn.classList.remove('armed');btn.textContent='Reiniciar diario';
    visited={};team=[];journalRestored=0;radarChain=0;lastRadarId=0;updateRadarChain();refreshRadarBlips();
    try{if(window.localStorage)localStorage.removeItem(JOURNAL_KEY)}catch(e){}
    renderTeam();renderSelectors();renderFieldLog(false);
    logLine('Diario reiniciado · la expedición empieza de cero');
    showToast('Diario borrado · ningún encuentro guardado');
  });
})();
/* ===== MÓVIL: etiquetas cortas, zoom de pulgar y hoja con snap ===== */
function mobileLabels(){
  var mob=isMobileMap();
  var names={filters:'Filtros',zones:'Zonas',team:'Equipo',radar:mob?'Radar':'Poké Radar',config:mob?'Ajustes':'Configuración'};
  var bs=document.querySelectorAll('[data-drawer-btn]');
  for(var i=0;i<bs.length;i++){var sp=bs[i].querySelector('span');if(sp)sp.textContent=names[bs[i].getAttribute('data-drawer-btn')]||sp.textContent}
  var inp=document.getElementById('demo-search');
  if(inp)inp.placeholder=mob?'Buscar especie o n.º':'Buscar… ej. char, 006, gengar';
  var back=document.getElementById('hab-back');
  if(back&&!back.innerHTML)back.innerHTML=ico('map');
  var fit=document.getElementById('m-zoom-fit');
  if(fit&&!fit.innerHTML)fit.innerHTML=ico('target');
}
mobileLabels();
window.addEventListener('resize',mobileLabels);
(function(){
  var zin=document.getElementById('m-zoom-in'),zout=document.getElementById('m-zoom-out'),zfit=document.getElementById('m-zoom-fit');
  function zoomStep(f){var vp=document.getElementById('map-viewport');if(!vp||habitatOpen)return;
    zoomAt(vp.clientWidth/2,vp.clientHeight/2,mapScale*f)}
  if(zin)zin.addEventListener('click',function(){zoomStep(1.38)});
  if(zout)zout.addEventListener('click',function(){zoomStep(1/1.38)});
  if(zfit)zfit.addEventListener('click',function(){closeDrawers();clearSelection();fitMap()});
})();
/* Hoja de datos con tres snap points: vistazo, lectura y estudio.
   Se arrastra desde el asa o se toca para ciclar; el héroe se
   reencaja en el hueco libre tras cada cambio. */
var sheetIx=0;
function sheetSnaps(){return[Math.max(0.085,80/window.innerHeight),window.innerHeight<=720?0.54:0.48,0.74]}
function setSheet(ratio){
  var hv=document.getElementById('habitat-view');if(!hv)return;
  var px=Math.round(window.innerHeight*ratio)+'px';
  hv.style.setProperty('--sheet-h',px);document.body.style.setProperty('--sheet-h',px);
  hv.classList.toggle('sheet-collapsed',ratio<0.16);
  hv.classList.toggle('sheet-open',ratio>=0.16);
  if(window.HabStage&&HabStage.relayout){HabStage.relayout();setTimeout(function(){HabStage.relayout()},480)}
}
(function(){
  var hd=document.getElementById('hab-data');if(!hd)return;
  var dragY=null,startH=0,moved=false,suppressClick=0;
  function curRatio(){var hv=document.getElementById('habitat-view');
    var v=hv?parseFloat(hv.style.getPropertyValue('--sheet-h')):0;
    return v?v/window.innerHeight:sheetSnaps()[sheetIx]}
  function cycle(){sheetIx=(sheetIx+1)%3;setSheet(sheetSnaps()[sheetIx])}
  hd.addEventListener('pointerdown',function(e){
    var grab=e.target.closest?e.target.closest('.sheet-grab'):null;
    if(!grab||!isMobileMap())return;
    dragY=e.clientY;startH=curRatio()*window.innerHeight;moved=false;
    var hv=document.getElementById('habitat-view');if(hv)hv.classList.add('sheet-dragging');
    if(grab.setPointerCapture)try{grab.setPointerCapture(e.pointerId)}catch(err){}
    e.preventDefault();
  });
  hd.addEventListener('pointermove',function(e){
    if(dragY==null)return;
    var dy=dragY-e.clientY;
    if(Math.abs(dy)>6)moved=true;
    if(!moved)return;
    var hv=document.getElementById('habitat-view');if(!hv)return;
    var h=Math.max(80,Math.min(window.innerHeight*0.78,startH+dy));
    hv.style.setProperty('--sheet-h',Math.round(h)+'px');
    document.body.style.setProperty('--sheet-h',Math.round(h)+'px');
    if(window.HabStage&&HabStage.relayout)HabStage.relayout();
  });
  function endDrag(){
    if(dragY==null)return;dragY=null;
    var hv=document.getElementById('habitat-view');if(hv)hv.classList.remove('sheet-dragging');
    suppressClick=Date.now()+350;
    if(!moved){cycle();return}
    var r=curRatio(),snaps=sheetSnaps(),best=0,bd=1e9;
    snaps.forEach(function(sn,i){var d=Math.abs(sn-r);if(d<bd){bd=d;best=i}});
    sheetIx=best;setSheet(snaps[best]);
  }
  hd.addEventListener('pointerup',endDrag);
  hd.addEventListener('pointercancel',endDrag);
  hd.addEventListener('click',function(e){
    if(!(e.target.closest&&e.target.closest('.sheet-grab')))return;
    if(Date.now()<suppressClick)return;
    if(isMobileMap())cycle();
  });
  window.addEventListener('resize',function(){
    var hv=document.getElementById('habitat-view');
    if(hv&&hv.style.getPropertyValue('--sheet-h'))setSheet(sheetSnaps()[sheetIx]);
  });
})();
setTimeout(function(){handleResize();sonarPulse()},450);

// Puente de globales para la isla Astro (antes var de script clásico).
Object.assign(window, { DATA, ico, showToast, envFor: typeof envFor !== 'undefined' ? envFor : undefined,
  flyToPokemon: typeof flyToPokemon !== 'undefined' ? flyToPokemon : undefined,
  openHabitat: typeof openHabitat !== 'undefined' ? openHabitat : undefined,
  renderDetail: typeof renderDetail !== 'undefined' ? renderDetail : undefined,
  selectPokemon: typeof selectPokemon !== 'undefined' ? selectPokemon : undefined,
  selPoke: typeof selPoke !== 'undefined' ? selPoke : undefined });
// app-3 lee window.shinyOn: getter sobre la variable viva de app-1.
Object.defineProperty(window, 'shinyOn', {
  configurable: true,
  get: function () { return shinyOn; },
  set: function (v: boolean) { shinyOn = v; },
});
