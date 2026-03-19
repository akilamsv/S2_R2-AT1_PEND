let inputItem = document.querySelector("#inputItem");
let btnAdicionar = document.querySelector("#btnAdicionar");
let listaTarefas = document.querySelector("#listaTarefas");

btnAdicionar.addEventListener("click", () => {
    let texto = inputItem.value;

    if (texto.trim() !== "") {
        let novoItem = document.createElement("li");
        
        novoItem.innerText = texto;
        novoItem.classList.add("list-group-item");
        
        listaTarefas.appendChild(novoItem);
        
        inputItem.value = "";
        inputItem.focus();
    } else {
        alert("Por favor, digite algo!");
    }
});