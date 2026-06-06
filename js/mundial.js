let carrito =[]

// FUNCIÓN GUARDAR
function guardar(){
    const nombre = document.querySelector("#nombre").value 
    const nIdentificacion = Number(document.querySelector("#nIdentificacion").value)
    const correo = document.querySelector("#correo").value 
    const partidos = document.querySelector("#partidos").value
    const estadios = document.querySelector("#estadios").value
    const calendario = document.querySelector("#calendario").value
    const tribunas = document.querySelector("#tribunas").value
    const entradas = Number(document.querySelector("#entradas").value)

// FUNCIÓN VALIDAR
    if(nombre ===""){
        alert('el nombre es obligatorio')
        return false
    }

     if(nIdentificacion ===0){
        alert('el numero cedula es obligatorio')
        return false
    }
    
     if(correo ===""){
        alert('el correo es obligatorio')
        return false
    }
    if(entradas === 0){
        alert('el numero es obligatorio')
        return false
    }

 // Creamos el objeto tiquete con todos los datos del formulario    
    const tiquete = {
    nombre: nombre,
    nIdentificacion: nIdentificacion,
    correo: correo,
    partidos: partidos,
    estadios: estadios,
    calendario: calendario,
    tribunas: tribunas,
    entradas: entradas,
    }

   carrito.push(tiquete)
   localStorage.setItem("carrito", JSON.stringify(carrito))
   mostrarcarrito()
   document.getElementById("formulario").reset()

    return true  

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
        <p>Partido: ${item.partidos}</p>
        <p>Estadio: ${item.estadios}</p>
        <p>Fecha: ${item.calendario}</p>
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

inputCedula.addEventListener('keydown', function(e) {
  const teclas_permitidas = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'];
  if (teclas_permitidas.includes(e.key)) return;
  if (!/[0-9]/.test(e.key)) e.preventDefault();
});

const inputEntradas = document.getElementById('entradas');

inputEntradas.addEventListener('keydown', function(e) {
  const teclas_permitidas = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'];
  if (teclas_permitidas.includes(e.key)) return;
  if (!/[0-9]/.test(e.key)) e.preventDefault();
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
            <p>Partido: ${item.partidos}</p>
            <p>Estadio: ${item.estadios}</p>
            <p>Fecha: ${item.calendario}</p>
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

