// CIERRE E-COMMERCE MODULO 4
//-----------------------------//

// Capturamos elementos del DOM

const contenedor = document.getElementById("contenedor-productos");
const buscador = document.getElementById("buscador");
const contador = document.getElementById("contador");
const btnArriba = document.getElementById("btn-arriba");

//Arreglo donde se guardarán los productos de la API
let productos = [];

// Carrito hecho por primera vez con LOCALSTORAGE

//se intenta obtener el valor guardado previamente en el navegador
// si no existe, se inicia en 0
let carrito = JSON.parse(localStorage.getItem("carrito")) || 0;

// se muestra el valor inicial en pantalla
contador.textContent = carrito;


//  FUNCION "FETCH" para obtener productos

// se usa async/await para trabajar de forma mas clara con promesas

const obtenerProductos = async () => {
    try {
        //se hace la peticion a la API
        const response = await fetch("https://fakestoreapi.com/products");

        //validar respuesta de la API
        if(!response.ok) {
            throw new Error("Error en la API");
        }

        // se transforma la respuesta a formato JSON
        const data = await response.json();

        // se guardan los productos en el arreglo
        productos = data;

        // se muestran en pantalla
        mostrarProductos(productos);

    } catch (error) {
        //Mostrar error en pantalla
        contenedor.innerHTML = "<p> Error al cargar productos disponibles</p>";
        //manejo de errores en caso de que la API falle
        console.log("Error al cargar productos", error);
    }
};

// Funcion para mostrar los productos

const mostrarProductos = (lista) => {
    //se limpia el contenedor antes de volver a renderizar
    contenedor.innerHTML = "";

    // se recorre la lista de productos
    lista.forEach(producto => {

        // Destructuring: se extraen solo los datos necesarios
        const { title, price, image} = producto;

        // se crea la tarjeta 
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        // Template string para armar el HTML 
        tarjeta.innerHTML = `
            <img src="${image}">
            <h3>${title}</h3>
            <p>$${price}</p>
            <button>Agregar al carrito</button>
            `;

            //Se selecciona el boton dentro de la tarjeta 
            const boton = tarjeta.querySelector("button");

            // Evento click para agregar al carrito
            boton.addEventListener("click", () => {

                carrito++; // se incrementa el contador//
                contador.textContent = carrito; //se actualiza en pantalla//

                // se guarda en localStorage 
                localStorage.setItem("carrito", JSON.stringify(carrito));

            });

        // se agrega la tarjeta al contenedor
            contenedor.appendChild(tarjeta);

    });
};


// Filtro de productos

// Evento que se activa al escribir en el input
buscador.addEventListener("input", () => {

    // el texto ingresado se pasa a minusculas 
    const texto = buscador.value.toLowerCase();

    // si esta vacio mostrar todo
    if (texto.trim() === "") {
        mostrarProductos(productos);
        return;
    }

    // se filtran los productos que incluyan ese texto en el titulo
    const filtrados = [...productos].filter(p =>
        p.title.toLowerCase().includes(texto)
    );

    // si no hay resultados
    if (filtrados.length === 0) {
        contenedor.innerHTML = "<p>No se encontraron productos</p>";
        return
    }

    // Se muestran los productos filtrados
    mostrarProductos(filtrados);
});


// mostrar botonn al hacer scroll
window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        btnArriba.style.display = "block";
    } else {
        btnArriba.style.display = "none";
    }
});

btnArriba.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Inicio del Mini catalogo

//llamamos a la funcion para cargar los productos al iniciar
obtenerProductos();



