let inputItem = document.querySelector("#inputItem");
let btnAdicionar = document.querySelector("#btnAdicionar");
let listaTarefas = document.querySelector("#listaTarefas");

btnAdicionar.addEventListener("click", () => {
    
    let valor = inputItem.value;
    let novaLi = document.createElement("li");
    novaLi.innerText = valor;
    novaLi.className = "list-group-item";
    listaTarefas.appendChild(novaLi);
});