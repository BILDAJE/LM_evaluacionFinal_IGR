let flota = []
let modoVista = 0


function agregarVehiculo(){

let matricula = document.getElementById("matricula").value
let modelo = document.getElementById("modelo").value
let precio = Number(document.getElementById("precio").value)
let itv = new Date(document.getElementById("itv").value)

	if(precio < 0){
		alert("El precio no puede ser negativo")
		return
	}


	if(!validarMatriculaEmpresa(matricula)){
		alert("Matrícula incorrecta")
		return
	}

	for(let coche of flota){
		if(coche.matricula == matricula){
			alert("La matrícula ya existe")
		return
	}
}

let coche = {
matricula: matricula,
modelo: modelo,
precio: precio,
itv: itv
}

flota.push(coche)

escribirTabla()
}

function escribirTabla(){

	let cuerpo = document.getElementById("tablaCoches")
	cuerpo.innerHTML = ""

	let hoy = new Date()

		for(let i=0;i<flota.length;i++){

let coche = flota[i]
let mostrar = true

	if(modoVista==1){
	if(coche.precio <= 50){
		mostrar=false
	}
}

	if(modoVista==2){

	let dif = hoy - coche.itv
	let dias = Math.trunc(dif/(1000*60*60*24))

	if(dias < 365){
		mostrar=false
	}
}

if(mostrar){

	cuerpo.innerHTML +=
	"<tr>"+
	"<td>"+coche.matricula+"</td>"+
	"<td>"+coche.modelo+"</td>"+
	"<td>"+coche.precio+"€</td>"+
	"<td>"+formatearFecha(coche.itv)+"</td>"+
	"<td>"+
	"<button onclick='renovarITV("+i+")'>Renovar ITV</button>"+
	"<button onclick='eliminarVehiculo("+i+")'>Eliminar</button>"+
	"</td>"+
	"</tr>"
	}
}

calcularTotal()
}


function eliminarVehiculo(indice){

let clave = prompt("Introduzca la matrícula para eliminar")

if(clave == flota[indice].matricula){

flota.splice(indice,1)

escribirTabla()

}else{
	alert("Matrícula incorrecta")
	}
}


function renovarITV(indice){
		flota[indice].itv = new Date()
		escribirTabla()
}


function calcularTotal(){

	let total = 0
	let hoy = new Date()

		for(let coche of flota){
			let mostrar = true

	if(modoVista==1){
	if(coche.precio <= 50){
		mostrar=false
	}
}

	if(modoVista==2){

	let dif = hoy - coche.itv
	let dias = Math.trunc(dif/(1000*60*60*24))

	if(dias < 365){
	mostrar=false
	}
}

	if(mostrar){
	total += coche.precio
	}
}

document.getElementById("total").innerText = total + " €"
}


function filtro(opcion){
	modoVista = opcion
	escribirTabla()
	}

function formatearFecha(fecha){

	let d = fecha.getDate()
	let m = fecha.getMonth()+1
	let y = fecha.getFullYear()

	return d + "/" + m + "/" + y
}

