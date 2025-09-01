const metodoPago = document.getElementById("metodo");
const datosTarjeta = document.getElementById("datos-tarjeta");
const formularioPago = document.getElementById("formulario-pago");
const mensajeExito = document.getElementById("mensaje-exito");

// Mostrar u ocultar campos según el método
metodoPago.addEventListener("change", () => {
    if (metodoPago.value === "tarjeta") {
        datosTarjeta.classList.remove("disabled");
    } else {
        datosTarjeta.classList.add("disabled");
    }
});

// Validar y mostrar mensaje al enviar
formularioPago.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!nombre || !email || metodoPago.value === "") {
        alert("Por favor completa todos los campos obligatorios.");
        return;
    }

    if (metodoPago.value === "tarjeta") {
        const numero = document.getElementById("numero").value.trim();
        const fecha = document.getElementById("fecha").value;
        const cvv = document.getElementById("cvv").value.trim();

        if (!numero.match(/^\d{16}$/) || !cvv.match(/^\d{3,4}$/) || !fecha) {
            alert("Por favor ingresa datos válidos de la tarjeta.");
            return;
        }
    }

    // Simular éxito
    formularioPago.classList.add("disabled");
    mensajeExito.classList.remove("disabled");
});
