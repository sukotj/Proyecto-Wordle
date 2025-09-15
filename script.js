let altura = 6;
let anchura = 5;

let fila = 0;
let columna = 0;

let finDeJuego = false;
let palabras = ["AVION", "LETRA", "PERAL", "TARTA", "CIELO", "YELMO", "JAMON", "TAZAS", "MOVIL"];

let numAleatorio = Math.floor(Math.random() * (palabras.length - 1)); //con math.floor redondeamos el math.random
let palabraFinal = palabras[numAleatorio]; //genera una palabra aleatoria de nuestro array

const teclado = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P",
    "A", "S", "D", "F", "G", "H", "J", "K", "L", "Ñ",
    "DEL", "Z", "X", "C", "V", "B", "N", "M", "ENTER"
]


function iniciar() {

    for (let i = 0; i < altura; i++) {
        for (let j = 0; j < anchura; j++) {
            let celdas = document.createElement("span"); //creamos la etiqueta de tipo span
            celdas.id = i.toString() + "-" + j.toString(); //metemos como id la fila y la columna de la variable celdas
            celdas.classList.add("celdas"); //damos estilo al span (celdas)
            document.getElementById("tablero").appendChild(celdas); //obtenemos el elemento del html (tablero/div) y metemos como hijo cada cuadrado creado
        }
    }
}

function generarTeclado() { //tambien con el for in
    for (let letra of teclado) {

        let celdas = document.createElement("span");

        celdas.addEventListener("click", function () { //añadimos al evento click la funcion del pulsador
            if (finDeJuego == false) {
                pulsador(this);
            } else {
                if (confirm("¿Quieres volver a jugar?")) { //la funcion confirm nos muestra mensaje con un si o no
                    location.reload(); //la funcion reload recarga la página de nuevo
                }
            }

        });
        celdas.id = "tecla-" + letra;
        celdas.classList.add("teclas");
        celdas.innerText = letra; //damos contenido a las celdas
        document.getElementById("teclado").appendChild(celdas);

    }

}

function pulsador(evento) {

    if (evento.id == "tecla-DEL") {
        if (columna > 0) {
            columna--;
            let celda = document.getElementById(fila + "-" + columna);
            celda.innerText = "";
        }

    } else if (evento.id == "tecla-ENTER") {
        enter();

        if (fila == altura) {
            window.alert("NÚMERO MÁXIMO DE INTENTOS ALCANZADO, LA PALABRA CORRECTA ERA : " + palabraFinal);
            finDeJuego = true;
        }
    } else if (columna < anchura) {
        let celda = document.getElementById(fila + "-" + columna);
        celda.innerText = evento.innerText;
        columna++;
    } else {
        window.alert("¡DEBES PULSAR ENTER!");
    }

}


function enter() {
    let a = anchura - 1;
    if (document.getElementById(fila + "-" + a).innerText != "") {
        let palabraIntroducida = obtenerPalabra();
        for (let i = 0; i < anchura; i++) {
            let celda = document.getElementById(fila + "-" + i); //guarda en celda lo analizado
            let tecla = document.getElementById("tecla-" + palabraIntroducida.charAt(i)); //guardamos la tecla correspondiente
            if (palabraIntroducida.charAt(i) == palabraFinal.charAt(i)) { //comprueba que la letra esté en la misma posición y sea la misma letra
                celda.classList.add("letraCorrecta"); //añadimos la clase creada en el css
                tecla.classList.add("letraCorrecta");
            } else if (letraContenida(palabraIntroducida.charAt(i))) { //comprueba que la letra aparezca en otra posición de la palabra
                celda.classList.add("letraContenida");
                tecla.classList.add("letraContenida");
            } else {
                celda.classList.add("letraIncorrecta");
                tecla.classList.add("letraIncorrecta");
            }
        }
        if (palabraIntroducida == palabraFinal) {
            finDeJuego = true;
            window.alert("¡HAS ACERTADO LA PALABRA!");
        } else {
            let intento = document.createElement("h3");
            intento.innerText = palabraIntroducida + " NO ES CORRECTO";
            document.getElementById("intentosAside").appendChild(intento);
        }
        if (fila < altura) {
            fila++;
            columna = 0;
        }
    } else {
        window.alert("¡NO HAY SUFICIENTES LETRAS!");
    }
}

function letraContenida(letra) {
    for (let i = 0; i < anchura; i++) {
        if (letra == palabraFinal.charAt(i)) {
            return true;
        }
    }
    return false;
}

function obtenerPalabra() {
    let aux = "";
    for (let i = 0; i < anchura; i++) {
        let celda = document.getElementById(fila + "-" + i); //para que vaya recorriendo cada fila
        aux += celda.innerText; //mete dentro de la variable aux, cada letra que se vaya poniendo(concatena)
    }
    return aux;
}

function inicioJuego() {
    iniciar();
    generarTeclado();
}

window.onload = inicioJuego; //lanza la funcion inicioJuego cuando cargamos la pantalla

//al pulsar cualquier letra, que lance un console.log con cualquier mensaje