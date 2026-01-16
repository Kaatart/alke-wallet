$(document).ready(function () {
    // --- 1. VALIDACIÓN DE LOGIN  ---
    // Simula el acceso con credenciales seguras 
    $('#loginForm').on('submit', function (e) {
        e.preventDefault();
        const email = $('#email').val();
        const pass = $('#password').val();

        // Validación simple 
        if (email === "admin@alkemy.com" && pass === "1234") {
            window.location.href = 'menu.html';
        } else {
            alert("Credenciales incorrectas. Intenta con admin@alke.com y 1234");
        }
    });

    // --- 2. GESTIÓN DE DEPÓSITOS  ---
    // Maneja el evento "Realizar depósito" y muestra mensajes dinámicos 
    $('#depositForm').on('submit', function (e) {
        e.preventDefault();
        const monto = $('#amount').val();

        if (monto > 0) {
            // Simula la actualización dinámica del saldo 
            alert("¡Depósito de $" + monto + " realizado con éxito!");
            window.location.href = 'menu.html';
        }
    });

    // --- 3. TRANSFERENCIAS Y CONTACTOS  ---
    // Simula el envío de fondos y el autocompletado 
    const contactosDisponibles = ["Juan Pérez", "María García", "Pedro Rodríguez", "Ana Martínez"];

    // Función de autocompletar en la búsqueda 
    $('#contactSearch').on('input', function () {
        const busqueda = $(this).val().toLowerCase();
        const sugerencias = $('#suggestions');
        sugerencias.empty();

        if (busqueda.length > 0) {
            contactosDisponibles.forEach(nombre => {
                if (nombre.toLowerCase().includes(busqueda)) {
                    sugerencias.append(`<button type="button" class="list-group-item list-group-item-action">${nombre}</button>`);
                }
            });
        }
    });

    // Al hacer clic en una sugerencia
    $(document).on('click', '.list-group-item-action', function () {
        $('#contactSearch').val($(this).text());
        $('#suggestions').empty();
    });

    // Evento para enviar dinero 
    $('#sendMoneyForm').on('submit', function (e) {
        e.preventDefault();
        const contacto = $('#contactSearch').val();
        const monto = $('#amountSend').val();

        if (contacto && monto > 0) {
            alert("Has enviado $" + monto + " a " + contacto + " exitosamente.");
            window.location.href = 'menu.html';
        }
    });

    // Evento "Agregar nuevo contacto" 
    $('#addContactBtn').on('click', function () {
        alert("Funcionalidad para agendar nuevos contactos próximamente.");
    });

    // --- 4. EFECTOS VISUALES  ---
    // Agrega una transición suave al cargar el menú 
    $('main').hide().fadeIn(900);
});