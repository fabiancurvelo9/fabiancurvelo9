document.getElementById('reserva-form').addEventListener('submit', function(event) {
    // Evitamos que la página busque el archivo "reservas.html"
    event.preventDefault();

    // Obtenemos el nombre que el cliente escribió
    const nombre = document.getElementById('nombre').value;

    // Mostramos un mensaje de confirmación en la pantalla
    alert('¡Excelente, ' + nombre + '! Tu cita ha sido agendada con éxito.');

    // Limpiamos el formulario para que quede en blanco otra vez
    this.reset();
});