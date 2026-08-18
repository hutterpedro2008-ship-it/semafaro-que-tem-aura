function somar(){
    var hutas = Number(document.getElementById("val1").value);
    var thigas = Number(document.getElementById("val2").value);
    var result = hutas + thigas;

    document.getElementById("result").textContent = result;
}

let estado = 0;

function semaforo(){
    document.getElementById("amarelo").style.background = "gray";
    document.getElementById("vermelho").style.background = "gray";
    document.getElementById("verde").style.background = "gray";

    if (estado === 0) {
        document.getElementById("amarelo").style.background = "yellow";
        estado = 1;
    } else if (estado === 1) {
        document.getElementById("vermelho").style.background = "red";
        estado = 2;
    } else {
        document.getElementById("verde").style.background = "green";
        estado = 0;
    }
}

semaforo();
setInterval(semaforo, 3000);