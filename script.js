let balon=document.getElementById("balon")
let potenciaBar=document.getElementById("potencia")
let marcador=document.getElementById("marcador")
let mensaje=document.getElementById("mensaje")
let nivelTxt=document.getElementById("nivel")

let arqueros=[
document.getElementById("gk1"),
document.getElementById("gk2"),
document.getElementById("gk3"),
document.getElementById("gk4"),
document.getElementById("gk5"),
document.getElementById("gk6"),
document.getElementById("gk7")
]

let potencia=0
let cargando=false
let disparando=false
let goles=0
let bloqueado=false
let nivel=1

/* NIVEL */

function actualizarNivel(){

nivel=Math.floor(goles/3)+1
if(nivel>7) nivel=7

nivelTxt.innerHTML="Nivel: "+nivel

arqueros.forEach((a,i)=>{

if(i<nivel){
a.style.display="block"
}else{
a.style.display="none"
}

})

}

/* MOVIMIENTO BALON */

document.addEventListener("keydown",(e)=>{

if(disparando) return

let pos=balon.offsetLeft

if(e.code==="ArrowLeft" && pos>10){
balon.style.left=(pos-25)+"px"
}

if(e.code==="ArrowRight" && pos<650){
balon.style.left=(pos+25)+"px"
}

if(e.code==="Space" && !cargando){

cargando=true
potencia=0

let carga=setInterval(()=>{

potencia+=2
potenciaBar.style.width=potencia+"%"

if(potencia>=100) potencia=100

if(!cargando) clearInterval(carga)

},20)

}

})

document.addEventListener("keyup",(e)=>{

if(e.code==="Space"){
cargando=false
disparar()
}

})

/* DISPARO */

function disparar(){

disparando=true

let velocidad=potencia/2

let intervalo=setInterval(()=>{

let top=balon.offsetTop
balon.style.top=(top-velocidad)+"px"

detectarChoque()

if(top<=0){
clearInterval(intervalo)
verificarGol()
}

},20)

}

/* CHOQUE */

function detectarChoque(){

let ball=balon.getBoundingClientRect()

for(let a of arqueros){

if(a.style.display=="none") continue

let k=a.getBoundingClientRect()

if(
ball.left<k.right &&
ball.right>k.left &&
ball.top<k.bottom &&
ball.bottom>k.top
){

bloqueado=true
mensaje.innerHTML="🧤 ATAJADA"

}

}

}

/* MOVIMIENTO ARQUEROS */

/* arquero del arco (solo dentro del arco) */

let dir1=1

setInterval(()=>{

let a=arqueros[0]

if(a.style.display=="none") return

let pos=a.offsetLeft

if(pos>420) dir1=-1
if(pos<240) dir1=1

a.style.left=pos+3*dir1+"px"

},20)

/* otros arqueros */

function moverArquero(arq,vel){

let dir=1

setInterval(()=>{

if(arq.style.display=="none") return

let pos=arq.offsetLeft

if(pos>620) dir=-1
if(pos<10) dir=1

arq.style.left=pos+vel*dir+"px"

},20)

}

moverArquero(arqueros[1],6)
moverArquero(arqueros[2],8)
moverArquero(arqueros[3],10)
moverArquero(arqueros[4],12)
moverArquero(arqueros[5],14)
moverArquero(arqueros[6],16)

/* VERIFICAR GOL */

function verificarGol(){

let ball=balon.getBoundingClientRect()
let goal=document.getElementById("arco").getBoundingClientRect()

if(!bloqueado && ball.left>goal.left && ball.right<goal.right){

mensaje.innerHTML="⚽ GOOOOOL"
goles++
marcador.innerHTML="⚽ Goles: "+goles

actualizarNivel()

}else if(bloqueado){

mensaje.innerHTML="🧤 ATAJADO"

}else{

mensaje.innerHTML="❌ AFUERA"

}

reset()

}

/* RESET */

function reset(){

setTimeout(()=>{

balon.style.left="330px"
balon.style.bottom="20px"
balon.style.top=""
potencia=0
potenciaBar.style.width="0%"
mensaje.innerHTML=""
disparando=false
bloqueado=false

},2000)

}

actualizarNivel()