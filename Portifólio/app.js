const botao = document.getElementById("themetoggle")   
    console.log(botao)

botao.addEventListener("click", function (){
    console.log("botao clicado");
        document.body.classList.toggle("dark-mode")
})



const nameinput = document.getElementById("nameinput")
    console.log(nameinput)

const displayname = document.getElementById("display-name")
    console.log(displayname)

nameinput.addEventListener("input", function (e){
    displayname.textContent =e.target.value

})