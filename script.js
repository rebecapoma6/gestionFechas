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

    let totalSegunds = Math.floor(difeFecha / 1000); //me convierte la diferencia de tiempo(en milisgunds) a SEGUNDOS (1SEGUNDO = 1000milisegundos)
    let segundos = totalSegunds % 60; //saca el resto de los sgunds que NO completan 1Min
    let totalMin = Math.floor(totalSegunds / 60); //convierte  el total de segundos a min (1min = 60segunds)
    let minutos = totalMin % 60;//saca el resto de min q NO completan 1Hora
    let totalHors = Math.floor(totalMin / 60); //nos convierte el total de min a dias(1H = 60min)
    let horas = totalHors % 24; //saca el resto de Horas q NO completan 1dia
    let totalDias = Math.floor(totalHors / 24); //convierte el total de hrs a dias(1D = 24Hrs)
    let dias = totalDias % 30;//saaca el resto de dias q NO completan un mes
    let meses = Math.floor(totalDias / 30);//En este caso asumiendo que tenemos 30d convierte el total de dias a meses (1Mes = 30d)



    mesesElement.textContent = `${meses} meses`;
    diasElement.textContent = `${dias} días`;
    horasElement.textContent = `${horas} horas`;
    minElement.textContent = `${minutos} minutos`;
    segunElement.textContent = `${segundos} segundos`;


    const miliSegundosXdia = 1000 * 60 * 60 * 24; //(milisegundo*segundos*minutos*horas)
    let diasTotales = Math.floor(difeFecha / miliSegundosXdia);

    if (totalDias > 30) {
        divElement.style.color = "green";
    } else if (totalDias <= 30 && totalDias > 7) {
        divElement.style.color = "orange";
    } else {
        divElement.style.color = "red";
    }

}


//vamos a actualizar el contador cada segundo 
setInterval(mostrarFecha, 1000);
mostrarFecha()

