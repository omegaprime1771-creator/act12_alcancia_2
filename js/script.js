document.getElementById('forma').addEventListener("submit", manejarFormulario);

let total = 0;       // almacena el dinero que hay actualmente
let historial = [];  // guarda los movimientos que del usuario 

if (localStorage.getItem("miAhorro")) {
    total = parseFloat(localStorage.getItem("miAhorro"));
}

if (localStorage.getItem("historialMov")) {
    historial = JSON.parse(localStorage.getItem("historialMov"));
}

// numeros validos
const validos = [1, 2, 5, 10, 20, 50, 100, 200, 500];

function manejarFormulario(e) {
    e.preventDefault();
    // guarda lo que el usuario escribio
    const cantidad = document.getElementById('cantidad').value;
    const retirar = document.getElementById('quitar').value;

    // ddeposito
    if (cantidad !== "") {
        const valor = parseFloat(cantidad);
        if (!validos.includes(valor)) {
            alert("Cantidad no válida. Solo puedes ingresar: 1, 2, 5, 10, 20, 50, 100, 200 o 500.");
            document.getElementById('cantidad').value = "";
            return;
        }
        total += valor;
        guardarMovimiento("Ingreso", valor);
        localStorage.setItem("miAhorro", total);
        mostrarTotal();
        return;
    }

    // retirar varo
    if (retirar !== "") {
        const valor = parseFloat(retirar).toFixed(2);
        if (valor <= 0) {
            alert("No puedes retirar cantidades negativas ni cero.");
            document.getElementById('quitar');
            return;
        }
        if (total <= 0) {
            alert("No tienes ahorros para retirar.");
            document.getElementById('quitar');
            return;
        }
        total -= valor;
        guardarMovimiento("Retiro", valor);
        localStorage.setItem("miAhorro", total);
        mostrarTotal();
        return;
    }
}

// guardar movimiento
function guardarMovimiento(tipo, cantidad) {
    const mov = {
        tipo: tipo,             // ingreso o retiro
        cantidad: cantidad,     // cantidad modificada
        saldo: total            // saldo después del movimiento
    };
    historial.push(mov);
    localStorage.setItem("historialMov", JSON.stringify(historial));
}

function mostrarTotal() {
    document.getElementById('resumen').textContent = "$" + total;
}