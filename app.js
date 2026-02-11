// Lista de productos
const productos = [
    { nombre: "Arreglo de Rosas y Lirios", precio: 900, img: "/card/img/flor_1.jpeg" },
    { nombre: "Girasoles", precio: 900, img: "/card/img/flor_2.jpeg" },
    { nombre: "Rosas", precio: 900, img: "/card/img/flor_3.jpeg" },
    { nombre: "Rosas, Margaritas y Ecucalipto", precio: 850, img: "/card/img/flor_4.jpeg" },
    { nombre: "Lirios, Dragon y Rosas", precio: 1000, img: "/card/img/flor_5.jpeg" },
    { nombre: "Herbera, Eucalipto y Lirio", precio: 850, img: "/card/img/flor_6.jpeg" },
    { nombre: "Rosas, Eucalipto y Lirio", precio: 850, img: "/card/img/flor_7.jpeg" },
    { nombre: "Herbera, Lirio y Rosas", precio: 900, img: "/card/img/flor_8.jpeg" },
    { nombre: "Herbera, Mini-Rosa y Lirio", precio: 1000, img: "/card/img/flor_9.jpeg" },
    { nombre: "Mini-Rosa, Herbera y Lirio", precio: 850, img: "/card/img/flor_10.jpeg" },
    { nombre: "Herbera y Lirios", precio: 850, img: "/card/img/flor_11.jpeg" },
    { nombre: "Herbera, Rosas, Baby y Solidagos", precio: 1000, img: "/card/img/flor_12.jpeg" },
    { nombre: "Rosas de Colores", precio: 870, img: "/card/img/flor_13.jpeg" },
    { nombre: "Tulipanes", precio: 750, img: "/card/img/flor_14.jpeg" },
    { nombre: "Dragon, Pompo, Rosas y Eucalipto", precio: 1000, img: "/card/img/flor_15.jpeg" },
    { nombre: "Herbera, Limonium y mas", precio: 1000, img: "/card/img/flor_16.jpeg" },
    { nombre: "Rosas, Dragon, Herbera y Eucalipto", precio: 900, img: "/card/img/flor_17.jpeg" },
    { nombre: "Girasoles", precio: 900, img: "/card/img/flor_18.jpeg" },
    { nombre: "Girasoles, Herbera y Rosas", precio: 1000, img: "/card/img/flor_19.jpeg" },
    { nombre: "Girasoles, Limonium y Rosa", precio: 850, img: "/card/img/flor_20.jpeg" },
    { nombre: "Girasoles y Rosas Basico", precio: 500, img: "/card/img/flor_21.jpeg" },
    { nombre: "Girasoles y Rosas Basico", precio: 500, img: "/card/img/flor_22.jpeg" },
    { nombre: "Girasoles y Rosas Basico", precio: 570, img: "/card/img/flor_23.jpeg" },
    { nombre: "Rosas y Eucalipto Basico", precio: 400, img: "/card/img/flor_24.jpeg" }
];

// Contenedor
const contenedor = document.getElementById("contenedor-productos");

// Crear cards
// Tu número de WhatsApp (usa el código de área, ej. 504 para Honduras)
const telefono = "50432887788"; 

productos.forEach(producto => {
    const divCol = document.createElement("div");
    divCol.classList.add("col-md-4", "col-lg-3", "mb-4");

    // Creamos el mensaje codificado para la URL
    const mensaje = encodeURIComponent(`Hola! Me interesa el arreglo: ${producto.nombre} que tiene un precio de LPS. ${producto.precio}. ¿Está disponible?`);

    divCol.innerHTML = `
        <div class="card h-100 shadow-sm border-0">
            <img src="${producto.img}" class="card-img-top" alt="${producto.nombre}" style="height: 250px; object-fit: cover;">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${producto.nombre}</h5>
                <p class="card-text text-success fw-bold">LPS. ${producto.precio}</p>
                <a href="https://wa.me/${telefono}?text=${mensaje}" target="_blank" class="btn btn-success mt-auto">
                    <i class="bi bi-whatsapp"></i> Ordenar por WhatsApp
                </a>
            </div>
        </div>
    `;

    contenedor.appendChild(divCol);
});
