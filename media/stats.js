/* Registro de actividad del juego (Firestore REST, sin librerías). Solo guarda:
   tipo de evento, letra del agente, nº de intento, un id aleatorio del dispositivo,
   si es móvil u ordenador y la hora. Nada de nombres ni datos personales. */
(function(){
  var URL='https://firestore.googleapis.com/v1/projects/gitocorp-4dec7/databases/(default)/documents/dosc_eventos?key=AIzaSyDa6K3Yoal8GZsJr-jSjGuxoDSSIpbO5_0';
  function disp(){try{var d=localStorage.getItem('dosc-disp');if(!d){d=Math.random().toString(36).slice(2,8).toUpperCase();localStorage.setItem('dosc-disp',d);}return d;}catch(e){return 'ANON';}}
  function esMaster(){try{return localStorage.getItem('dosc-master')==='1';}catch(e){return false;}}
  window.doscLog=function(tipo,agente,intento,forzar){
    if(esMaster()&&!forzar)return;
    try{
      var f={tipo:{stringValue:tipo},agente:{stringValue:agente||'-'},intento:{integerValue:String(intento||0)},
             disp:{stringValue:disp()},plat:{stringValue:/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?'movil':'ordenador'},
             t:{timestampValue:new Date().toISOString()}};
      return fetch(URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:f}),keepalive:true}).catch(function(){});
    }catch(e){}
  };
})();
