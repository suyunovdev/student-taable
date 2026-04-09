// alert("salom nima gap")

// function salomlash() {
//     alert("salom nima gap")
// }


let btn = document.getElementById("btn")
let box = document.getElementById("box")
btn.addEventListener("click", () => {
    box.style.backgroundColor = "red"
})

btn.addEventListener("mouseover", () => {
    btn.style.backgroundColor = "red"
})

btn.addEventListener("mouseout", () => {
    btn.style.backgroundColor = "white"
})

box.addEventListener("mousedown", () => {
    box.style.backgroundColor = "yellow"
})

box.addEventListener("mouseup", () => {
    box.style.backgroundColor = "white"
})