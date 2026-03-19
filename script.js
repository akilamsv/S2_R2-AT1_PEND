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

        novaLi.className = "list-group-item d-flex justify-content-between align-items-center";

        let btnRemover = document.createElement("button");
        btnRemover.innerText = "Remover";
        btnRemover.className = "btn btn-danger btn-sm"; 


        btnRemover.addEventListener("click", () => {
            novaLi.remove();
            mensagem.innerText = "Tarefa removida!";
            mensagem.className = "fw-bold text-secondary";
        });

        novaLi.appendChild(btnRemover);  
        listaTarefas.appendChild(novaLi);

        mensagem.innerText = "Tarefa adicionada!";
        mensagem.className = "fw-bold text-success";
        inputTarefa.value = "";
        inputTarefa.focus();
    }
});