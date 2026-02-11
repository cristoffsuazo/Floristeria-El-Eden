// Lista de productos
// Lista de productos
const productos = [
    { nombre: "Arreglo de Rosas y Lirios", precio: 900, img: "img/flor_1.png" },
    { nombre: "Girasoles", precio: 900, img: "img/flor_2.png" },
    { nombre: "Rosas", precio: 900, img: "img/flor_3.png" },
    { nombre: "Rosas, Margaritas y Ecucalipto", precio: 850, img: "img/flor_4.png" },
    { nombre: "Lirios, Dragon y Rosas", precio: 1000, img: "img/flor_5.png" },
    { nombre: "Herbera, Eucalipto y Lirio", precio: 850, img: "img/flor_6.png" },
    { nombre: "Rosas, Eucalipto y Lirio", precio: 850, img: "img/flor_7.png" },
    { nombre: "Herbera, Lirio y Rosas", precio: 900, img: "img/flor_8.png" },
    { nombre: "Herbera, Mini-Rosa y Lirio", precio: 1000, img: "img/flor_9.png" },
    { nombre: "Mini-Rosa, Herbera y Lirio", precio: 850, img: "img/flor_10.png" },
    { nombre: "Herbera y Lirios", precio: 850, img: "img/flor_11.png" },
    { nombre: "Herbera, Rosas, Baby y Solidagos", precio: 1000, img: "img/flor_12.png" },
    { nombre: "Rosas de Colores", precio: 870, img: "img/flor_13.png" },
    { nombre: "Tulipanes", precio: 750, img: "img/flor_14.png" },
    { nombre: "Dragon, Pompo, Rosas y Eucalipto", precio: 1000, img: "img/flor_15.png" },
    { nombre: "Herbera, Limonium y mas", precio: 1000, img: "img/flor_16.png" },
    { nombre: "Rosas, Dragon, Herbera y Eucalipto", precio: 900, img: "img/flor_17.png" },
    { nombre: "Girasoles", precio: 900, img: "img/flor_18.png" },
    { nombre: "Girasoles, Herbera y Rosas", precio: 1000, img: "img/flor_19.png" },
    { nombre: "Girasoles, Limonium y Rosa", precio: 850, img: "img/flor_20.png" },
    { nombre: "Girasoles y Rosas Basico", precio: 500, img: "img/flor_21.png" },
    { nombre: "Girasoles y Rosas Basico", precio: 500, img: "img/flor_22.png" },
    { nombre: "Girasoles y Rosas Basico", precio: 570, img: "img/flor_23.png" },
    { nombre: "Rosas y Eucalipto Basico", precio: 400, img: "img/flor_24.png" }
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
