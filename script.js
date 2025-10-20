/* a. Crear un array productos con al menos 5 productos. Cada producto debe ser
un objeto con las propiedades: id, nombre, precio y stock. */
const productos = [
    { id: `1`, nombre: `Bolígrafo`, precio: `1500`, stock: 4 },
    { id: `2`, nombre: `Lápis`, precio: `500`, stock: 18 },
    { id: `3`, nombre: `Borrador`, precio: `700`, stock: 35 },
    { id: `4`, nombre: `Pegamento`, precio: `1900`, stock: 0 },
    { id: `5`, nombre: `Cuaderno`, precio: `5400`, stock: 62 },
    { id: `6`, nombre: `Marcador`, precio: `1200`, stock: 22 },
    { id: `7`, nombre: `Resaltador`, precio: `500`, stock: 14 },
    { id: `8`, nombre: `Agenda`, precio: `6300`, stock: 2 },
    { id: `9`, nombre: `Resma de hojas`, precio: `15000`, stock: 53 },
    { id: `10`, nombre: `Corrector`, precio: `2600`, stock: 49 }
];

/* b. Crear un array carrito vacío que guardará los productos seleccionados por el
usuario. */
const carrito = [];

// creamos un menú de opciones para mostrar al usuario
const menu = `1. Ver Productos \n 2. Agregar al Carrito\n 3. Eliminar Ultimo Producto \n 4. Ver Carrito\n 5. Total a Pagar \n 6. Cantidad de Stock\n 7. salir`;

// inicializamos cantidad para añadir al carrito
let cantidad = 1;

/* c. Crear funciones que permitan:
a. Agregar productos al carrito verificando stock(if). */
function agregar(opcion) {
    // buscamos si hay coincidencia en el array de productos
    const producto = productos.find(p => p.id === opcion);
    // guardamos el indice de la coincidencia 
    const indice = productos.findIndex(p => p.id === opcion);

    // verificamos stock
    if(producto.stock === 0){
        alert(`No hay stock de ${producto.nombre}`);
        return;
    }

    // si no existe coincidencia mostramos un alert al usuario con ese mensaje
    if(!producto) {
        alert(`producto inexistente`);
        return;
    } 
    // comprobamos si hay cargado un producto al carrito con el mismo id
    const existe = carrito.some(c => c.id === producto.id);

    // si no hay ningun producto con ese id lo agregamos
    if(!existe){
        const { nombre, precio } = producto; // desestructuramos
        carrito.push({ nombre, precio, cantidad }); // se agrega al carrito
        alert(`Se agrego ${nombre} al carrito - Precio: $${precio}`); // avisamos al usuario la carga
        // si ya hay cargado ese producto, sólo aumentamos el stock
    }else{
        alert(`Se agrego un nuevo item de ${nombre} al carrito - Precio: $${precio}`); // avisamos al usuario la carga de un nuevo item de ese producto
        carrito.cantidad++; // aumentamos el stock
    }

    // imicializamos stock y subtotal
    let mostrar = `🛒 Carrito:\n`;
    subtotal = 0;   

    // rrecorremos el carrito
    carrito.forEach(p => {
        const {nombre, precio, cantidad} = p; // desestructuramos
        subtotal = precio * cantidad; // calculamos el subtotal
        mostrar += `${nombre} $${precio} - Cantidad: ${cantidad} - Subtotal: $${subtotal}\n` // concatenamos para mostrar el carrito
    })

    // mostramos carrito
    alert(mostrar);

    // restamos stock al array original de productos
    productos[indice].stock--;
}

/* b. Eliminar el último producto agregado (pop()). */
function eliminar() {
    carrito.pop()
}

/* c. Mostrar productos y carrito usando forEach(). */
function mostrarProductos() {

    let mostrar = `🖋️ Productos:\n`
    productos.forEach(p => {
        const { id, nombre, precio, stock } = p
        mostrar += `${id}. ${nombre} $${precio} - Stock: ${stock}\n`;
    })

    alert(mostrar);
};

function mostrarCarrito() {
    // rrecorremos el carrito
    carrito.forEach(p => {
        const {nombre, precio, cantidad} = p; // desestructuramos
        subtotal = precio * cantidad; // calculamos el subtotal
        mostrar += `${nombre} $${precio} - Cantidad: ${cantidad} - Subtotal: $${subtotal}\n` // concatenamos para mostrar el carrito
    })

    // mostramos carrito
    alert(mostrar);
}

/* d. Calcular el total a pagar usando reduce(). */
function calcularTotal() {
    
    const total = carrito.reduce(acumulador, subtotal => {
        acumulador += subtotal;
    }, 0);

    alert(`${mostrarCarrito()}\n\nTotal: ${total}`);
}

/* e. Filtrar productos según stock usando switch-case. */


///////////////////////////////////////////para usar
/* >>>>>>>>>>>>>>>   const opciones = prompt(`Ingresa la opción dseada\n ${menu}`);   <<<<<<<<<<<<<<<<< */
///////////////////////////////////////////para usar