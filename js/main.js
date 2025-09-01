//Lista de Productos
const productos = [
    //Playeras
    {
        id: "Top1",
        titulo: "Blusa Flor Ch",
        imagen: "./img/Playeras/Top1.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 190.00
    },
    {
        id: "Top2",
        titulo: "Playera Fresa",
        imagen: "./img/Playeras/Top2.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 150.00
    },
    {
        id: "Top3",
        titulo: "Top Básico Negro",
        imagen: "./img/Playeras/Top3.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 250.00
    },
    {
        id: "Top4",
        titulo: "Tshirt Lana del Rey",
        imagen: "./img/Playeras/Top4.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 200.00
    },
    {
        id: "Top5",
        titulo: "Tshirt BTS",
        imagen: "./img/Playeras/Top5.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 200.00
    },
    {
        id: "Top6",
        titulo: "Top Marinero",
        imagen: "./img/Playeras/Top6.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 90.00
    },
    {
        id: "Top7",
        titulo: "Corset Coquette",
        imagen: "./img/Playeras/Top7.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 220.00
    },
    {
        id: "Top8",
        titulo: "Top Moño",
        imagen: "./img/Playeras/Top8.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 170.00
    },
    {
        id: "Top9",
        titulo: "Maxi Hoddie Janis Joplin",
        imagen: "./img/Playeras/Top9.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 170.00
    },
    {
        id: "Top10",
        titulo: "Tshirt Twice",
        imagen: "./img/Playeras/Top10.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 190.00
    },
    {
        id: "Top11",
        titulo: "Camisa Baby Blue",
        imagen: "./img/Playeras/Top11.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 240.00
    },
    {
        id: "Top12",
        titulo: "Blusa Crop RIP",
        imagen: "./img/Playeras/Top12.jpg",
        categoria: {
            nombre: "Playeras",
            id: "playeras"
        },
        precio: 150.00
    },
    //Pantalones
    {
        id: "Pantalon1",
        titulo: "Pants Cargo Café",
        imagen: "./img/Pantalones/Pantalon1.jpg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalones"
        },
        precio: 300.00
    },
    {
        id: "Pantalon2",
        titulo: "Pantalón Pierna Floja",
        imagen: "./img/Pantalones/Pantalon2.jpg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalones"
        },
        precio: 250.00
    },
    {
        id: "Pantalon3",
        titulo: "Overol de Mezclilla",
        imagen: "./img/Pantalones/Pantalon3.jpg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalones"
        },
        precio: 310.00
    },
    {
        id: "Pantalon4",
        titulo: "Hatpants Blanco",
        imagen: "./img/Pantalones/Pantalon4.jpg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalones"
        },
        precio: 250.00
    },
    {
        id: "Pantalon5",
        titulo: "Hatpants Verde",
        imagen: "./img/Pantalones/Pantalon5.jpg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalones"
        },
        precio: 250.00
    },
    {
        id: "Pantalon6",
        titulo: "Mom jeans",
        imagen: "./img/Pantalones/Pantalon6.jpg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalones"
        },
        precio: 340.00
    },
    {
        id: "Pantalon7",
        titulo: "Pants Cargo Negro",
        imagen: "./img/Pantalones/Pantalon7.jpg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalones"
        },
        precio: 290.00
    },
    {
        id: "Pantalon8",
        titulo: "Pants Cargo Baby Blue",
        imagen: "./img/Pantalones/Pantalon8.jpg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalones"
        },
        precio: 360.00
    },
    {
        id: "Pantalon9",
        titulo: "Jogger Pants Verde",
        imagen: "./img/Pantalones/Pantalon9.jpg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalones"
        },
        precio: 320.00
    },
    {
        id: "Pantalon10",
        titulo: "Pantalón Recto Azul",
        imagen: "./img/Pantalones/Pantalon10.jpg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalones"
        },
        precio: 300.00
    },
    //Conjuntos
    {
        id: "Conjunto1",
        titulo: "Camel con Línea de Gis",
        imagen: "./img/Conjuntos/Conjunto1.jpg",
        categoria: {
            nombre: "Conjuntos",
            id: "conjuntos"
        },
        precio: 390.00
    },
    {
        id: "Conjunto2",
        titulo: "Set Marinero",
        imagen: "./img/Conjuntos/Conjunto2.jpg",
        categoria: {
            nombre: "Conjuntos",
            id: "conjuntos"
        },
        precio: 390.00
    },
    {
        id: "Conjunto3",
        titulo: "Conjunto Verde Pantano",
        imagen: "./img/Conjuntos/Conjunto3.jpg",
        categoria: {
            nombre: "Conjuntos",
            id: "conjuntos"
        },
        precio: 280.00
    },
    {
        id: "Conjunto4",
        titulo: "Conjunto Café Beige",
        imagen: "./img/Conjuntos/Conjunto4.jpg",
        categoria: {
            nombre: "Conjuntos",
            id: "conjuntos"
        },
        precio: 330.00
    },
    {
        id: "Conjunto5",
        titulo: "Set de Verano Amarillo",
        imagen: "./img/Conjuntos/Conjunto5.jpg",
        categoria: {
            nombre: "Conjuntos",
            id: "conjuntos"
        },
        precio: 360.00
    },
    {
        id: "Conjunto6",
        titulo: "Top y Falda Beige",
        imagen: "./img/Conjuntos/Conjunto6.jpg",
        categoria: {
            nombre: "Conjuntos",
            id: "conjuntos"
        },
        precio: 200.00
    },
    {
        id: "Conjunto7",
        titulo: "Set de Cerezas",
        imagen: "./img/Conjuntos/Conjunto7.jpg",
        categoria: {
            nombre: "Conjuntos",
            id: "conjuntos"
        },
        precio: 200.00
    },
    {
        id: "Conjunto8",
        titulo: "Pijama de Cerezas",
        imagen: "./img/Conjuntos/Conjunto8.jpg",
        categoria: {
            nombre: "Conjuntos",
            id: "conjuntos"
        },
        precio: 250.00
    },
    {
        id: "Conjunto9",
        titulo: "Set Maxi Chaleco",
        imagen: "./img/Conjuntos/Conjunto9.jpg",
        categoria: {
            nombre: "Conjuntos",
            id: "conjuntos"
        },
        precio: 340.00
    },
    {
        id: "Conjunto10",
        titulo: "Pants y Playera Rosa",
        imagen: "./img/Conjuntos/Conjunto10.jpg",
        categoria: {
            nombre: "Conjuntos",
            id: "conjuntos"
        },
        precio: 350.00
    },
    //Vestidos
    {
        id: "Vestido1",
        titulo: "Maxidress Veraniego Beige",
        imagen: "./img/Vestidos/Vestido1.jpg",
        categoria: {
            nombre: "Vestidos",
            id: "vestidos"
        },
        precio: 330.00
    },
    {
        id: "Vestido2",
        titulo: "Vestido Lápiz Azul",
        imagen: "./img/Vestidos/Vestido2.jpg",
        categoria: {
            nombre: "Vestidos",
            id: "vestidos"
        },
        precio: 200.00
    },
    {
        id: "Vestido3",
        titulo: "Vestido Preppy Blue",
        imagen: "./img/Vestidos/Vestido3.jpg",
        categoria: {
            nombre: "Vestidos",
            id: "vestidos"
        },
        precio: 180.00
    },
    {
        id: "Vestido4",
        titulo: "Vestido Veraniego Amarillo",
        imagen: "./img/Vestidos/Vestido4.jpg",
        categoria: {
            nombre: "Vestidos",
            id: "vestidos"
        },
        precio: 350.00
    },
    {
        id: "Vestido5",
        titulo: "Vestido Spring",
        imagen: "./img/Vestidos/Vestido5.jpg",
        categoria: {
            nombre: "Vestidos",
            id: "vestidos"
        },
        precio: 290.00
    },
    {
        id: "Vestido6",
        titulo: "Vestido Veraniego Flor Rosa",
        imagen: "./img/Vestidos/Vestido6.jpg",
        categoria: {
            nombre: "Vestidos",
            id: "vestidos"
        },
        precio: 390.00
    },
    {
        id: "Vestido7",
        titulo: "Vestido Corrugado",
        imagen: "./img/Vestidos/Vestido7.jpg",
        categoria: {
            nombre: "Vestidos",
            id: "vestidos"
        },
        precio: 190.00
    },
    {
        id: "Vestido8",
        titulo: "Vestido Camisero",
        imagen: "./img/Vestidos/Vestido8.jpg",
        categoria: {
            nombre: "Vestidos",
            id: "vestidos"
        },
        precio: 220.00
    },
    {
        id: "Vestido9",
        titulo: "Vestido Prints Amarillo",
        imagen: "./img/Vestidos/Vestido9.jpg",
        categoria: {
            nombre: "Vestidos",
            id: "vestidos"
        },
        precio: 300.00
    },
    {
        id: "Vestido10",
        titulo: "Vestido Prints Gris",
        imagen: "./img/Vestidos/Vestido10.jpg",
        categoria: {
            nombre: "Vestidos",
            id: "vestidos"
        },
        precio: 350.00
    },
    //Accesorios
    {
        id: "Accesorio1",
        titulo: "Aretes Conchas con Perlas",
        imagen: "./img/Accesorios/Accesorio1.jpg",
        categoria: {
            nombre: "Accesorios",
            id: "accesorios"
        },
        precio: 130.00
    },
    {
        id: "Accesorio2",
        titulo: "Aretes Arracadas",
        imagen: "./img/Accesorios/Accesorio2.jpg",
        categoria: {
            nombre: "Accesorios",
            id: "accesorios"
        },
        precio: 30.00
    },
    {
        id: "Accesorio3",
        titulo: "Aretes Semi Recta Círculo",
        imagen: "./img/Accesorios/Accesorio3.jpg",
        categoria: {
            nombre: "Accesorios",
            id: "accesorios"
        },
        precio: 60.00
    },
    {
        id: "Accesorio4",
        titulo: "Gafas para Sol",
        imagen: "./img/Accesorios/Accesorio4.jpg",
        categoria: {
            nombre: "Accesorios",
            id: "accesorios"
        },
        precio: 90.00
    },
    {
        id: "Accesorio5",
        titulo: "Gafas Versace",
        imagen: "./img/Accesorios/Accesorio5.jpg",
        categoria: {
            nombre: "Accesorios",
            id: "accesorios"
        },
        precio: 170.00
    },
    {
        id: "Accesorio6",
        titulo: "Gafas para Sol Rosa",
        imagen: "./img/Accesorios/Accesorio6.jpg",
        categoria: {
            nombre: "Accesorios",
            id: "accesorios"
        },
        precio: 150.00
    },
    {
        id: "Accesorio7",
        titulo: "Buckets Margaritas",
        imagen: "./img/Accesorios/Accesorio7.jpg",
        categoria: {
            nombre: "Accesorios",
            id: "accesorios"
        },
        precio: 160.00
    },
    {
        id: "Accesorio8",
        titulo: "Bolsa Sobaquera Negra",
        imagen: "./img/Accesorios/Accesorio8.jpg",
        categoria: {
            nombre: "Accesorios",
            id: "accesorios"
        },
        precio: 120.00
    },
    {
        id: "Accesorio9",
        titulo: "Bag Panilla Verde",
        imagen: "./img/Accesorios/Accesorio9.jpg",
        categoria: {
            nombre: "Accesorios",
            id: "accesorios"
        },
        precio: 100.00
    },
    {
        id: "Accesorio10",
        titulo: "Bolsa Sobaquera Blanca",
        imagen: "./img/Accesorios/Accesorio10.jpg",
        categoria: {
            nombre: "Accesorios",
            id: "accesorios"
        },
        precio: 200.00
    },
    //Zapatos
    {
        id: "Zapato1",
        titulo: "Tenis de Mezclilla",
        imagen: "./img/Zapatos/Zapato1.jpg",
        categoria: {
            nombre: "Zapatos",
            id: "zapatos"
        },
        precio: 230.00
    },
    {
        id: "Zapato2",
        titulo: "Tenis Rosados",
        imagen: "./img/Zapatos/Zapato2.jpg",
        categoria: {
            nombre: "Zapatos",
            id: "zapatos"
        },
        precio: 250.00
    },
    {
        id: "Zapato3",
        titulo: "Tenis Adidas",
        imagen: "./img/Zapatos/Zapato3.jpg",
        categoria: {
            nombre: "Zapatos",
            id: "zapatos"
        },
        precio: 350.00
    },
    {
        id: "Zapato4",
        titulo: "Tenis Converse",
        imagen: "./img/Zapatos/Zapato4.jpg",
        categoria: {
            nombre: "Zapatos",
            id: "zapatos"
        },
        precio: 320.00
    },
    {
        id: "Zapato5",
        titulo: "Tenis Nike",
        imagen: "./img/Zapatos/Zapato5.jpg",
        categoria: {
            nombre: "Zapatos",
            id: "zapatos"
        },
        precio: 340.00
    },
    {
        id: "Zapato6",
        titulo: "Pantuflas",
        imagen: "./img/Zapatos/Zapato6.jpg",
        categoria: {
            nombre: "Zapatos",
            id: "zapatos"
        },
        precio: 220.00
    },
    {
        id: "Zapato7",
        titulo: "Botines",
        imagen: "./img/Zapatos/Zapato7.jpg",
        categoria: {
            nombre: "Zapatos",
            id: "zapatos"
        },
        precio: 330.00
    },
    {
        id: "Zapato8",
        titulo: "Botas Rosas Vinipiel",
        imagen: "./img/Zapatos/Zapato8.jpg",
        categoria: {
            nombre: "Zapatos",
            id: "zapatos"
        },
        precio: 380.00
    }
];

const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito");

function cargarProductos(productosElegidos) {
    contenedorProductos.innerHTML = "";
    productosElegidos.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
            <div class="producto-detalles">
                <h3 class="producto-titulo">${producto.titulo}</h3>
                <p class="producto-precio">$${producto.precio.toFixed(2)}</p>
                <button class="producto-agregar" id="${producto.id}">Agregar</button>
            </div>
        `;
        contenedorProductos.append(div);
    })
    actualizarBotonesAgregar();
}

botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {
        botonesCategorias.forEach(b => b.classList.remove("active"));
        e.currentTarget.classList.add("active");
        buscadorContainer.classList.remove("disabled");

        // Mostrar productos y ocultar carrito
        contenedorProductos.classList.remove("disabled");
        contenedorCarrito.classList.add("disabled");

        panelPoliticas.classList.add("disabled");
        panelCondiciones.classList.add("disabled");
        panelPerfil.classList.add("disabled");

        const categoriaId = e.currentTarget.id;

        if (categoriaId !== "todos") {
            const productoCategoria = productos.find(p => p.categoria.id === categoriaId);
            tituloPrincipal.innerText = productoCategoria?.categoria.nombre || "";
            const productosFiltrados = productos.filter(p => p.categoria.id === categoriaId);
            cargarProductos(productosFiltrados);
        } else {
            tituloPrincipal.innerText = "Todos los productos";
            cargarProductos(productos);
        }
    });
});


function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");
    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });
}

const productosEnCarrito = [];

function agregarAlCarrito(e) {
    const idBoton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idBoton);
    if(productosEnCarrito.some(producto => producto.id === idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }
    actualizarNumerito();
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}

//Carrito
const contenedorCarrito = document.querySelector("#contenedor-carrito");
const contenedorCarritoVacio = document.querySelector("#carrito-vacio");
const contenedorCarritoProductos = document.querySelector("#carrito-productos");
const contenedorCarritoAcciones = document.querySelector("#carrito-acciones");
const contenedorCarritoComprado = document.querySelector("#carrito-comprado");
let botonesEliminar = document.querySelectorAll(".carrito-producto-eliminar");
const contenedorTotal = document.querySelector("#total");
const botonComprar = document.querySelector("#carrito-acciones-comprar");

document.querySelector("#carrito").addEventListener("click", () => {
    tituloPrincipal.innerText = "Carrito";
    contenedorProductos.classList.add("disabled");
    contenedorCarrito.classList.remove("disabled");
    buscadorContainer.classList.add("disabled");
    cargarProductosCarrito();
});

function cargarProductosCarrito() {
    if (productosEnCarrito && productosEnCarrito.length > 0) {
        contenedorCarritoVacio.classList.add("disabled");
        contenedorCarritoProductos.classList.remove("disabled");
        contenedorCarritoAcciones.classList.remove("disabled");
        contenedorCarritoComprado.classList.add("disabled");

        contenedorCarritoProductos.innerHTML = "";
    
        productosEnCarrito.forEach(producto => {
    
            const div = document.createElement("div");
            div.classList.add("carrito-producto");
            div.innerHTML = `
                <img class="carrito-producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
                <div class="carrito-producto-titulo">
                    <small>Título</small>
                    <h3>${producto.titulo}</h3>
                </div>
                <div class="carrito-producto-cantidad">
                    <small>Cantidad</small>
                    <p>${producto.cantidad}</p>
                </div>
                <div class="carrito-producto-precio">
                    <small>Precio</small>
                    <p>$${producto.precio.toFixed(2)}</p>
                </div>
                <div class="carrito-producto-subtotal">
                    <small>Subtotal</small>
                    <p>$${(producto.precio * producto.cantidad).toFixed(2)}</p>
                </div>
                <button class="carrito-producto-eliminar" id="${producto.id}"><i class="bi bi-trash-fill"></i></button>
            `;
    
            contenedorCarritoProductos.append(div);
        })
    
    actualizarBotonesEliminar();
    actualizarTotal();
	
    } else {
        contenedorCarritoVacio.classList.remove("disabled");
        contenedorCarritoProductos.classList.add("disabled");
        contenedorCarritoAcciones.classList.add("disabled");
        contenedorCarritoComprado.classList.add("disabled");
    }

}

cargarProductosCarrito();

function actualizarBotonesEliminar() {
    botonesEliminar = document.querySelectorAll(".carrito-producto-eliminar");
    botonesEliminar.forEach(boton => {
        boton.addEventListener("click", eliminarDelCarrito);
    });
}

function eliminarDelCarrito(e) {
    const idBoton = e.currentTarget.id;
    const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
    productosEnCarrito.splice(index, 1);
    cargarProductosCarrito();
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
    actualizarNumerito();
}

function actualizarTotal() {
    const totalCalculado = productosEnCarrito.reduce((acc, producto) => acc + (producto.precio * producto.cantidad), 0);
    total.innerText = `$${totalCalculado}`;
}

const panelPoliticas = document.getElementById("panel-politicas");
const panelCondiciones = document.getElementById("panel-condiciones");
const panelPerfil = document.getElementById("panel-perfil");

document.getElementById("politicas").addEventListener("click", () => {
    tituloPrincipal.innerText = "Políticas de Privacidad";
    contenedorProductos.classList.add("disabled");
    contenedorCarrito.classList.add("disabled");
    panelCondiciones.classList.add("disabled");
    panelPerfil.classList.add("disabled");
    buscadorContainer.classList.add("disabled");
    panelPoliticas.classList.remove("disabled");
});

document.getElementById("condiciones").addEventListener("click", () => {
    tituloPrincipal.innerText = "Condiciones de Privacidad";
    contenedorProductos.classList.add("disabled");
    contenedorCarrito.classList.add("disabled");
    panelPoliticas.classList.add("disabled");
    panelPerfil.classList.add("disabled");
    buscadorContainer.classList.add("disabled");
    panelCondiciones.classList.remove("disabled");
});

document.getElementById("perfil").addEventListener("click", () => {
    tituloPrincipal.innerText = "Perfil de la Empresa";
    contenedorProductos.classList.add("disabled");
    contenedorCarrito.classList.add("disabled");
    panelPoliticas.classList.add("disabled");
    panelCondiciones.classList.add("disabled");
    buscadorContainer.classList.add("disabled");
    panelPerfil.classList.remove("disabled");
});

const buscadorContainer = document.getElementById("buscador-container");
const inputBuscador = document.getElementById("buscador");

inputBuscador.addEventListener("input", () => {
    const termino = inputBuscador.value.toLowerCase();
    const productosFiltrados = productos.filter(producto =>
        producto.titulo.toLowerCase().includes(termino)
    );

    tituloPrincipal.innerText = termino ? `Resultados de "${termino}"` : "Todos los productos";

    contenedorCarrito.classList.add("disabled");
    panelPoliticas.classList.add("disabled");
    panelCondiciones.classList.add("disabled");
    panelPerfil.classList.add("disabled");

    contenedorProductos.classList.remove("disabled");
    buscadorContainer.classList.remove("disabled");

    cargarProductos(productosFiltrados);
});




