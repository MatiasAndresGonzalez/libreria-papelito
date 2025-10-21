/* a. Crear un array productos con al menos 5 productos. Cada producto debe ser un objeto con las propiedades: id, nombre, precio y stock. */
const productos = [
  { id: 1, nombre: `Bolígrafo`, precio: 1500, stock: 4 },
  { id: 2, nombre: `Lápis`, precio: 500, stock: 18 },
  { id: 3, nombre: `Borrador`, precio: 700, stock: 35 },
  { id: 4, nombre: `Pegamento`, precio: 1900, stock: 0 },
  { id: 5, nombre: `Cuaderno`, precio: 5400, stock: 62 },
  { id: 6, nombre: `Marcador`, precio: 1200, stock: 22 },
  { id: 7, nombre: `Resaltador`, precio: 500, stock: 14 },
  { id: 8, nombre: `Agenda`, precio: 6300, stock: 2 },
  { id: 9, nombre: `Resma de hojas`, precio: 15000, stock: 53 },
  { id: 10, nombre: `Corrector`, precio: 2600, stock: 49 },
];

/* b. Crear un array carrito vacío que guardará los productos seleccionados por el
usuario. */
const carrito = [];

/* creamos un menú de opciones para mostrar al usuario */
const menu = `1. Ver Productos\n2. Agregar al Carrito\n3. Eliminar Ultimo Producto\n4. Ver Carrito\n5. Total a Pagar \n6. Cantidad de Stock\n7. salir`;



/* c. Crear funciones que permitan:
a. Agregar productos al carrito verificando stock(if). */
function agregar(opcion) {
  // buscamos si hay coincidencia en el array de productos
  const producto = productos.find((p) => p.id === opcion);
  // guardamos el indice de la coincidencia
  const indice = productos.findIndex((p) => p.id === opcion);

  // si no existe coincidencia mostramos un alert al usuario con ese mensaje
  if (!producto) {
    alert(`producto inexistente`);
    return;
  }

  // verificamos stock
  if (producto.stock === 0) {
    alert(`No hay stock de ${producto.nombre}`);
    return;
  }

  // comprobamos si hay cargado un producto al carrito con el mismo id
  const existe = carrito.some((c) => c.id === opcion);

  // si no hay ningun producto con ese id lo agregamos
  if (!existe) {
    let subtotal = 0;

    const { id, nombre, precio } = producto; // desestructuramos
    subtotal += precio;
    carrito.push({ id, nombre, precio, cantidad: 1, subtotal }); // se agrega al carrito
    alert(`Se agrego ${nombre} al carrito - Precio: $${precio}`); // avisamos al usuario la carga
    // si ya hay cargado ese producto, sólo aumentamos el stock
  }else {
    const index = carrito.findIndex(p => p.id === opcion);
    const { nombre, precio } = producto; // desestructuramos
    
    carrito[index].cantidad++; // aumentamos el stock
    alert(
      `Se agrego un nuevo item de ${nombre} al carrito - Precio: $${precio}`
    ); // avisamos al usuario la carga de un nuevo item de ese producto
  }

  // imicializamos stock y subtotal
  let mostrar = `🛒 Carrito:\n`;

  // rrecorremos el carrito
  carrito.forEach((p) => {
    const { nombre, precio, cantidad } = p; // desestructuramos
    subtotal = precio * cantidad; // calculamos el subtotal
    p.subtotal = subtotal;
    // estructuramos el mensaje
    mostrar += `${nombre} $${precio} - Cantidad: ${cantidad} - Subtotal: $${subtotal}\n`; // concatenamos para mostrar el carrito
  });

  // mostramos carrito
  alert(mostrar);

  // restamos stock al array original de productos
  productos[indice].stock--;
};

/* b. Eliminar el último producto agregado (pop()). */
function eliminar() {
  /* validamos que el carrito no esté vacío, de lo contrario retornamos */
  if(carrito.length === 0) {
    alert(`El carrito está vacio`)
    return;
  }

  /* eliminamos ultimo producto y lo guardamos en una constante */
  const productoEliminado = carrito.pop();

  /* buscamos el incice del producto eliminado en el array de productos original y lo guardamos */
  const indice = productos.findIndex((p) => p.id === productoEliminado.id);

  /* mostramos al usuario el producto que se elimino y mostramos además el carrito */
  alert(`Se eliminó ${productoEliminado.nombre} del carrito `);
  // mostrarCarrito();

  /* devolvemos el stock al array productos original */
  productos[indice].stock += productoEliminado.cantidad;
};

/* c. Mostrar productos y carrito usando forEach(). */
function mostrarProductos() {
  let mostrar = `🖋️ Productos:\n`;

  productos.forEach((p) => {
    const { id, nombre, precio, stock } = p;
    mostrar += `${id}. ${nombre} $${precio} - Stock: ${stock}\n`;
  });

  alert(mostrar);
};

function mostrarCarrito() {
  /* validamos que el carrito no esté vacío, de lo contrario retornamos */
  if(carrito.length === 0) {
    alert(`🛒 El carrito está vacio`)
    return;
  }

  // inicializamos un mensaje
  let mostrar = `🛒 Carrito:\n`;

  // rrecorremos el carrito
  carrito.forEach((p) => {
    const { nombre, precio, cantidad } = p; // desestructuramos
    //subtotal = precio * cantidad; // calculamos el subtotal
    // estructuramos el mensaje
    mostrar += `${nombre} $${precio} - Cantidad: ${cantidad} - Subtotal: $${subtotal}\n`; // concatenamos para mostrar el carrito
  });

  // mostramos carrito
  alert(mostrar);
};

/* d. Calcular el total a pagar usando reduce(). */
function calcularTotal() {
  const total = carrito.reduce((acumulador, p) => {
    return acumulador + p.subtotal;
  }, 0);

  let mostrar = `🛒 Carrito:\n`;

  // rrecorremos el carrito
  carrito.forEach((p) => {
    const { nombre, precio, cantidad } = p; // desestructuramos
    //subtotal = precio * cantidad; // calculamos el subtotal
    // estructuramos el mensaje
    mostrar += `${nombre} $${precio} - Cantidad: ${cantidad} - Subtotal: $${subtotal}\n`; // concatenamos para mostrar el carrito
  });

  mostrar += `\nEl total es: ${total}`;
  alert(mostrar);
};

// declaramos variable salir para el bucle dowhile
let salir = 0;
/* iniciamos el bucle */
do {
  /* mensaje de inicio para el usuario y prompt para tomar el valor de una opcion */
  const opciones = Number(prompt(`Ingresa la opción deseada\n${menu}`));

  switch (opciones) {
    case 1:
      mostrarProductos();
      break;
    case 2:
      let opcion = Number(
        prompt(`Ingrese el ID del producto que desea agregar al carrito`)
      );
      agregar(opcion);
      break;
    case 3:
      eliminar();
      break;
    case 4:
      mostrarCarrito();
      break;
    case 5:
      calcularTotal();
      break;
    case 6:
      const filtro = Number(
        prompt(
          `Cantidad de stock a filtrar\n1. 0 a 5\n2. 6 a 20\n3. 21 a 40\n4. 41 a 70`
        )
      );
      switch (filtro) {
        case 1:
          Filtrar(0, 5);
          break;
        case 2:
          Filtrar(6, 20);
          break;
        case 3:
          Filtrar(21, 40);
          break;
        case 4:
          Filtrar(41, 70);
          break;
        default:
          alert(`Opcion inválida`);
          break;
      };
      break;
    case 7:
      alert(`Gracias por su visita!`);
      salir = 7;
      break;
    default:
      alert(`Opcion inválida: Vuelva a intentar.`);
      break;
  }
} while (salir != 7);

/* e. Filtrar productos según stock usando switch-case. */
function Filtrar(op1, op2) {
  let mostrar = `Estos son los Productos que coinciden con la busqueda\n`;

  productos
    .filter((p) => p.stock >= op1 && p.stock <= op2)
    .map((p) => {
      const { nombre, precio, stock } = p;
      mostrar += `${nombre} $${precio} - Stock: ${stock}\n`;
    });

  alert(mostrar);
};