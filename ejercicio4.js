let estudiantes = [
    "Ana María",
    "Carlos",
    "Daniela",
    "Esteban",
    "Fernanda",
    "Gabriel",
    "Valentina",
    "Sebastián"
];

let formulario = document.getElementById("formulario");
let inputBuscar = document.getElementById("buscarNombre");
let resultado = document.getElementById("resultado");
let lista = document.getElementById("lista");

function mostrarEstudiantes() {
    lista.innerHTML = "";

    for (let i = 0; i < estudiantes.length; i++) {
        lista.innerHTML += `<li>${estudiantes[i]}</li>`;
    }
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let textoBuscado = inputBuscar.value.trim().toLowerCase();

    if (textoBuscado === "") {
        alert("Ingrese un nombre para buscar.");
        inputBuscar.focus();
        return;
    }

    let estudianteEncontrado = estudiantes.find(function(estudiante) {
        return estudiante.toLowerCase().includes(textoBuscado);
    });

    if (estudianteEncontrado) {
        resultado.textContent = `Estudiante encontrado: ${estudianteEncontrado}`;
    } else {
        resultado.textContent = `No se encontró ningún estudiante con "${inputBuscar.value.trim()}".`;
    }
});

mostrarEstudiantes();