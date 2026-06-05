const form = document.getElementById('tip-form');
const btnMode = document.getElementById('toggle-mode');

// Cambio de modo oscuro/claro
btnMode.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

form.addEventListener('submit', (e) => {
    e.preventDefault(); // No recargar página

    // Captura de valores
    const nombre = document.getElementById('nombre');
    const total = parseFloat(document.getElementById('total').value);
    const propinaPct = parseFloat(document.getElementById('propina').value);
    const personas = parseInt(document.getElementById('personas').value);

    let isValid = true;

    // Función auxiliar para validar
    const validar = (input, errorId, condicion, mensaje) => {
        const errorSpan = document.getElementById(errorId);
        if (condicion) {
            input.classList.add('invalid');
            input.classList.remove('valid');
            errorSpan.textContent = mensaje;
            isValid = false;
        } else {
            input.classList.remove('invalid');
            input.classList.add('valid');
            errorSpan.textContent = '';
        }
    };

    // Validaciones específicas
    validar(nombre, 'err-nombre', nombre.value.trim() === "", "Campo obligatorio");
    validar(document.getElementById('total'), 'err-total', isNaN(total) || total <= 0, "Debe ser mayor a 0");
    validar(document.getElementById('propina'), 'err-propina', isNaN(propinaPct) || propinaPct < 1 || propinaPct > 100, "Entre 1 y 100");
    validar(document.getElementById('personas'), 'err-personas', isNaN(personas) || personas < 1, "Mínimo 1 persona");

    // Si todo es válido, calcular
    if (isValid) {
        const totalPropina = total * (propinaPct / 100);
        const totalPorPersona = (total + totalPropina) / personas;

        document.getElementById('res-propina').textContent = totalPropina.toFixed(2);
        document.getElementById('res-persona').textContent = totalPorPersona.toFixed(2);
    }
});
