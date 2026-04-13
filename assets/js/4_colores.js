const div1 = document.getElementById("divBlue");
const div2 = document.getElementById("divRed");
const div3 = document.getElementById("divGreen");
const div4 = document.getElementById("divYellow");

const cambiarColorNegro = function (event) {
    event.target.style.backgroundColor = "black";
};

div1.addEventListener("click", cambiarColorNegro);
div2.addEventListener("click", cambiarColorNegro);
div3.addEventListener("click", cambiarColorNegro);
div4.addEventListener("click", cambiarColorNegro);


let colorGlobal = "";
const keyDiv = document.getElementById("key");

document.addEventListener("keydown", function (event) {
    const tecla = event.key.toLowerCase(); 

    if (tecla === "a") {
        colorGlobal = "pink";
        keyDiv.style.backgroundColor = colorGlobal;
    } else if (tecla === "s") {
        colorGlobal = "orange";
        keyDiv.style.backgroundColor = colorGlobal;
    } else if (tecla === "d") {
        colorGlobal = "lightblue";
        keyDiv.style.backgroundColor = colorGlobal;
    }

    if (tecla === "q" || tecla === "w" || tecla === "e") {
        crearNuevoDiv(tecla);
    }
});

function crearNuevoDiv(tecla) {
    let colorNuevo = "";

    if (tecla === "q") {
        colorNuevo = "purple";
    } else if (tecla === "w") {
        colorNuevo = "gray";
    } else if (tecla === "e") {
        colorNuevo = "brown";
    }

    const nuevoElemento = document.createElement("div");
    nuevoElemento.style.width = "200px";
    nuevoElemento.style.height = "200px";
    nuevoElemento.style.backgroundColor = colorNuevo;
    nuevoElemento.style.border = "1px solid black";

    const contenedor = document.getElementById("container-nuevos-divs");

    contenedor.appendChild(nuevoElemento);
}