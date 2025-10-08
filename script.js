const tituloElement = document.createElement("h1");
tituloElement.innerText = "Gestión Fechas";
const h2Element = document.createElement("h2");
h2Element.innerText = "Fecha objetivo 06/05/2026 'Cumpleaños'";
const divElement = document.createElement("div");
const mesesElement = document.createElement("h2");
const diasElement = document.createElement("h2");
const horasElement = document.createElement("h2");
const minElement = document.createElement("h2");
const segunElement = document.createElement("h2");
const labelElement = document.createElement("label");
labelElement.innerText = "Cambiar fecha Objetivo :"
const inputElement = document.createElement("input");
inputElement.type = "date";

document.body.appendChild(tituloElement);
document.body.appendChild(h2Element);
document.body.appendChild(divElement);
divElement.appendChild(mesesElement);
divElement.appendChild(diasElement);
divElement.appendChild(horasElement);
divElement.appendChild(minElement);
divElement.appendChild(segunElement);
document.body.appendChild(labelElement);
document.body.appendChild(inputElement);

let fechaEscogida = new Date('2026/05/06'); //fecha de cumpleaños de ejemplo
inputElement.value = fechaEscogida;

inputElement.addEventListener("change", (e) => {
    fechaEscogida = new Date(e.target.value);
    mostrarFecha();
});

function mostrarFecha() {
    const ahora = new Date();
    const fin = fechaEscogida;
    ahora.setHours(0, 0, 0, 0);
    fin.setHours(0, 0, 0, 0);

    if (fin <= ahora) {
        mesesElement.textContent = "0 meses";
        diasElement.textContent = "0 días";
        horasElement.textContent = "0 horas";
        minElement.textContent = "0 minutos";
        segunElement.textContent = "0 segundos";
        divElement.style.color = "gray";;
        return;
    }
    let difeFecha = fin - ahora;
    let segundos = parseInt((difeFecha / 1000) % 60);
    let minutos = parseInt((difeFecha / (1000 * 60)) % 60);
    let horas = parseInt((difeFecha / (1000 * 60 * 60)) % 24);
    let dias = parseInt((difeFecha / (1000 * 60 * 60 * 24)) % 30);
    let meses = parseInt(difeFecha / (1000 * 60 * 60 * 24 * 30));

    mesesElement.textContent = `${meses} meses`;
    diasElement.textContent = `${dias} días`;
    horasElement.textContent = `${horas} horas`;
    minElement.textContent = `${minutos} minutos`;
    segunElement.textContent = `${segundos} segundos`;


    let diasTotales = parseInt(difeFecha / (1000 * 60 * 60 * 24));
    if (diasTotales > 30) {
        divElement.style.color = "green";
    } else if (diasTotales <= 30 && diasTotales > 7) {
        divElement.style.color = "orange";
    } else {
        divElement.style.color = "red";
    }

}


//vamos a actualizar el contador cada segundo 
setInterval(mostrarFecha, 1000);
mostrarFecha()

