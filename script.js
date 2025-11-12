/*
  Justificación:
  Este es el JavaScript. Separamos la lógica (JS) 
  de la estructura (HTML) y la presentación (CSS).
*/

// 1. Justificación: 
// Usamos 'DOMContentLoaded'. Esto es una "buena práctica".
// Le dice al navegador: "No ejecutes este código JavaScript
// hasta que el documento HTML esté 100% cargado y listo".
// Esto es más robusto que el 'defer' (aunque usamos ambos)
// y previene errores donde JS intenta encontrar un botón
// que todavía no existe en el DOM.
document.addEventListener('DOMContentLoaded', () => {

    // 2. Obtenemos referencias a los elementos del HTML
    const generateButton = document.getElementById('generate_btn');
    const urlInput = document.getElementById('url_input');
    const qrContainer = document.getElementById('qr-container');
    const qrPlaceholder = qrContainer.innerHTML; // Guardamos el texto inicial

    // 3. Función para generar el QR
    function generarQR() {
        const urlValue = urlInput.value.trim(); // Capturamos el texto y quitamos espacios

        // 4. Justificación: Si no hay texto, no hacemos nada.
        if (!urlValue) {
            alert("Por favor, introduce una URL válida.");
            qrContainer.innerHTML = qrPlaceholder; // Restaura el texto inicial
            return;
        }

        // 5. Limpiamos el contenedor
        qrContainer.innerHTML = ""; // Limpia el mensaje "Introduce una URL..."

        try {
            // 6. Justificación: Aquí usamos la nueva librería 'QRCode'
            // que importamos en el HTML (la variable global 'QRCode' existe
            // gracias a ese <script>).
            // - El primer argumento es el elemento DIV donde se dibujará.
            // - El segundo es un objeto de configuración.
            new QRCode(qrContainer, {
                text: urlValue, // El texto a codificar
                width: 256,
                height: 256,
                colorDark: "#000000",
                colorLight: "#ffffff",
                // Justificación: Nivel de corrección de error.
                // 'H' (High) permite que el QR se lea aunque
                // esté parcialmente dañado o tapado (hasta un 30%).
                correctLevel: QRCode.CorrectLevel.H 
            });
        } catch (error) {
            console.error("Error al generar el QR:", error);
            qrContainer.innerHTML = "Error al generar el QR. ¿URL demasiado larga?";
        }
    }

    // 7. Asignamos la función al evento 'click' del botón
    generateButton.addEventListener('click', generarQR);

    // 8. (Opcional) Permitir generar con la tecla "Enter"
    urlInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            generarQR();
        }
    });
});
