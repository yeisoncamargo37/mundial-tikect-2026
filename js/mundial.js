let carrito =[]

// Lista de partidos disponibles
const eventcalendar = [
    {partido: "Colombia vs Portugal", estadio: "Mercedes-Benz stadium", fecha: "14/06/2026", hora: "18:00"},
    {partido: "Brasil vs Marruecos", estadio: "Hard rock stadium", fecha: "15/06/2026", hora: "18:00"},
    {partido: "Japon vs Países bajos", estadio: "Estadio Azteca", fecha: "17/06/2026", hora: "18:00"},
    {partido: "Mexico vs Sudáfrica", estadio: "Estadio Guadalajara", fecha: "18/06/2026", hora: "18:00"},
    {partido: "Uzbekistan vs RD congo", estadio:"Toronto stadium", fecha: "12/06/2026", hora: "18:00"},
    {partido: "alemania vs Curazao", estadio:"BC Place", fecha: "13/06/2026", hora: "18:00"}

]

const select = document.getElementById("partidos")
const info = document.getElementById("info-partidos") 

// Escuchamos cuando el usuario cambia el partido seleccionado 
select.addEventListener('change', () => {
    const selection = select.value 

    const partido = eventcalendar.find(
        evento => evento.partido.toLowerCase() === selection
    )

    if (partido) {
    info.innerHTML = `
      <p>Estadio: ${partido.estadio}</p>
      <p>Fecha: ${partido.fecha}</p>
      <p>Hora: ${partido.hora}</p>
    `;
  } else {
    info.innerHTML = "";
  }
}
)



// FUNCIÓN GUARDAR
function guardar(){

      if (!validar()) {
        return; // Si hay errores, detiene la ejecución
    }

    const nombre = document.querySelector("#nombre").value 
    const nIdentificacion = Number(document.querySelector("#nIdentificacion").value)
    const correo = document.querySelector("#correo").value 
    const partido = document.querySelector("#partidos").value
    const tribunas = document.querySelector("#tribunas").value
    const entradas = Number(document.querySelector("#entradas").value)

    const partidoEncontrado = eventcalendar.find(
        evento => evento.partido.toLowerCase() === partido
    )


 // Creamos el objeto tiquete con todos los datos del formulario    
    const tiquete = {
    nombre: nombre,
    nIdentificacion: nIdentificacion,
    correo: correo,
    partido: partidoEncontrado.partido,
    estadio: partidoEncontrado.estadio,
    fecha: partidoEncontrado.fecha,
    hora: partidoEncontrado.hora,
    tribunas: tribunas,
    entradas: entradas,
    }

   carrito.push(tiquete)
   localStorage.setItem("carrito", JSON.stringify(carrito))
   mostrarcarrito()
   document.getElementById("formulario").reset();
   document.getElementById("mensajeError").textContent = "";
   

}
// Verifica que todos los campos obligatorios tengan datos correctos
function validar() {
    const nombre = document.querySelector("#nombre").value.trim();
    const nIdentificacion = document.querySelector("#nIdentificacion").value.trim();
    const correo = document.querySelector("#correo").value.trim();
    const entradas = Number(document.querySelector("#entradas").value);

    const mensajeError = document.querySelector("#mensajeError");

    mensajeError.textContent = ""; // Limpia errores anteriores

    if (nombre === "") {
        mensajeError.textContent = "El nombre es obligatorio";
        return false;
    }

    if (nIdentificacion === "" || Number(nIdentificacion) === 0) {
        mensajeError.textContent = "El número de cédula es obligatorio";
        return false;
    }

    if (correo === "") {
        mensajeError.textContent = "El correo es obligatorio";
        return false;
    }

    if (entradas === 0) {
        mensajeError.textContent = "El número de entradas es obligatorio";
        return false;
    }

    return true;
}


// FUNCIÓN MOSTRARCARRITO
function mostrarcarrito(){
    let contenido = ""
    carrito.forEach(function(item,posicion){
        const total = precios(item.tribunas, item.entradas)
        contenido += `
        <p>Nombre: ${item.nombre}</p>
        <p>Cedula: ${item.nIdentificacion}</p>
        <p>Correo: ${item.correo}</p>
        <p>Partido: ${item.partido}</p>
        <p>Estadio: ${item.estadio}</p>
        <p>Fecha: ${item.fecha}</p>
        <p>hora: ${item.hora}</p>
        <p>Tribuna: ${item.tribunas}</p>
        <p>Entradas: ${item.entradas}</p>
        <p>total: $${total}</p>
        <button onclick="eliminar(${posicion})">Eliminar</button>
        <button onclick="imprimir(${posicion})">Imprimir</button>
        <hr>
      `
    })

document.getElementById("lista").innerHTML = contenido
}

// FUNCIÓN PRECIOS
function precios(tribunas,entradas){

    let precio = 0

    if(tribunas === "Tribuna oriental"){
        precio = 900000
    } else if( tribunas ==="Tribuna occidental"){
        precio = 750000
    } else if( tribunas ==="Tribuna norte"){
        precio = 500000
    } else if( tribunas ==="Tribuna sur"){
        precio = 350000
    } else if( tribunas ==="Tribuna vip"){
        precio = 1250000
    }

    const total = precio * entradas
    return total    
}
// FUNCIÓN ELIMINAR
function eliminar(posicion){
    carrito.splice(posicion,1)
    localStorage.setItem("carrito", JSON.stringify(carrito))
    mostrarcarrito()
}
//bloquea letras con codigo regex
const inputCedula = document.getElementById('nIdentificacion');

inputCedula.addEventListener('keydown', function(tecla) {
  const teclas_permitidas = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'];
  if (teclas_permitidas.includes(tecla.key)) return;
  if (!/[0-9]/.test(tecla.key)) tecla.preventDefault();
});

const inputEntradas = document.getElementById('entradas');

inputEntradas.addEventListener('keydown', function(tecla) {
  const teclas_permitidas = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'];
  if (teclas_permitidas.includes(tecla.key)) return;
  if (!/[0-9]/.test(tecla.key)) tecla.preventDefault();
});

function imprimir(posicion) {
    const item = carrito[posicion]             // buscamos la entrada correcta
    const total = precios(item.tribunas, item.entradas)  // calculamos su total

    let ventanaImpresion = window.open()

    ventanaImpresion.document.write(`
        <html>
        <head>
            <title>MUNDUAL FIFA 2026</title>
            <link rel="stylesheet" href="css/style.css">
        </head>
        <body>
        <div class="boleta">
            <h2>Detalles del partido</h2>
            <p>Partido: ${item.partido}</p>
            <p>Estadio: ${item.estadio}</p>
            <p>Fecha: ${item.fecha}</p>
            <p>hora: ${item.hora}</p>
            <p>Tribuna: ${item.tribunas}</p>
            <p>Entradas: ${item.entradas}</p>
            <p>Total: $${total}</p>
        </div>    
        </body>
        </html>
    `)

    ventanaImpresion.document.close()
    ventanaImpresion.print()
    ventanaImpresion.close()
}



// CARGA INICIAL
const guardado = localStorage.getItem("carrito")
if(guardado){
    carrito = JSON.parse(guardado)
    mostrarcarrito()
}

