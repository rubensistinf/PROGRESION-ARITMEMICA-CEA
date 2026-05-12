// Configuración de qué campos mostrar según la incógnita
const inputConfig = {
    'an': ['group-a1', 'group-d', 'group-n'],       // Para hallar último término
    'a1': ['group-an', 'group-d', 'group-n'],       // Para hallar primer término
    'd':  ['group-a1', 'group-an', 'group-n'],      // Para hallar diferencia
    'n':  ['group-a1', 'group-an', 'group-d'],      // Para hallar cantidad de términos
    'sn': ['group-a1', 'group-an', 'group-n']       // Para hallar suma (usando a1 y an)
};

const selectUnknown = document.getElementById('unknownSelect');
const resultSection = document.getElementById('resultSection');

// Evento para cambiar la UI cuando el usuario selecciona una opción
selectUnknown.addEventListener('change', updateUI);

function updateUI() {
    const selected = selectUnknown.value;
    
    // Ocultar todos los inputs primero
    document.querySelectorAll('.input-group').forEach(group => {
        group.classList.add('hidden');
    });

    // Mostrar solo los necesarios según el mapeo de configuración
    inputConfig[selected].forEach(groupId => {
        document.getElementById(groupId).classList.remove('hidden');
    });

    // Limpiar campos y resultados anteriores
    document.querySelectorAll('input').forEach(input => input.value = '');
    resultSection.classList.add('hidden');
}

// Inicializar la vista al cargar la página
updateUI();

// Lógica de cálculo
document.getElementById('btnCalculate').addEventListener('click', () => {
    const unknown = selectUnknown.value;
    
    // Extraer valores de los inputs (si están vacíos, serán NaN)
    const a1 = parseFloat(document.getElementById('val-a1').value);
    const an = parseFloat(document.getElementById('val-an').value);
    const d = parseFloat(document.getElementById('val-d').value);
    const n = parseFloat(document.getElementById('val-n').value);

    let resultValue = 0;
    let resultLabel = "";
    let formula = "";

    try {
        switch(unknown) {
            case 'an':
                if (isNaN(a1) || isNaN(d) || isNaN(n)) throw "Faltan datos";
                resultValue = a1 + (n - 1) * d;
                resultLabel = "Último Término (aₙ)";
                formula = `aₙ = ${a1} + (${n} - 1) * ${d}`;
                break;
                
            case 'a1':
                if (isNaN(an) || isNaN(d) || isNaN(n)) throw "Faltan datos";
                resultValue = an - (n - 1) * d;
                resultLabel = "Primer Término (a₁)";
                formula = `a₁ = ${an} - (${n} - 1) * ${d}`;
                break;

            case 'd':
                if (isNaN(a1) || isNaN(an) || isNaN(n)) throw "Faltan datos";
                if (n === 1) throw "n no puede ser 1";
                resultValue = (an - a1) / (n - 1);
                resultLabel = "Diferencia (d)";
                formula = `d = (${an} - ${a1}) / (${n} - 1)`;
                break;

            case 'n':
                if (isNaN(a1) || isNaN(an) || isNaN(d)) throw "Faltan datos";
                if (d === 0) throw "La diferencia no puede ser 0";
                resultValue = ((an - a1) / d) + 1;
                resultLabel = "Cantidad de Términos (n)";
                formula = `n = ((${an} - ${a1}) / ${d}) + 1`;
                break;

            case 'sn':
                if (isNaN(a1) || isNaN(an) || isNaN(n)) throw "Faltan datos";
                resultValue = (n / 2) * (a1 + an);
                resultLabel = "Suma de la Serie (Sₙ)";
                formula = `Sₙ = (${n} / 2) * (${a1} + ${an})`;
                break;
        }

        // Mostrar el resultado en el DOM
        document.getElementById('mainResult').innerHTML = `<b>${resultLabel} =</b> ${Number.isInteger(resultValue) ? resultValue : resultValue.toFixed(2)}`;
        document.getElementById('formulaUsed').textContent = `Fórmula aplicada: ${formula}`;
        resultSection.classList.remove('hidden');

    } catch (error) {
        alert(error === "Faltan datos" ? "Por favor, completa todos los campos visibles." : error);
    }
});