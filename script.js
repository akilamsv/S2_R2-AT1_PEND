let inputTarefa = document.querySelector("#inputTarefa");
let btnAdicionar = document.querySelector("#btnAdicionar");
let mensagem = document.querySelector("#mensagem");
let listaTarefas = document.querySelector("#listaTarefas");

btnAdicionar.addEventListener("click", () => {

    let texto = inputTarefa.value;

    if (texto.trim() === "") {
        mensagem.innerText = "Tarefa vazia!";
        mensagem.className = "fw-bold text-danger";
    } else {
    
        let novaLi = document.createElement("li");

        novaLi.innerText = texto;

        novaLi.className = "list-group-item";

        listaTarefas.appendChild(novaLi);

        mensagem.innerText = "Tarefa adicionada com sucesso!";
        mensagem.className = "fw-bold text-success";

        inputTarefa.value = "";
    }
});