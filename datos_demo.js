(function(){
  const destinos=[
    {nombre:"Chos Malal",zona:"Alto Neuquén",circuitos:["Cerro de la Virgen","Área Natural Tromen"]},
    {nombre:"Caviahue–Copahue",zona:"Alto Neuquén",circuitos:["Volcán Copahue","Cascadas del Agrio"]},
    {nombre:"Añelo",zona:"Vaca Muerta",circuitos:["Bardas de Añelo","Sendero de los Cañadones"]},
    {nombre:"Rincón de los Sauces",zona:"Vaca Muerta",circuitos:["Cañadón del Colorado","Mirador de las Bardas"]},
    {nombre:"Villa Pehuenia–Moquehue",zona:"Del Pehuén",circuitos:["Volcán Batea Mahuida","Cinco Lagunas"]},
    {nombre:"Aluminé",zona:"Del Pehuén",circuitos:["Cerro Tindirica","Sendero Ruca Choroy"]},
    {nombre:"Cutral Co",zona:"De la Comarca",circuitos:["Circuito de las Bardas","Mirador de la Comarca"]},
    {nombre:"Plaza Huincul",zona:"De la Comarca",circuitos:["Sendero del Petróleo","Barda Colorada"]},
    {nombre:"Neuquén capital",zona:"Confluencia",circuitos:["Balcón del Valle","Parque Norte"]},
    {nombre:"Plottier",zona:"Confluencia",circuitos:["Sendero Costero","Bardas de Plottier"]},
    {nombre:"Villa El Chocón",zona:"Del Limay",circuitos:["Cañadón Escondido","Costa de los Dinosaurios"]},
    {nombre:"Piedra del Águila",zona:"Del Limay",circuitos:["Mirador del Limay","Bardas del Águila"]},
    {nombre:"San Martín de los Andes",zona:"Lagos del Sur",circuitos:["Mirador Bandurrias","Cerro Colorado"]},
    {nombre:"Villa La Angostura",zona:"Lagos del Sur",circuitos:["Bosque de Arrayanes","Cerro Belvedere"]}
  ];
  const residencias=["Neuquén","Buenos Aires","Río Negro","CABA","Córdoba","Santa Fe","Chile","Mendoza"];
  const companias=["Pareja","Familia","Amigos","Solo/a","Grupo organizado"];
  const motivos=["Naturaleza y paisaje","Desafío personal","Actividad física","Compartir con otros","Fotografía","Interés ambiental o geológico"];
  const rating=(i,o)=>Math.max(2,Math.min(5,3+((i*7+o*11)%3)+((i+o)%9===0?-1:0)));
  const rows=[];
  for(let i=0;i<420;i++){
    const d=destinos[i%destinos.length],circuito=d.circuitos[Math.floor(i/destinos.length)%d.circuitos.length];
    rows.push({id:`TRK-${String(i+1).padStart(4,"0")}`,fecha:`2026-${String(1+(i%8)).padStart(2,"0")}-${String(1+(i*3)%28).padStart(2,"0")}`,zona:d.zona,destino:d.nombre,circuito,
      tipoRecorrido:["Sendero corto","Media jornada","Jornada completa","Ascenso"][i%4],residencia:residencias[(i*3+i%5)%residencias.length],edad:18+((i*7)%55),genero:["Mujer","Varón","No binario","Prefiere no responder"][i%4],primeraVisita:i%5<3?"Sí":"No",compania:companias[(i*2+i%3)%companias.length],grupo:1+(i%6),noches:i%8===0?0:1+(i%7),alojamiento:["Hotel u hostería","Cabaña o departamento","Camping","Hostel","Familiares o amigos","Sin pernocte"][(i*5)%6],transporte:["Vehículo particular","Ómnibus","Transfer o excursión","Vehículo alquilado"][i%4],motivacion:motivos[(i*5+i%2)%motivos.length],fuente:["Redes sociales","Familiares o amigos","Sitio web oficial","Buscador web","Oficina de turismo","Prestador o guía"][i%6],modalidad:["Sin guía","Con guía","Grupo coordinado"][(i*2)%3],cumplimiento:["Completo","Parcial","No completó"][i%10<8?0:(i%2?1:2)],gasto:28000+((i*13750)%190000),valoraciones:{informacion:rating(i,1),senalizacion:rating(i,2),estado:rating(i,3),seguridad:rating(i,4),limpieza:rating(i,5),servicios:rating(i,6),experiencia:rating(i,7)}});
  }
  window.DEMANDA_MULTIDESTINO=rows;
})();
