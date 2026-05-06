let nombre=document.getElementById("nombre")
let dpi=document.getElementById("dpi")
let correo=document.getElementById("correo")
let boton=document.getElementById("boton")
let caja=document.getElementById("caja")
let arreglo=[]

boton.addEventListener("click",mostrar)

function mostrar (){

     let nombre1=nombre.value
     let dpi1=dpi.value
     let correo1=correo.value

    const objeto = {
        n:nombre1,
        d:dpi1,
        c:correo1
    }
    arreglo.push(objeto)

    caja.innerHTML=caja.innerHTML+
    `<div>
    <p>${objeto.n}</p>
    <p>${objeto.d}</p>
    <p>${objeto.c}</p>
    <hr>
    </div>`
    
}