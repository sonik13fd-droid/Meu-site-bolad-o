function generateNumber () {

const min = Math.ceil(document.querySelector(".input").value)
const max = Math.floor(document.querySelector(".input-2").value)
const result = Math.floor(Math.random() * (max - min + 1)) + min;
    document.getElementById("numeroSorteado").textContent = result;

}
